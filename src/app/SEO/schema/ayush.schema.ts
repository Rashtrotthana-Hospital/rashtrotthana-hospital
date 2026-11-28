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

function build(opts: {
  name: string;
  path: string;
  specialty: string;
  description: string;
  services: string[];
  breadcrumbName: string;
  faqs: { q: string; a: string }[];
}) {
  const url = BASE + opts.path;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'MedicalService',
        name: opts.name,
        url,
        medicalSpecialty: opts.specialty,
        description: opts.description,
        provider: HOSPITAL,
        areaServed: { '@type': 'City', name: 'Bangalore' },
        availableService: opts.services,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: BASE + '/' },
          { '@type': 'ListItem', position: 2, name: 'Specialities', item: BASE + '/specialities' },
          { '@type': 'ListItem', position: 3, name: opts.breadcrumbName, item: url },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: opts.faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  };
}

export const YOGA_SCHEMA = build({
  name: 'Yoga Therapy',
  path: '/specialities/yoga-therapy-bangalore',
  specialty: 'Physiotherapy',
  description:
    'Rashtrotthana Hospital offers medical yoga therapy as part of integrative care, helping with lifestyle diseases, stress, back pain, respiratory and musculoskeletal conditions under medical supervision.',
  services: [
    'Therapeutic yoga sessions',
    'Yoga for diabetes and hypertension',
    'Yoga for back and joint pain',
    'Stress and lifestyle management',
    'Breathing and pranayama therapy',
  ],
  breadcrumbName: 'Yoga Therapy in Bangalore',
  faqs: [
    {
      q: 'What is medical yoga therapy?',
      a: 'Medical yoga therapy uses guided yoga practices under professional supervision to help manage conditions such as diabetes, hypertension, back pain, stress and respiratory problems.',
    },
    {
      q: 'Where can I get yoga therapy in Bangalore?',
      a: 'Rashtrotthana Hospital in RR Nagar, Bangalore offers supervised yoga therapy as part of its integrative medicine services.',
    },
  ],
});

export const AYURVEDA_SCHEMA = build({
  name: 'Ayurvedic Treatment',
  path: '/specialities/ayurvedic-treatment-bangalore',
  specialty: 'Ayurvedic Medicine',
  description:
    'Rashtrotthana Hospital provides authentic Ayurvedic treatment and Panchakarma therapies for chronic conditions, pain management, detoxification and overall wellness, integrated with modern medical care.',
  services: [
    'Panchakarma therapy',
    'Ayurvedic pain management',
    'Detoxification therapies',
    'Ayurvedic treatment for lifestyle diseases',
    'Postnatal Ayurvedic care',
  ],
  breadcrumbName: 'Ayurvedic Treatment in Bangalore',
  faqs: [
    {
      q: 'What conditions can Ayurveda help treat?',
      a: 'Ayurveda can support management of chronic pain, arthritis, digestive disorders, skin conditions, stress and lifestyle diseases through personalised therapies and Panchakarma.',
    },
    {
      q: 'Which is the best hospital for Ayurvedic treatment in Bangalore?',
      a: 'Rashtrotthana Hospital in RR Nagar, Bangalore offers authentic Ayurvedic treatment and Panchakarma integrated with modern medical care.',
    },
  ],
});

export const HOMEOPATHY_SCHEMA = build({
  name: 'Homeopathy Treatment',
  path: '/specialities/homeopathy-treatment-bangalore',
  specialty: 'Homeopathic',
  description:
    'Rashtrotthana Hospital offers homeopathic treatment for chronic and acute conditions including allergies, skin disorders, respiratory problems, PCOS and lifestyle diseases, as part of integrative care.',
  services: [
    'Homeopathy for allergies',
    'Homeopathy for skin disorders',
    'Homeopathy for respiratory conditions',
    'Homeopathy for PCOS and hormonal health',
    'Homeopathy for chronic diseases',
  ],
  breadcrumbName: 'Homeopathy Treatment in Bangalore',
  faqs: [
    {
      q: 'What conditions can homeopathy help with?',
      a: 'Homeopathy is used to support management of allergies, skin disorders, respiratory conditions, PCOS, migraines and other chronic and acute illnesses.',
    },
    {
      q: 'Where can I get homeopathy treatment in Bangalore?',
      a: 'Rashtrotthana Hospital in RR Nagar, Bangalore provides homeopathic treatment as part of its integrative medicine department.',
    },
  ],
});

export const LIFESTYLE_MEDICINE_SCHEMA = build({
  name: 'Lifestyle & Naturopathy Medicine',
  path: '/specialities/lifestyle-medicine-bangalore',
  specialty: 'PreventiveMedicine',
  description:
    'Rashtrotthana Hospital offers lifestyle medicine and naturopathy focused on preventing and reversing lifestyle diseases through diet, nutrition, physical activity, stress management and natural therapies.',
  services: [
    'Lifestyle disease reversal programs',
    'Nutrition and diet counselling',
    'Naturopathy therapies',
    'Stress and sleep management',
    'Preventive health programs',
  ],
  breadcrumbName: 'Lifestyle Medicine in Bangalore',
  faqs: [
    {
      q: 'What is lifestyle medicine?',
      a: 'Lifestyle medicine focuses on preventing, managing and reversing chronic conditions such as diabetes, obesity and hypertension through diet, exercise, sleep and stress management.',
    },
    {
      q: 'Where can I get lifestyle medicine and naturopathy in Bangalore?',
      a: 'Rashtrotthana Hospital in RR Nagar, Bangalore offers lifestyle medicine and naturopathy as part of its integrative care services.',
    },
  ],
});
