import { Component, ElementRef, ViewChild, Renderer2 } from '@angular/core';
import { DomSanitizer, SafeResourceUrl, Title, Meta } from '@angular/platform-browser';


@Component({
  selector: 'app-tie-up-page',
  templateUrl: './tie-up-page.component.html',
  styleUrl: './tie-up-page.component.css'
})
export class TieUpPageComponent {

  @ViewChild('knowMoreSection') knowMoreSection!: ElementRef;

  scrollToSection() {
    this.knowMoreSection.nativeElement.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }

  // elfsightUrl: SafeResourceUrl;

  constructor(private renderer: Renderer2, private title: Title, private meta: Meta) {
    this.title.setTitle('Corporate Health Tie-Ups | Rashtrotthana Hospital Bangalore');
    const description =
      'Corporate healthcare tie-ups in Bangalore - employee health check-ups, OPD & inpatient care, emergency services and concessions at Rashtrotthana Hospital.';
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ property: 'og:title', content: 'Corporate Health Tie-Ups | Rashtrotthana Hospital Bangalore' });
    this.meta.updateTag({ property: 'og:description', content: description });
  }


  ngOnInit() {
    this.loadElfsightScript();
  }

  loadElfsightScript() {
    // the reviews widget is loaded in the browser only (not during server rendering)
    if (typeof document === 'undefined') return;
    // Check if script already exists to avoid duplicates
    if (!document.querySelector('script[src="https://elfsightcdn.com/platform.js"]')) {
      const script = this.renderer.createElement('script');
      script.src = 'https://elfsightcdn.com/platform.js';
      script.async = true;
      this.renderer.appendChild(document.body, script);
    }
  }




  cards = [
    {
      bgColor: '#FF4F4F',
      hoverBg: '#FFAEAE',
      heading: 'Annual & Periodic Health Check-ups',
      para: 'Standardized and customized health check-up packages for employees to support preventive care, early diagnosis and health monitoring.',
      icon: `assets/tie-up-page/mdi_kids-room.png`
    },
    {
      bgColor: '#42ED33',
      hoverBg: '#B3FFAC',
      heading: 'Outpatient & Inpatient Care',
      para: 'Access to OPD consultations, diagnostic services and inpatient treatment across hospital departments as per agreed terms under the corporate tie-up.',
      icon: `assets/tie-up-page/mdi_patient.png`
    },
    {
      bgColor: '#F476FF',
      hoverBg: '#F8A7FF',
      heading: 'Emergency & First Aid Services',
      para: 'Emergency medical care for accidents and acute medical conditions, including immediate stabilization and further management when required.',
      icon: `assets/tie-up-page/bxs_first-aid.png`
    },
    {
      bgColor: '#DCF900',
      hoverBg: '#F4FFB3',
      heading: 'Health Screening & Awareness Programs',
      para: 'Organization-level health camps, screening programs and awareness sessions focusing on lifestyle diseases, occupational health and preventive healthcare.',
      icon: `assets/tie-up-page/ri_mini-program-fill.png`
    },
    {
      bgColor: '#00E1F6',
      hoverBg: '#A6F8FF',
      heading: 'Employee Family Benefits',
      para: 'Healthcare services and health check-up packages can be extended to employees’ family members, subject to the terms of the corporate agreement.',
      icon: `assets/tie-up-page/vaadin_family.png`
    },
    {
      bgColor: '#9476FF',
      hoverBg: '#BEACFF',
      heading: 'Corporate Concessions',
      para: 'Preferential pricing on consultations, investigations and select services for employees of empanelled organizations.',
      icon: `assets/tie-up-page/ic_baseline-business-center.png`
    },
  ];

  card1 = [
    { name: 'Toyota Kirloskar Motor Private Limited', image: 'assets/tie-up-page/img-1.png' },
    { name: 'Arvind Limited', image: 'assets/tie-up-page/img-4.png' },
    { name: 'Chinmaya Vidyalaya, Banashankari', image: 'assets/tie-up-page/img-3.png' },
    { name: 'Good Shepherd Institution', image: 'assets/tie-up-page/img-6.png' },
    { name: 'Kanti Sweets', image: 'assets/tie-up-page/img-14.png' },
    { name: 'Staff Discount Policy of Rashtrotthana Parishat', image: 'assets/tie-up-page/img-9.png' },
    { name: 'Staff Discount Policy of Rashtrotthana Vidya Kendra', image: 'assets/tie-up-page/img-16.png' },
    { name: 'Lalith Castle International School', image: 'assets/tie-up-page/LCIS.png' },
    { name: 'Sri Durga Parameshwari Layout Owner Welfare Association (SDPLOWA)', image: 'assets/tie-up-page/Durga-parameshwari-welfare-association.jpeg' },
    { name: 'Britannia Industries', image: 'assets/tie-up-page/Britania.jpeg' },
    { name: 'Canara Syndicate Bank Retired Staff organisation (CSBRSO)', image: 'assets/tie-up-page/canara.webp' },
    { name: 'Prarthana.in.World School', image:'assets/tie-up-page/prarthana.webp'},
    { name: 'Toyota Kirloskar Motor Private Ltd.', image:'assets/tie-up-page/tkap.webp'},
    { name: 'Hiriya Nagareekara Vedika (R)', image: 'assets/tie-up-page/hiriya-nagarika.webp' },
  ];


  card2 = [
    { name: 'Aryan Opulence', image: 'assets/tie-up-page/img-2.png' },
    { name: 'Federal Bank', image: 'assets/tie-up-page/img-5.png' },
    { name: 'Indo American High Breed Seeds', image: 'assets/tie-up-page/img-8.png' },
    { name: 'IKA - India Private Limited', image: 'assets/tie-up-page/img-10.png' },
    { name: 'Suguna Upper Crest', image: 'assets/tie-up-page/img-11.png' },
    { name: 'Suguna Pristine Square', image: 'assets/tie-up-page/img-12.png' },
    { name: 'Vijaya Bharathi Vidhyalaya', image: 'assets/tie-up-page/img-13.png' },
    { name: 'Nimhans', image: "assets/tie-up-page/img-15.webp" },
    { name: 'The Kingdom College', image: "assets/tie-up-page/TKG.png" },
    { name: `NCC GP HQ 'A' Bengaluru 4/28`, image: "assets/tie-up-page/NCC.jpeg" },
    { name: 'Tata Promont', image: "assets/tie-up-page/Tata-promont.jpeg" },
    { name: 'RR Nagar Welfare Association', image: "assets/tie-up-page/RRWA.jpeg" },
    { name: 'RNS First Grade College', image: 'assets/tie-up-page/RNS.jpeg' },
    { name: 'Malenadu Janashakthi Vedike', image: 'assets/tie-up-page/malenadu-janashakthi-vedike.webp' },
    { name: 'Kodava Samaja (R)', image: 'assets/tie-up-page/kodava_samaja.webp' },
    { name: 'Sri RR Temple', image: 'assets/tie-up-page/ohm.webp' },
    { name: 'Vidyashekhtra Vidyapeeth Trust.', image: 'assets/tie-up-page/vidyakshetra.webp' },
  ];




}
