import { Component, ViewChild, AfterViewInit } from '@angular/core';
import { BlogServiceService } from '../blog-service.service';
import { ActivatedRoute } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { Renderer2, ElementRef } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';
import { SeoSchema } from '../SEO/seo-schema';

@Component({
  selector: 'app-blog-post',
  templateUrl: './blog-post.component.html',
  styleUrl: './blog-post.component.css'
})
export class BlogPostComponent implements AfterViewInit {
  post: any;
  categories: string[] = [];
  sanitizedYouTubeContent: SafeHtml | null = null;
  leftBannerUrl: string = '';
  rightBannerUrl: string = '';
  rightBannerLink: string = '';
  leftBannerLink: string = '';
  buttonText: string = '';
  buttonUrl: string = '';
  private bannerTimer?: ReturnType<typeof setInterval>;
  constructor(
    private route: ActivatedRoute,
    private blogService: BlogServiceService,
    private sanitizer: DomSanitizer,
    private renderer: Renderer2,
    private el: ElementRef,
    private titleService: Title,
    private metaService: Meta,
    private seoSchema: SeoSchema
  ) { }

  /** Builds BlogPosting + BreadcrumbList structured data from the WordPress/Yoast post data. */
  private injectBlogSchema(post: any, slug: string) {
    const base = 'https://www.rashtrotthanahospital.com';
    const y = post?.yoast_head_json || {};
    const url = base + '/blog/' + (post?.slug || slug);
    const headline = (y.title || post?.title?.rendered || '').replace(/<[^>]+>/g, '').trim();
    const images = Array.isArray(y.og_image) ? y.og_image.map((i: any) => i?.url).filter(Boolean) : undefined;

    const blogPosting: any = {
      '@type': 'BlogPosting',
      headline: headline,
      description: y.description,
      image: images,
      datePublished: y.article_published_time || post?.date,
      dateModified: y.article_modified_time || post?.modified || post?.date,
      author: { '@type': y.author ? 'Person' : 'Organization', name: y.author || 'Rashtrotthana Hospital' },
      publisher: {
        '@type': 'Organization',
        name: 'Rashtrotthana Hospital',
        logo: { '@type': 'ImageObject', url: base + '/assets/logo.png' },
      },
      mainEntityOfPage: { '@type': 'WebPage', '@id': url },
      url: url,
    };

    const graph: any[] = [
      blogPosting,
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: base + '/' },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: base + '/blog' },
          { '@type': 'ListItem', position: 3, name: headline, item: url },
        ],
      },
    ];

    // JSON.stringify drops undefined keys, so optional fields self-prune.
    this.seoSchema.setSchema({ '@context': 'https://schema.org', '@graph': graph });
  }
  @ViewChild('leftBanner') leftBanner!: ElementRef;
  @ViewChild('rightBanner') rightBanner!: ElementRef;



  ngOnInit(): void {
    const importedslug = this.route.snapshot.paramMap.get('slug')!;
    const slug = this.removeSpecialChar(importedslug);

    console.log(slug)

    this.blogService.getPostBySlug(slug).subscribe(async (data: any) => {
      this.post = data[0];
      if (this.post) { this.injectBlogSchema(this.post, slug); }
      if (this.post?.acf) {
        this.leftBannerUrl = this.post.acf.left_banner?.url || '';
        this.rightBannerUrl = this.post.acf.right_banner?.url || '';
        this.rightBannerLink = this.post.acf.right_banner_link || '';
        this.leftBannerLink = this.post.acf.left_banner_link || '';
        this.buttonText = this.post.acf.button_text || '';
        this.buttonUrl = this.post.acf.buttton_url || '';
      }
      // swap the side banners every 10s - browser only, a never-ending interval
      // would stop server rendering (SSR) from finishing
      if (typeof window !== 'undefined') {
        clearInterval(this.bannerTimer);
        this.bannerTimer = setInterval(() => {
          const tempImg = this.leftBannerUrl;
          const tempLink = this.leftBannerLink;

          this.leftBannerUrl = this.rightBannerUrl;
          this.leftBannerLink = this.rightBannerLink;

          this.rightBannerUrl = tempImg;
          this.rightBannerLink = tempLink;
        }, 10000);
      }


      if (this.post?.content?.rendered) {
        const youtubeContent = this.extractYouTubeIframes(this.post.content.rendered);
        this.sanitizedYouTubeContent = this.sanitizer.bypassSecurityTrustHtml(youtubeContent);
      } else {
        this.sanitizedYouTubeContent = '';
      }
      // this.sanitizedYouTubeContent = this.sanitizer.bypassSecurityTrustHtml(youtubeContent);

      const categoryPromises = this.post.categories.map((categoryId: number) =>
        this.blogService.getCategory(categoryId).toPromise()
      );

      const categories = await Promise.all(categoryPromises);
      this.categories = categories.map((category: any) => category.name);
      console.log(this.categories, "Categories")

      // meta title and description
      if (this.post?.yoast_head_json) {
        this.titleService.setTitle(this.post.yoast_head_json.title || "Blog Post");
        this.metaService.updateTag({
          name: 'description',
          content: this.post.yoast_head_json.description || "Blog Description"
        });
      }
    });




    // console.log(this.post.yoast_head_json?.title, "title")

  }

  /**
   * Pulls the YouTube <iframe>s out of the post HTML, each wrapped in
   * <div class="responsive-iframe">. Works on plain strings so it runs the same
   * in the browser and during server rendering (SSR), where there is no `document`.
   */
  private extractYouTubeIframes(content: string): string {
    const iframes = content.match(/<iframe\b[^>]*>[\s\S]*?<\/iframe>/gi) || [];
    return iframes
      .filter((iframe) => /\bsrc\s*=\s*["'][^"']*youtube\.com/i.test(iframe))
      .map((iframe) => `<div class="responsive-iframe">${iframe}</div>`)
      .join('');
  }

  ngOnDestroy() {
    clearInterval(this.bannerTimer);
  }

  ngAfterViewInit() {
    const style = this.renderer.createElement('style');
    style.textContent = `
      .wp-block-table table {
        border-collapse: collapse;
        width: 100%;
      }
      .wp-block-table th,
      .wp-block-table td {
        border: 1px solid #ccc;
        padding: 10px;
        text-align: left;
      }
      .wp-block-image {
        display: flex;
        justify-content: center;
        margin: 1.5rem 0;
      }
      .wp-block-image img {
        max-width: 100%;
        height: auto;
        border-radius: 6px;
        box-shadow: 0 2px 8px rgba(0,0,0,0.1);
      }
      h1, h2, h3, h4, h5, h6 {
        color: teal !important;
      }
      h1{
        margin-top: 40px !important;
      }
      ul li::marker {
        color: teal !important;
      }
      .wp-block-columns {
        display: flex;
        flex-wrap: wrap;
        flex-direction: row;
        align-items:center;
        min-width: 280px;
      }
      .wp-block-column {
        flex: 1 !important;
        min-width: 280px;
      }
      .wp-block-column img {
        max-width: 80%;
        height: auto;
        border-radius: 6px;
        box-shadow: 0 2px 8px rgba(0,0,0,0.1);
        margin-top: -1rem;
      }

      @media only screen and (max-width: 768px) {
        .wp-block-columns {
          flex-direction: column !important;
        }
      }
    `;
    this.renderer.appendChild(this.el.nativeElement, style);

    // banner hide/show and iframe sizing need the real DOM - browser only
    if (typeof window === 'undefined') return;

    setTimeout(() => {
      const footer = document.getElementById('global-footer');

      if (footer) {
        const observer = new IntersectionObserver(entries => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              this.hideBanners();
            } else {
              this.showBanners();
            }
          });
        });

        observer.observe(footer);
      }
    }, 0);

    setTimeout(() => {
      const iframes = this.el.nativeElement.querySelectorAll('iframe');
      iframes.forEach((iframe: HTMLIFrameElement) => {
        iframe.removeAttribute('width');
        iframe.removeAttribute('height');
        this.renderer.setStyle(iframe, 'width', '300px');
        this.renderer.setStyle(iframe, 'height', '170px');
        this.renderer.setStyle(iframe, 'maxWidth', '100%');
      });
    }, 0);
  }

  private removeSpecialChar(slug: string): string {
    return slug
      .toLowerCase()
      .trim()
      .replace(/[&'"=@]/g, '')
      .replace(/\s+/g, '-')
      .replace(/--+/g, '-');
  }


  setBannersToAbsolute() {
    console.log('Setting banners to absolute position');
    if (!this.leftBanner || !this.rightBanner) return;
    const scrollY = window.scrollY;
    this.renderer.setStyle(this.leftBanner.nativeElement, 'position', 'absolute');
    this.renderer.setStyle(this.leftBanner.nativeElement, 'top', `${scrollY + window.innerHeight - 200}px`);

    this.renderer.setStyle(this.rightBanner.nativeElement, 'position', 'absolute');
    this.renderer.setStyle(this.rightBanner.nativeElement, 'top', `${scrollY + window.innerHeight - 200}px`);
  }

  setBannersToFixed() {
    if (!this.leftBanner || !this.rightBanner) return;
    this.renderer.setStyle(this.leftBanner.nativeElement, 'position', 'fixed');
    this.renderer.setStyle(this.leftBanner.nativeElement, 'top', '100px');

    this.renderer.setStyle(this.rightBanner.nativeElement, 'position', 'fixed');
    this.renderer.setStyle(this.rightBanner.nativeElement, 'top', '100px');
  }

  hideBanners(): void {
    if (this.leftBanner) {
      this.renderer.setStyle(this.leftBanner.nativeElement, 'display', 'none');
    }
    if (this.rightBanner) {
      this.renderer.setStyle(this.rightBanner.nativeElement, 'display', 'none');
    }
  }

  showBanners(): void {
    if (this.leftBanner) {
      this.renderer.setStyle(this.leftBanner.nativeElement, 'display', 'block');
    }
    if (this.rightBanner) {
      this.renderer.setStyle(this.rightBanner.nativeElement, 'display', 'block');
    }
  }
  goToButtonUrl() {
    window.open(this.buttonUrl, '_blank');
  }


}
