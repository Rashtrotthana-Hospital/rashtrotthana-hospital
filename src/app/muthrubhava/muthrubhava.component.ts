import { Component } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';

@Component({
  selector: 'app-muthrubhava',
  templateUrl: './muthrubhava.component.html',
  styleUrl: './muthrubhava.component.css'
})
export class MuthrubhavaComponent {

  constructor(private title: Title, private meta: Meta) {
    this.title.setTitle('Mathrubhava Postnatal Ayurveda Care | Rashtrotthana Hospital');
    const description =
      'Mathrubhava postnatal care in Bangalore - Ayurvedic body massage, Thalam, medicated baths and complimentary baby care for new mothers at Rashtrotthana Hospital.';
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ property: 'og:title', content: 'Mathrubhava Postnatal Ayurveda Care | Rashtrotthana Hospital' });
    this.meta.updateTag({ property: 'og:description', content: description });
  }

  package = [
    {
      image : "../../assets/muthrubhava/side-view-doctor-checking-patient.webp",
      description : "Internal Medications"
    },
    {
      image : "../../assets/muthrubhava/closeup-man-enjoying-relaxing-back-massage-with-honey-spa.webp",
      description : "Sarvanga Abhyanga (Body Massage)"
    },
    {
      image : "../../assets/muthrubhava/Indian-Ayurveda-Academy-Thalam-Treatment-1 1.webp",
      description : "Thalam"
    },
    {
      image : "../../assets/muthrubhava/person-enjoying-scalp-massage-spa.webp",
      description : "Shiro Abhyanga (Head Massage)"
    },
    {
      image : "../../assets/muthrubhava/cropped-hand-woman-massaging-customer.webp",
      description : "Pada Abhyanga (Foot Massage)"
    },
    {
      image : "../../assets/muthrubhava/high-angle-view-masseurs-massaging-customer-table.webp",
      description : "Sarvanga Pariseka (Medicated Water Bath)"
    },
    {
      image : "../../assets/muthrubhava/download 3.webp",
      description : "Kesha Dhoopanam"
    },
    {
      image : "../../assets/muthrubhava/self-healing-tourmaline-therapy-lower-back-backache-belt.webp",
      description : "Udara Veshtana (Abdominal Binding)"
    },
    {
      image : "../../assets/muthrubhava/cropped-hand-parent-holding-baby-girl-bathroom.webp",
      description : "Complimentary Baby massage & Baby bath"
    },
  ]

}
