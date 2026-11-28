import { Injectable } from '@angular/core';

declare let gtag: Function;

@Injectable({
  providedIn: 'root'
})
export class AnalyticsService {

  constructor() { }
  public sendPageView(url: string) {
    // Use a GA4 page_view event (not gtag('config', ...)) so this never
    // re-initialises the tag or double-counts if used alongside AppComponent.
    if (typeof gtag === 'function') {
      gtag('event', 'page_view', { page_path: url });
    }
  }

  public sendEvent(action: string, category: string, label?: string, value?: number) {
    if (typeof gtag === 'function') {
      gtag('event', action, {
        event_category: category,
        event_label: label,
        value: value
      });
    }
  }
}
