import { Component } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';

declare function gtag(command: string, eventName: string, params?: any): void;
declare const qp: any;

@Component({
  selector: 'app-thank-you',
  templateUrl: './thank-you.component.html',
  styleUrl: './thank-you.component.css'
})
export class ThankYouComponent {

  constructor(private title: Title, private meta: Meta) {
    this.title.setTitle('Thank You | Rashtrotthana Hospital');
    // Post-conversion confirmation page: keep it out of the search index.
    this.meta.updateTag({ name: 'robots', content: 'noindex, follow' });
  }

  ngOnInit() {
    // conversions are tracked in the browser only (not during server rendering)
    if (typeof window === 'undefined') return;
    this.trackConversion()
    this.trackQuoraConversion()
  }

  trackConversion() {
    console.log('g-tag event triggered');
    gtag('event', 'conversion', {
      send_to: 'AW-16656770043/x-W0COOwn-gaEPvHyIY-'
    });
  }

  trackQuoraConversion() {
    if (typeof qp === 'function') {
      qp('track', 'GenerateLead');
    } else {
      console.error('Quora Pixel not loaded.');
    }
  }

}
