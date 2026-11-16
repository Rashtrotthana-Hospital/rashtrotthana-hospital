import { Component, OnInit } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';

interface InstructionSection {
  icon: string;
  title: string;
  points: string[];
  note?: string;
  highlight?: boolean;
}

@Component({
  selector: 'app-health-checkup-instructions',
  templateUrl: './health-checkup-instructions.component.html',
  styleUrl: './health-checkup-instructions.component.css'
})
export class HealthCheckupInstructionsComponent implements OnInit {

  readonly helpline = '8904010215';

  /** quick summary shown at the top of the page */
  readonly quickChecklist: string[] = [
    'Come on an empty stomach (10-12 hours fasting, water allowed)',
    'Bring your prescriptions / current medicines',
    'No smoking or alcohol for 24 hours before',
    'Wear comfortable, casual clothing',
    'Keep 3-6 hours free for the check-up'
  ];

  readonly sections: InstructionSection[] = [
    {
      icon: '🍽️',
      title: 'Fasting Instructions',
      highlight: true,
      points: [
        'Certain tests require an empty stomach or overnight fasting (10-12 hours). You may drink plain water during this period. Please do not over-fast (beyond 13-14 hours).',
        'Please report for your check-up on an empty stomach.',
        'PPBS (Postprandial Blood Sugar): Eat your usual breakfast and note the time you start eating. Come for sample collection 1 hour 30 minutes after breakfast. Do not come earlier, and avoid eating or drinking anything other than water until the sample is taken.'
      ]
    },
    {
      icon: '💧',
      title: 'Hydration Precaution',
      points: [
        'USG (Abdomen and Pelvis) requires a full bladder. Please drink 3-4 glasses of water one hour before arriving at the centre.'
      ]
    },
    {
      icon: '💊',
      title: 'Medication and Medical Conditions',
      points: [
        'Bring along your prescriptions / medications if you are on any treatment.'
      ]
    },
    {
      icon: '👕',
      title: 'Clothing',
      points: [
        'Dress comfortably and casually; be prepared to change clothes frequently between tests.'
      ]
    },
    {
      icon: '♀️',
      title: 'Women, Please Note',
      highlight: true,
      points: [
        'If pregnant or suspecting pregnancy, please avoid X-ray, Mammography, CT and DEXA Scan. Inform staff on arrival.',
        'If menstruating on the day of the appointment, inform the nurse upon arrival.',
        'Certain tests may need to be rescheduled, as the presence of blood can cause inaccurate results.'
      ]
    },
    {
      icon: '🚭',
      title: 'Avoidance',
      points: [
        'Avoid smoking and consuming alcohol for a minimum of 24 hours before the check-up.'
      ]
    },
    {
      icon: '📅',
      title: 'Package Validity and Review',
      points: [
        'Health check packages are valid for 1 week from the date of booking.',
        'Please complete all the tests within this period. Tests not completed within 1 week will need to be re-booked.',
        'Ensure the doctor review, if applicable, is completed within this period.'
      ]
    },
    {
      icon: '⏱️',
      title: 'Duration of Tests',
      points: [
        'Expect the complete check-up to take up to 3-6 hours.',
        'Saturdays and Mondays tend to be busier. Please plan your day accordingly.'
      ],
      note: 'Timings may vary depending on the tests included, patient rush, or other circumstances.'
    },
    {
      icon: '🩺',
      title: 'Consultation',
      points: [
        'Doctor consultation slots are available after 2:30 PM.'
      ]
    },
    {
      icon: '🧾',
      title: 'Additional Tests / Charges',
      points: [
        'The Consultant Physician\'s opinion and advice are based on the standard tests included in your package.',
        'Any further tests or consultation recommended by the doctor beyond the package will be charged extra.',
        'For such additional tests, both the test duration and report delivery time will increase beyond the standard timelines, depending on the nature of the test.'
      ]
    },
    {
      icon: '📲',
      title: 'Report Dispatch',
      points: [
        'Your reports are shared via WhatsApp within 3-6 hours.'
      ],
      note: 'Dispatch time may vary in some circumstances, such as special tests, repeat testing, or technical delays.'
    }
  ];

  constructor(private titleService: Title, private metaService: Meta) { }

  ngOnInit(): void {
    this.titleService.setTitle('Health Check-Up Instructions | Rashtrotthana Hospital Bangalore');
    this.metaService.updateTag({
      name: 'description',
      content: 'How to prepare for your health check-up at Rashtrotthana Hospital, Bengaluru: fasting, PPBS timing, full bladder for ultrasound, package validity, duration, consultation timings and report dispatch.'
    });
  }

  print(): void {
    window.print();
  }
}
