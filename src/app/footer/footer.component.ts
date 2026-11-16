import { Component } from '@angular/core';
import { Router } from '@angular/router';
declare let gtag: Function;

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css'
})
export class FooterComponent {
  constructor(private router: Router) { }
  openLink(type: string) {
    if (type == 'youtube') {
      window.open('https://www.youtube.com/channel/UC5yBntegcZ_lR_IpfkbSVrA', '_blank');
    }
    else if (type == 'facebook') {
      window.open('https://www.facebook.com/rashtrottanahospital', '_blank');
    }
    else if (type == 'twitter') {
      window.open('https://x.com/Jmrhospital', '_blank');
    }
    else if (type == 'instagram') {
      window.open('https://www.instagram.com/rashtrotthanahospital/?fbclid=IwZXh0bgNhZW0CMTEAAR2QboDfEwBQxDe7jIHuAmE-Syn3Y6kRp1NQS6KX71uMpbFO7H-JVHbfYBw_aem_akYFom-c4Mism2XS8h6G-w', '_blank');
    }
    else if (type == 'linkedin') {
      window.open('https://www.linkedin.com/company/89777981/admin/dashboard/', '_blank');
    }
  }
  aboutus() {
    this.router.navigate(['/about-us']);
  }
  home() {
    this.router.navigate(['/']);
  }
  speciality() {
    this.router.navigate(['/specialities']);
  }
  anualReport() {
    this.router.navigate(['/annual-report']);
  }
  tieups() {
    this.router.navigate(['/tie-up-page']);
  }
  facilities() {
    this.router.navigate(['/facility']);
  }
  doctor() {
    this.router.navigate(['/best-doctors-bangalore']);
  }
  health() {
    this.router.navigate(['/health-check-up-packages-bangalore']);
  }
  donation() {
    this.router.navigate(['/donate-to-hospital-bangalore']);
  }
  blog() {
    this.router.navigate(['/blog']);
  }
  insurance() {
    this.router.navigate(['/insurance']);
  }
  career() {
    this.router.navigate(['/career']);
    console.log('career');
  }
  goToReviews() {
    this.router.navigate(['/'], { fragment: 'reviews-section' });
  }
  termsnconditions() {
    this.router.navigate(['/terms-and-conditions'])
  }
  privacyPolicy() {
    this.router.navigate(['/privacy-policy'])
  }
  samraksha() {
    this.router.navigate(['/samraksha'])
  }
  contactUs() {
    this.router.navigate(['/contact-us-bangalore'])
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

  currentYear = new Date().getFullYear();
}

