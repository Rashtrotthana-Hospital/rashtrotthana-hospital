import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Router, NavigationEnd, Event } from '@angular/router';
import { filter } from 'rxjs/operators';
import { AnalyticsService } from './analytics.service';
import { MessageService } from 'primeng/api';
import { Meta, Title } from '@angular/platform-browser';
import { CanonicalUrlService } from './canonical-url.service';
import { FacebookPixelService } from './facebook-pixel.service';

import { SeoSchema } from './SEO/seo-schema';
import { SCHEMA_MAP } from './SEO/schema-map';

declare let gtag: Function;
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent implements OnInit {
  constructor(
    private router: Router,
    private analyticsService: AnalyticsService,
    private messageService: MessageService,
    private meta: Meta,
    private title: Title,
    private canonicalService: CanonicalUrlService,
    private pixelService: FacebookPixelService,
    private SeoSchema: SeoSchema,
    @Inject(PLATFORM_ID) private platformId: object,
  ) {
    this.router.events
      .pipe(
        filter(
          (event): event is NavigationEnd => event instanceof NavigationEnd,
        ),
      )
      .subscribe((event) => {
        console.log('NavigationEnd fired');

        const url = event.urlAfterRedirects.split('?')[0];
        console.log('Current URL:', url);

        console.log('Schema exists:', SCHEMA_MAP[url]);

        if (SCHEMA_MAP[url]) {
          this.SeoSchema.setSchema(SCHEMA_MAP[url]);
          console.log('Schema injected');
        }
      });
  }

  isCareerPage = false;
  isHomePage = false;
  ngOnInit() {
    // this.router.events.subscribe((event) => {
    //     if (!(event instanceof NavigationEnd)) {
    //         return;
    //     }
    //     window.scrollTo(0, 0)
    // });
    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        this.isCareerPage = event.urlAfterRedirects === '/career';
      }
    });

    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        this.isHomePage = event.urlAfterRedirects === '/';
      }
    });

    this.setMetaTags();

    // Everything below touches window/document/gtag, which do not exist when the
    // page is rendered on the server (SSR). Run it in the browser only.
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    document.addEventListener('DOMContentLoaded', () => {
      const chatBotPopup = document.getElementById('chatBotPopup');
      const notificationSound = document.getElementById(
        'audio',
      ) as HTMLAudioElement;

      setTimeout(() => {
        chatBotPopup?.classList.remove('initial');
        chatBotPopup?.classList.add('show');

        if (notificationSound) {
          notificationSound.play().catch((error) => {
            console.error('Audio playback failed:', error);
            console.log('This might be due to autoplay restrictions.');
          });
        } else {
          console.error('Notification sound element not found.');
        }
      }, 7000);

      setTimeout(() => {
        chatBotPopup?.classList.remove('show');
        chatBotPopup?.classList.add('hide');
      }, 20000);

      chatBotPopup?.addEventListener('transitionend', () => {
        if (chatBotPopup.classList.contains('hide')) {
          chatBotPopup.style.display = 'none';
        }
      });
    });

    this.router.events
      .pipe(filter((event: Event) => event instanceof NavigationEnd))
      .subscribe(() => {
        window.scrollTo(0, 0);
      });

    this.router.events
      .pipe(
        filter(
          (event: Event): event is NavigationEnd =>
            event instanceof NavigationEnd,
        ),
      )
      .subscribe((event: NavigationEnd) => {
        // GA4-recommended SPA page_view (sent once per navigation, incl. the
        // initial load since automatic page_view is disabled in index.html).
        if (typeof gtag === 'function') {
          gtag('event', 'page_view', {
            page_path: event.urlAfterRedirects,
            page_location: window.location.href,
            page_title: document.title,
          });
        }
      });

    // Set up global rules for special cases
    // this.canonicalService.setCustomRules({
    //   // Duplicate content scenarios
    //   '/product-detail/:id': '/products/:id',
    //   '/old-about': '/about',
    //   '/legacy/contact': '/contact',

    //   // Pagination - point to main page
    //   '/products?page=1': '/products',
    //   '/blog?page=1': '/blog',

    //   // Parameter variations that should point to clean URLs
    //   '/search?category=all': '/search',
    // });
  }

  setMetaTags() {
    this.title.setTitle('Rashtrotthana Hospital');
    this.meta.updateTag({
      name: 'description',
      content:
        'Rashtrotthana Hospital provides exceptional healthcare services. Visit us for quality medical treatment.',
    });
    this.meta.updateTag({
      property: 'og:title',
      content: 'Rashtrotthana Hospital',
    });
    this.meta.updateTag({
      property: 'og:description',
      content:
        'Rashtrotthana Hospital provides exceptional healthcare services. Visit us for quality medical treatment.',
    });
    this.meta.updateTag({
      property: 'og:image',
      content: 'https://www.rashtrotthanahospital.com/assets/logo.png',
    });
    this.meta.updateTag({
      property: 'og:url',
      content: 'https://www.rashtrotthanahospital.com/',
    });
  }
  closeChatBot: boolean = true; // Initially closed
  toggleChatBot() {
    this.closeChatBot = !this.closeChatBot; // Toggle the visibility state
  }
}
