import { Component, OnInit, ElementRef, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { Title, Meta, DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { ActivatedRoute } from '@angular/router';
import { ViewportScroller } from '@angular/common';
import { DonationClickTrackerService } from '../donation-click-tracker.service';
import { TENDER_DOCUMENTS } from '../tender/tenders.data';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {
  constructor(private router: Router, private titleService: Title,
    private metaService: Meta,
    private route: ActivatedRoute, private viewportScroller: ViewportScroller,
    private donationTracker: DonationClickTrackerService) { }
  @ViewChild('counterSection', { static: true }) counterSection!: ElementRef;
  stopcounters: any[] = [];
  doctors: number = 0;
  patients: number = 0;
  established: number = 0;
  bed: number = 0;
  insurance: number = 0;
  // scrolling tender strip under the hero video
  tenderMarqueeText: string = TENDER_DOCUMENTS.map(tender => tender.title).join('  •  ');
  selectedSpecialty: string = '';
  selectedDepartment: string = '';
  isDepartmentDisabled: boolean = true;



  navigateToPage() {
    this.router.navigate(['/about-us']);
    console.log('About Us');
  }

  navigateToCoo() {
    this.navigateToLeader('coo');
  }

  navigateToLeader(section: string) {
    this.router.navigate(['/about-us'], { fragment: section });
  }
  donate() {
    // opens the donation portal and logs the click to the Google Sheet
    this.donationTracker.openDonatePage('Home Page - Donate Here');
  }
  emergency() {
    this.router.navigate(['best-emergency-trauma-multispeciality-hospital-bangalore']);
  }
  lab() {
    this.router.navigate(['laboratory-services-bangalore']);
  }
  radiology() {
    this.router.navigate(['top-diagnostics-multi-speciality-hospital-bangalore']);
  }
  pharmacy() {
    this.router.navigate(['24-hours-pharmacy-store-bangalore']);
  }
  dialysis() {
    this.router.navigate(['best-kidney-dialysis-multispeciality-hospital-bangalore']);
  }
  tkr() {
    this.router.navigate(['/total-knee-replacement-bangalore']);
  }
  hernia() {
    this.router.navigate(['/hernia-hospital-bangalore']);
  }
  proctology() {
    this.router.navigate(['/piles-hospital-bangalore']);
  }
  allergyClinic() {
    this.router.navigate(['/allergy-clinic-in-bangalore']);
  }
  diabeticFoot() {
    this.router.navigate(['/diabetic-foot-clinic-in-bangalore']);
  }

  showContent: any = 'default';
  showTitle: any = 'default'
  showImage: any = 'default';

  features = [
    {
      name: 'Yoga',
      icon: 'best_yoga_hospital_in_rrnagar.png',
      className: 'yoga',
      key: 'yoga',
      image: 'yoga-hover.png',
      url: 'yoga-therapy-bangalore',
      alt: 'best yoga hospital in rrnagar'
    },
    {
      name: 'Naturopathy',
      icon: 'best_naturopathy_hospital_in_rrnagar.webp',
      className: 'naturopathy',
      key: 'naturopathy',
      image: 'naturopathy-hover.webp',
      url: 'lifestyle-medicine-bangalore',
      alt: 'best naturopathy hospital in rrnagar'
    },
    {
      name: 'Modern Medicine',
      icon: 'best_modern_medicine_hospital_in_rrnagar.webp',
      className: 'modern-medicine',
      key: 'modern-medicine',
      image: 'modern-medicine-hover.webp',
      url: '/specialities/best-modern-medicine-hospital-in-bangalore',
      alt: 'best modern medicine hospital in rrnagar'
    },
    {
      name: 'Ayurveda',
      icon: 'best_ayurveda_hospital_in_rrnagar.webp',
      className: 'ayurveda',
      key: 'ayurveda',
      image: 'ayurveda-hover.webp',
      url: 'ayurvedic-treatment-bangalore',
      alt: 'best ayurveda hospital in rrnagar'
    },
    {
      name: 'Homeopathy',
      icon: 'best_homeopathy_hospital_in_rrnagar.webp',
      className: 'homeopathy',
      key: 'homeopathy',
      image: 'Homeopaathy-hover.png',
      url: 'homeopathy-treatment-bangalore',
      alt: 'best homeopathy hospital in rrnagar'
    }
  ];
  navigateTo(url: string) {
    this.router.navigate([url]);
  }

  onMouseOver(key: string) {
    this.showContent = key;
    this.showTitle = key;
    this.showImage = key;
  };

  onMouseOut() {
    this.showContent = 'default';
    this.showTitle = 'default';
    this.showImage = 'default';
  }

  content: any = {
    'default': 'India\'s First Integrated Multi Speciality Hospital Blending Modern And Indian Medicine For Holistic Healing',
    'yoga': 'Yoga is a group of physical, mental and spiritual practices or disciplines which originated in ancient India. Yoga is one of the six Āstika schools of Indian philosophical traditions.',
    'naturopathy': '',
    'modern-medicine': 'Modern medicine or medicine as we know it, started to emerge after the Industrial Revolution in the 18th century. At this time, there was rapid growth in economic activity in Modern Europe and the Americas.',
    'ayurveda': 'Ayurveda is a system of medicine with historical roots in the Indian subcontinent. Globalized and modernized practices derived from Ayurveda traditions are a type of alternative medicine.',
    'homeopathy': "Homeopathy is a natural healing system that believes ' like cure like ' the idea that a substance causing symptoms in a healthy person can be used in tiny, highly diluted doses to treat similar symptoms in sick person. This gentle approach aims  to stimulate the body's self healing processes using carefully prepared remedies tailored to each person's unique needs. Trusted for centuries, homeopathy offers a holistic, individualised path to wellness by addressing both mind and body with no side effects."
  };

  title: any = {
    'default': '',
    'yoga': 'Yoga',
    'naturopathy': 'Lifestyle',
    'modern-medicine': 'Modern Medicine',
    'ayurveda': 'Ayurveda',
    'homeopathy': 'Homeopathy'
  }
  image: any = {
    'default': 'assets/best_multispeciality_hospital_near_me.png',
    'yoga': 'assets/yoga-outline.png',
    'naturopathy': 'assets/naturopathy-outline.png',
    'modern-medicine': 'assets/medicine-outline.png',
    'ayurveda': 'assets/ayurveda-outline.png',
    'homeopathy': 'assets/homeopathy-outline.png'
  }

  onSubmit(form: any) {
    console.log("form")
    if (form.valid) {
      this.router.navigate(['/doctor'], {
        queryParams: {
          specialty: this.selectedSpecialty,
          department: this.selectedDepartment
        }
      });
    }
  }
  onSpecialtyChange() {
    if (this.selectedSpecialty === 'generalMedicine') {
      this.isDepartmentDisabled = false;
    } else {
      this.isDepartmentDisabled = true;
      this.selectedDepartment = ''; // Reset department if it's disabled
    }
  }

  ngOnInit() {
    const options = {
      root: null, // Use the viewport as the root
      threshold: 0.5 // Trigger when 50% of the section is visible
    };
    this.route.fragment.subscribe(fragment => {
      if (fragment && typeof window !== 'undefined') {
        setTimeout(() => {
          this.viewportScroller.scrollToAnchor(fragment);
        }, 100); // slight delay ensures DOM is ready
      }
    });
    this.titleService.setTitle("Best Multispeciality Hospital in Bangalore");

    // Set the meta description
    this.metaService.updateTag({ name: 'description', content: 'Rashtrotthana Hospital - Best multispeciality hospital in Bangalore offering world-class healthcare and treatments at affordable costs.' });

    // Optionally set other meta tags
    this.metaService.updateTag({ name: 'keywords', content: 'Best Multispeciality Hospital In Bangalore, Top Hospital in Bangalore, Rashtrotthana Hospital' });

    // Server rendering (SSR): no IntersectionObserver or animation - show the final
    // numbers so the HTML search engines read has the real figures.
    if (typeof IntersectionObserver === 'undefined') {
      this.box.forEach(b => (b.number = b.target));
      return;
    }

    const observer = new IntersectionObserver(this.startCounter.bind(this), options);
    observer.observe(this.counterSection.nativeElement);
  }
  startCounter(entries: IntersectionObserverEntry[], observer: IntersectionObserver) {
    entries.forEach(entry => {
      console.log('Intersection entry:', entry);
      if (entry.isIntersecting) {
        console.log('Section is intersecting, starting counter');

        this.incrementCounter(0);
        this.incrementCounter(1);
        this.incrementCounter(2);
        this.incrementCounter(3);
        this.incrementCounter(4);

        observer.unobserve(entry.target); // Stop observing once counter starts
      }
    });
  }

  incrementCounter(index: number) {
    const target = this.box[index].target;
    const duration = 2000; // Duration in milliseconds
    const intervalTime = 10; // Interval time in milliseconds
    const totalSteps = duration / intervalTime;
    const incrementStep = Math.ceil(target / totalSteps);
    this.stopcounters[index] = setInterval(() => {
      if (this.box[index].number < target) {
        this.box[index].number = Math.min(this.box[index].number + incrementStep, target);
      } else {
        clearInterval(this.stopcounters[index]);
      }
    }, intervalTime);
  }

  box = [{
    icon: 'doctor-icon.png',
    number: 0,
    target: 100,
    statement: 'Doctors at work',
    showPlus: true
  },
  {
    icon: 'patient-icon.png',
    number: 0,
    target: 100000,
    statement: 'Happy Patients',
    showPlus: true,
    indianFormat: true   // shown as 1,00,000
  },
  {
    icon: 'hospital-icon.png',
    number: 0,
    target: 2022,
    statement: 'Established'
  },
  {
    icon: 'bed-icon.png',
    number: 0,
    target: 150,
    statement: 'Medical Beds',
    showPlus: true
  },
  {
    icon: 'Staff.png',
    number: 0,
    target: 25,
    statement: 'Insurance Tie Up '
  }
  ]
  slidearray = [
    { img: '../../assets/testinomials_female_icon.webp', review: "Good establishment for medical care. Patients are more likely to place their trust in a physician like Dr. Manisha who demonstrates real concern for her patients. Having the atmosphere of one's own home. exceptional attention paid to the maintaining of cleanliness, as well as really helpful and kind staff members. The entirety of this is satisfactory; but, I do have one suggestion: would it be possible for you to please open all of the other super speciality departments? Because of this, there will be no need for us to locate for another hospital because all of the amenities would be located in the same location. RR Nagar Bengaluru", name: 'Tejaswini Gowda', place: 'Bengaluru' },
    { img: '../../assets/testinomials_male_icon.webp', review: "Two weeks ago, I visited the hospital for my brother's admission. It was a very clean atmosphere. and courteous employees... Doctors as well as nurses are very respectful and qualified", name: 'Sathya Narayana', place: 'Bengaluru' },
    { img: '../../assets/testinomials_male_icon.webp', review: "I have admitted under Dr.Nishanth pai ayurveda, they have treated me very well. Service is too good. I came from Telangana for the treatment.I felt I'm in safe hands. Thank you", name: 'Anil Pawar', place: 'Bengaluru' },
    { img: '../../assets/testinomials_female_icon.webp', review: "I consulted Dr.Manisha (gastro general surgeon). Best in her field. And very helpful. Also consulted Dr.Anand Shankar, Very caring and motivating person. Thank you so much to both doctors and team.", name: 'Seema Katti', place: 'Bengaluru' },
    { img: '../../assets/testinomials_female_icon.webp', review: "We went here for a radiographs and the process was very smooth. Charges were also very reasonable. The infrastructure looks very promising and this hospital has a great future if they get a team of exceptional doctors.", name: 'Hema Rudrappa', place: 'Bengaluru' },
    { img: '../../assets/testinomials_female_icon.webp', review: "Excellent health care services with clean and hygienic conditions token of thanks to the doctors and excellent housekeeping Vinod, Rajini, Snega and others are very cooperating. Good catering and patient wellness. Overall great recovery ", name: 'Sholenkee Mitra', place: 'Bengaluru' },
    { img: '../../assets/testinomials_male_icon.webp', review: "I had a great experience at Rashtrotthana Hospital. The staff were extremely friendly and helpful and the facilities were modern and clean. My mother felt like she was in very safe hands throughout the procedure, thanks to their top-notch medical care. I would highly recommend this hospital to anyone looking for quality health care services.", name: 'Rajeev VK', place: 'California' }
  ];

  journeyData: any = [
    { title: 'Founded', description: 'December 2022, with a vision to deliver compassionate, high-quality healthcare.' },
    { title: 'Initial Milestone', description: 'Achieved NABH Entry Level Certification in December 2023.' },
    { title: 'Full Accreditation', description: 'Within 3 years, we reached NABH Full Level Accreditation - a rare feat with one of the fewest number of NCs in such a short time.' },
    { title: 'Patient Care', description: '1,00,000+ happy patients served, reflecting our commitment to quality and compassionate healthcare.' },
    { title: 'Surgeries', description: '3,000+ Successful Surgeries performed to date.' },
    { title: 'Specialty Clinics', description: 'Weekly Ano-rectal, Hernia & Liver Clinics and Sunday Clinics for the community.' },
    { title: 'Team', description: '90+ expert doctors across 25+ specialties dedicated to delivering excellence every day.' },
    { title: 'Social Responsibility', description: 'Conducting free medical camps benefiting 18,000+ individuals across orphanages, old age homes and schools.' },
    { title: 'Health Programs', description: 'Active school health programs and community awareness initiatives.' },
    { title: 'Insurance & Corporate Tie-ups', description: 'Empanelment with leading corporate partners and TPAs.' },
  ]


  cards = [
    { name: 'Toyota', image: 'assets/tie-up-page/img-1.png' },
    { name: 'Arvind Store', image: 'assets/tie-up-page/img-2.png' },
    { name: 'Chinmaya', image: 'assets/tie-up-page/img-3.png' },
    { name: 'Chinmaya', image: 'assets/tie-up-page/img-4.png' },
    { name: 'Kanti Sweets', image: 'assets/tie-up-page/img-5.png' },
    { name: 'LCIS', image: 'assets/tie-up-page/LCIS.png' },
    { name: 'Durga Parameshwari Welfare Association', image: 'assets/tie-up-page/Durga-parameshwari-welfare-association.jpeg' },
    { name: 'Britania', image: 'assets/tie-up-page/Britania.jpeg' },
    { name: 'Canara Syndicate Bank Retired Staff organisation (CSBRSO)', image: 'assets/tie-up-page/canara.webp' },
    { name: 'Prarthana.in.World School', image:'assets/tie-up-page/prarthana.webp'},
    { name: 'Toyota Kirloskar Motor Private Ltd.', image:'assets/tie-up-page/tkap.webp'},

  ];

  cards1 = [

    { name: 'Aryan Opulence', image: 'assets/tie-up-page/img-6.png' },
    { name: 'Good Shepherd Institution', image: 'assets/tie-up-page/img-7.png' },
    { name: 'Federal Bank', image: 'assets/tie-up-page/img-8.png' },
    { name: 'Federal Bank', image: 'assets/tie-up-page/img-9.png' },
    { name: 'Indo American High Breed Seeds', image: 'assets/tie-up-page/img-10.png' },
    { name: 'RNS', image: 'assets/tie-up-page/RNS.jpeg' },
    { name: 'RRWA', image: 'assets/tie-up-page/RRWA.jpeg' },
    { name: 'Malenadu Janashakthi Vedike', image: 'assets/tie-up-page/malenadu-janashakthi-vedike.webp' },
    { name: 'Kodava Samaja (R)', image: 'assets/tie-up-page/kodava_samaja.webp' },
    { name: 'Sri RR Temple', image: 'assets/tie-up-page/ohm.webp' },

  ]

  cards2 = [
    { name: 'IKA - India Private Limited', image: 'assets/tie-up-page/img-11.png' },
    { name: 'Suguna Upper Crest', image: 'assets/tie-up-page/img-12.png' },
    { name: 'Indo American High Breed Seeds', image: 'assets/tie-up-page/img-13.png' },
    { name: 'Kanti Sweets', image: 'assets/tie-up-page/img-14.png' },
    { name: 'Federal Bank', image: 'assets/tie-up-page/img-15.webp' },
    { name: 'TKG', image: 'assets/tie-up-page/TKG.png' },
    { name: 'Tata Promont', image: 'assets/tie-up-page/Tata-promont.jpeg' },
    { name: 'NCC', image: 'assets/tie-up-page/NCC.jpeg' },
    { name: 'Vidyashekhtra Vidyapeeth Trust.', image: 'assets/tie-up-page/vidyakshetra.webp' },
    { name: 'Hiriya Nagareekara Vedika (R)', image: 'assets/tie-up-page/hiriya-nagarika.webp' },

    
  ]


  goToPhysio(){
    this.router.navigate(['/facility/physiotherapy-services-bangalore']);
    console.log("clicked");
  }

  goToContact(){
    this.router.navigate(['/contact-us-bangalore']);
  }
}
