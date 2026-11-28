import { Component } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';

@Component({
  selector: 'app-allergie-clinic',
  standalone: false,
  templateUrl: './allergie-clinic.html',
  styleUrl: './allergie-clinic.css'
})
export class AllergieClinic {
  constructor(private title: Title, private meta: Meta) {
    this.title.setTitle('Allergy Clinic in Bangalore | Rashtrotthana Hospital');
    const description =
      "Expert allergy testing and treatment at Rashtrotthana Hospital's allergy clinic in Bangalore. Consult our ENT & allergy specialist for lasting relief.";
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ property: 'og:title', content: 'Allergy Clinic in Bangalore | Rashtrotthana Hospital' });
    this.meta.updateTag({ property: 'og:description', content: description });
  }

  showPopup = false

  openPopup() {
    this.showPopup = true
  }

  closePopup() {
    this.showPopup = false
  }

  doctorCard = {
    title: 'Allergy & ENT',
    name: 'Dr. Sandhya S. Patil',
    degree: `MBBS, DLO, DNB (ENT),
     AASC Consultant – ENT and Head & Neck Surgery`,
    experience: '12+ Years',
    timings: 'Every Friday, 3 PM – 4 PM',
    speciality: 'ENT & Allergy Care',
    image: 'assets/Doc-Inv-Page/dr-sandhya-s-sq.webp',
    slug: 'dr-sandhya-s-patil',

    icons: {
      experience: 'assets/allergy-clinic/icon-park-solid_loading-three.png',
      timings: 'assets/allergy-clinic/mdi_clock.png',
      speciality: 'assets/allergy-clinic/Vector.png'
    }
  };

}
