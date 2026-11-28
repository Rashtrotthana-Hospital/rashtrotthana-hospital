const BASE = 'https://www.rashtrotthanahospital.com';

const HOSPITAL = {
  '@type': 'Hospital',
  name: 'Rashtrotthana Hospital',
  url: BASE,
  telephone: '080 6923 9999',
  address: {
    '@type': 'PostalAddress',
    streetAddress:
      'Jayadev Memorial Rashtrotthana Hospital & Research Centre, Rajarajeshwari Nagar, BEML 5th Stage',
    addressLocality: 'Bengaluru',
    addressRegion: 'Karnataka',
    postalCode: '560098',
    addressCountry: 'IN',
  },
};

export const MODERN_MEDICINE_SCHEMA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'MedicalService',
      name: 'General & Internal Medicine Department',
      url: BASE + '/specialities/best-modern-medicine-hospital-in-bangalore',
      medicalSpecialty: 'General Medicine',
      description:
        'Rashtrotthana Hospital offers comprehensive general and internal medicine care including diagnosis and management of fever, infections, diabetes, hypertension, thyroid and lifestyle diseases.',
      provider: HOSPITAL,
      areaServed: { '@type': 'City', name: 'Bangalore' },
      availableService: [
        'General physician consultation',
        'Diabetes management',
        'Hypertension management',
        'Infectious disease treatment',
        'Thyroid disorder management',
        'Preventive health care',
      ],
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: BASE + '/' },
        { '@type': 'ListItem', position: 2, name: 'Specialities', item: BASE + '/specialities' },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Best General Medicine Hospital in Bangalore',
          item: BASE + '/specialities/best-modern-medicine-hospital-in-bangalore',
        },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'What does a general physician treat?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'A general physician diagnoses and treats common illnesses such as fever, infections, diabetes, hypertension and thyroid disorders, and coordinates further specialist care when needed.',
          },
        },
        {
          '@type': 'Question',
          name: 'Which is the best hospital for general medicine in Bangalore?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Rashtrotthana Hospital in RR Nagar, Bangalore provides comprehensive general and internal medicine care with experienced physicians and modern diagnostic facilities.',
          },
        },
      ],
    },
  ],
};

export const GENERAL_SURGERY_SCHEMA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'MedicalService',
      name: 'General Surgery Department',
      url: BASE + '/specialities/best-general-surgery-hospital-in-bangalore',
      medicalSpecialty: 'Surgical',
      description:
        'Rashtrotthana Hospital provides advanced general and laparoscopic surgery including hernia repair, gallbladder surgery, appendix surgery and other minimally invasive procedures.',
      provider: HOSPITAL,
      areaServed: { '@type': 'City', name: 'Bangalore' },
      availableService: [
        'Laparoscopic surgery',
        'Hernia repair surgery',
        'Gallbladder (gallstone) surgery',
        'Appendix surgery',
        'Proctology / piles surgery',
        'Endoscopic surgery',
      ],
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: BASE + '/' },
        { '@type': 'ListItem', position: 2, name: 'Specialities', item: BASE + '/specialities' },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Best General Surgery Hospital in Bangalore',
          item: BASE + '/specialities/best-general-surgery-hospital-in-bangalore',
        },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'What conditions does a general surgeon treat?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'General surgeons treat conditions such as hernias, gallstones, appendicitis, piles and other abdominal problems, often using minimally invasive laparoscopic techniques.',
          },
        },
        {
          '@type': 'Question',
          name: 'Which is the best hospital for laparoscopic surgery in Bangalore?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Rashtrotthana Hospital in RR Nagar, Bangalore offers advanced laparoscopic and general surgery with experienced surgeons and modern operation theatres.',
          },
        },
      ],
    },
  ],
};
