import { Component,OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ViewportScroller } from '@angular/common';
import * as AOS from 'aos';

import { Title, Meta,DomSanitizer,SafeHtml } from '@angular/platform-browser';
import { DonationClickTrackerService } from '../donation-click-tracker.service';
declare let gtag: Function;

@Component({
  selector: 'app-donation',
  templateUrl: './donation.component.html',
  styleUrl: './donation.component.css'
})

export class DonationComponent implements OnInit {
  constructor(private router: Router,
    private viewportScroller: ViewportScroller,private titleService: Title, private metaService: Meta,
    private donationTracker: DonationClickTrackerService) { }

  // opens the donation portal and logs the click to the Google Sheet
  donateNow(source: string) {
    this.donationTracker.openDonatePage(source);
  }
  ngOnInit() {
    // AOS animates in the browser only (not during server rendering)
    if (typeof window !== 'undefined') AOS.init();
    this.titleService.setTitle("Support Healthcare | Donate to Rashtrotthana Hospital");  

    this.metaService.updateTag({ name: 'description', content: 'Contribute to quality healthcare by donating to Rashtrotthana Hospital in Bangalore. Your support makes a difference in patient care.' });
  
    this.metaService.updateTag({ name: 'keywords', content: 'hospital donation, charitable hospital, support healthcare Bangalore' });
  }
  
  scrollToSection() {
    this.viewportScroller.scrollToAnchor('container_2');
  }

  trackPhoneClick() {
    if (typeof gtag === 'function') {
    gtag('event', 'conversion', {
      'send_to': 'AW-16656770043/-YEMCITg09IZEPvHyIY-',
      'event_callback': () => {
        console.log('Phone call conversion tracked!');
      }
    });
  }
  }
}
