import { Component } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';

@Component({
  selector: 'app-terms-and-conditions',
  templateUrl: './terms-and-conditions.component.html',
  styleUrl: './terms-and-conditions.component.css'
})

export class TermsAndConditionsComponent {

  constructor(private title: Title, private meta: Meta) {
    this.title.setTitle('Terms & Conditions | Rashtrotthana Hospital');
    const description =
      'Terms and conditions for using the Rashtrotthana Hospital, Bangalore website and its online services.';
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ property: 'og:title', content: 'Terms & Conditions | Rashtrotthana Hospital' });
    this.meta.updateTag({ property: 'og:description', content: description });
  }

}
