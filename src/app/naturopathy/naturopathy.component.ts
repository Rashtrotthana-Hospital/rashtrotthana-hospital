import { Component, OnInit } from '@angular/core';
import { Title, Meta,DomSanitizer,SafeHtml } from '@angular/platform-browser'; 

@Component({
  selector: 'app-naturopathy',
  templateUrl: './naturopathy.component.html',
  styleUrl: './naturopathy.component.css'
})
export class NaturopathyComponent {
  constructor(private titleService: Title, private metaService: Meta, private sanitizer: DomSanitizer) {
    
  }
  ngOnInit(): void {
    this.titleService.setTitle("Comprehensive Lifestyle - Rashtrotthana Hospital Bangalore");  

  this.metaService.updateTag({ name: 'description', content: 'Rashtrotthana Hospital offers expert lifestyle services in Bangalore, focusing on preventive care through healthy lifestyle changes.' });

  this.metaService.updateTag({ name: 'keywords', content: 'lifestyle, preventive care, holistic health, lifestyle changes Bangalore' });

  }
  doctors =[

    {
      image : '../../assets/Dr-Varsha-P.png',
      name : "Dr. Varsha P",
      section : "BAMS, MD(Ayu),YIC",
      designation : "LIFESTYLE",
      experience : "7+",
      alt : 'Dr. Varsha P | Best Yoga & Lifestyle Consultant in Bangalore | Rashtrotthana Hospital'
    },
    {
      image : 'assets/Dr-Shamantha-S.png',
      name : "Dr. Shamantha",
      section : "BAMS",
      designation : "LIFESTYLE",
      experience : "6+",
      alt : 'Dr. Shamantha S | Lifestyle Specialist in Bangalore | Rashtrotthana Hospital'
    },
    {
      image : '/assets/dr-aditi-giridharan.webp',
      name : "Dr. Aditi Giridharan",
      section : "BNYS, MD (Clinical Naturopathy)",
      designation : "NATUROPATHY",
      experience : "",
      alt : 'Dr. Aditi Giridharan | Naturopathy Doctor in Bangalore | Rashtrotthana Hospital'
    }
  ]
}
