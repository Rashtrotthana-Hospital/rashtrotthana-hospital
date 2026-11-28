const BASE = 'https://www.rashtrotthanahospital.com';

const ADDRESS = {
  '@type': 'PostalAddress',
  streetAddress:
    'Jayadev Memorial Rashtrotthana Hospital & Research Centre, Rajarajeshwari Nagar, BEML 5th Stage',
  addressLocality: 'Bengaluru',
  addressRegion: 'Karnataka',
  postalCode: '560098',
  addressCountry: 'IN',
};

const CONTACT_POINT = {
  '@type': 'ContactPoint',
  telephone: '+91-80-6923-9999',
  contactType: 'Customer Service',
  areaServed: 'IN',
  availableLanguage: ['English', 'Kannada', 'Hindi'],
};

const HOSPITAL = {
  '@type': ['Hospital', 'MedicalOrganization'],
  '@id': BASE + '/#organization',
  name: 'Rashtrotthana Hospital',
  alternateName: 'Jayadev Memorial Rashtrotthana Hospital & Research Centre',
  url: BASE,
  logo: BASE + '/assets/logo.png',
  image: BASE + '/assets/logo.png',
  telephone: '+91-80-6923-9999',
  email: 'info@rashtrotthanahospital.com',
  address: ADDRESS,
  contactPoint: CONTACT_POINT,
  medicalSpecialty: [
    'Cardiology',
    'Orthopedic',
    'Nephrology',
    'Oncology',
    'Gynecology',
    'Pediatric',
    'Gastroenterology',
    'Neurology',
    'Pulmonary',
  ],
  sameAs: [
    'https://www.facebook.com/rashtrottanahospital',
    'https://www.youtube.com/channel/UC5yBntegcZ_lR_IpfkbSVrA',
    'https://x.com/Jmrhospital',
    'https://www.instagram.com/RashtrotthanaHospital',
  ],
};

export const ABOUT_SCHEMA = {
  '@context': 'https://schema.org',
  '@graph': [
    HOSPITAL,
    {
      '@type': 'AboutPage',
      url: BASE + '/about-us',
      name: 'About Rashtrotthana Hospital',
      description:
        'Learn about Rashtrotthana Hospital (Jayadev Memorial Rashtrotthana Hospital & Research Centre), a multispeciality hospital in RR Nagar, Bangalore offering affordable, world-class healthcare.',
      mainEntity: { '@id': BASE + '/#organization' },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: BASE + '/' },
        { '@type': 'ListItem', position: 2, name: 'About Us', item: BASE + '/about-us' },
      ],
    },
  ],
};

export const CONTACT_SCHEMA = {
  '@context': 'https://schema.org',
  '@graph': [
    HOSPITAL,
    {
      '@type': 'ContactPage',
      url: BASE + '/contact-us-bangalore',
      name: 'Contact Rashtrotthana Hospital',
      description:
        'Contact Rashtrotthana Hospital, RR Nagar, Bangalore for appointments, emergencies and enquiries. Call 080 6923 9999 or visit us in Rajarajeshwari Nagar.',
      mainEntity: { '@id': BASE + '/#organization' },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: BASE + '/' },
        { '@type': 'ListItem', position: 2, name: 'Contact Us', item: BASE + '/contact-us-bangalore' },
      ],
    },
  ],
};

export const HEALTH_CHECKUP_SCHEMA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'MedicalWebPage',
      url: BASE + '/health-check-up-packages-bangalore',
      name: 'Health Check-up Packages in Bangalore',
      description:
        'Preventive health check-up packages at Rashtrotthana Hospital, Bangalore - full body, cardiac, diabetic, master and women’s health check-ups with expert consultation.',
      about: { '@type': 'MedicalTest', name: 'Preventive Health Check-up' },
      provider: HOSPITAL,
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: BASE + '/' },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Health Check-up Packages',
          item: BASE + '/health-check-up-packages-bangalore',
        },
      ],
    },
  ],
};

export const TERMS_SCHEMA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      url: BASE + '/terms-and-conditions',
      name: 'Terms & Conditions | Rashtrotthana Hospital',
      description:
        'Terms and conditions for using the Rashtrotthana Hospital, Bangalore website and its online services.',
      isPartOf: { '@id': BASE + '/#website' },
      publisher: { '@id': BASE + '/#organization' },
    },
    HOSPITAL,
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: BASE + '/' },
        { '@type': 'ListItem', position: 2, name: 'Terms & Conditions', item: BASE + '/terms-and-conditions' },
      ],
    },
  ],
};

export const BLOG_LISTING_SCHEMA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Blog',
      url: BASE + '/blog',
      name: 'Rashtrotthana Hospital Health Blog',
      description:
        'Health articles, medical insights and wellness tips from the doctors and specialists at Rashtrotthana Hospital, Bangalore.',
      publisher: { '@id': BASE + '/#organization' },
    },
    HOSPITAL,
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: BASE + '/' },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: BASE + '/blog' },
      ],
    },
  ],
};

export const CAREER_SCHEMA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      url: BASE + '/career',
      name: 'Careers at Rashtrotthana Hospital',
      description:
        'Explore career and job opportunities at Rashtrotthana Hospital, Bangalore - nursing, medical, paramedical and support roles.',
      isPartOf: { '@id': BASE + '/#website' },
      publisher: { '@id': BASE + '/#organization' },
    },
    HOSPITAL,
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: BASE + '/' },
        { '@type': 'ListItem', position: 2, name: 'Careers', item: BASE + '/career' },
      ],
    },
  ],
};
