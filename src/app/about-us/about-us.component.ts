import { Component, OnInit } from '@angular/core';
import { Title, Meta,DomSanitizer,SafeHtml } from '@angular/platform-browser'; 
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-about-us',
  templateUrl: './about-us.component.html',
  styleUrl: './about-us.component.css'
})
export class AboutUsComponent {
  constructor(private titleService: Title, private metaService: Meta, private sanitizer: DomSanitizer, private router: Router, private route: ActivatedRoute) {}

  ngAfterViewInit(): void {
    // Scroll to a section (e.g. #coo) when arriving with a fragment
    this.route.fragment.subscribe(fragment => {
      if (!fragment || typeof document === 'undefined') return;
      setTimeout(() => {
        document.getElementById(fragment)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 300);
    });
  }
  ngOnInit(): void {
  this.titleService.setTitle("About Rashtrotthana Hospital | Bangalore");  

  this.metaService.updateTag({ name: 'description', content: 'Experience holistic healing at Rashtrotthana Hospital with Modern Medicine, Ayurveda, Homeopathy, Yoga and Naturopathy for complete well-being.' });

  this.metaService.updateTag({ name: 'keywords', content: 'rashtrotthana hospital, modern medicine, ayurveda, homeopathy, yoga, naturopathy, affordable healthcarae' });


}

navigateToPage() {
    this.router.navigate(['/samraksha']);
    console.log('About Us');
  }

  openDocument(type: string) {
    this.router.navigate(['/documents', type]);
  }
}
