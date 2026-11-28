import { Component } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';

@Component({
  selector: 'app-diabetic-foot',
  standalone: false,
  templateUrl: './diabetic-foot.html',
  styleUrl: './diabetic-foot.css'
})
export class DiabeticFoot {
  constructor(private title: Title, private meta: Meta) {
    this.title.setTitle('Diabetic Foot Clinic in Bangalore | Rashtrotthana Hospital');
    const description =
      "Specialised diabetic foot care in Bangalore - ulcer treatment, wound care and reconstructive surgery at Rashtrotthana Hospital's diabetic foot clinic.";
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ property: 'og:title', content: 'Diabetic Foot Clinic in Bangalore | Rashtrotthana Hospital' });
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
    title: 'Diabetic Foot',
    name: 'Dr. Sameer M. Halageri',
    degree: `MBBS, MS, MCH,
     Plastic and Reconstructive Surgery`,
    experience: '12+ Years',
    timings: 'Every Tuesday & Saturday, | 9:00 AM – 11:00 AM',
    speciality: 'Plastic and Reconstructive Surgery',
    image: 'assets/Doc-Inv-Page/Dr-Sameer-M-Halageri-dq.webp',
    slug: 'dr-sameer-m-halageri',

    icons: {
      experience: 'assets/allergy-clinic/icon-park-solid_loading-three.png',
      timings: 'assets/allergy-clinic/mdi_clock.png',
      speciality: 'assets/diabetic/plastic-surgery.svg'
    }
  };
}
