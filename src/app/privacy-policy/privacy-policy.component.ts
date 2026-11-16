import { Component, OnInit } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';

@Component({
  selector: 'app-privacy-policy',
  templateUrl: './privacy-policy.component.html',
  styleUrl: './privacy-policy.component.css'
})
export class PrivacyPolicyComponent implements OnInit {

  /** shown at the top of the policy - update whenever the text changes */
  readonly lastUpdated = '4 November 2026';

  constructor(private titleService: Title, private metaService: Meta) { }

  ngOnInit(): void {
    this.titleService.setTitle('Privacy Policy | Rashtrotthana Hospital Bangalore');
    this.metaService.updateTag({
      name: 'description',
      content: 'How Rashtrotthana Hospital, Bengaluru collects, uses, shares and protects patient and visitor information, in line with NMC medical ethics and Indian data protection law.'
    });
  }
}
