const BASE = 'https://www.rashtrotthanahospital.com';

export const WINTER_CARDIOLOGY_SCHEMA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'MedicalWebPage',
      url: BASE + '/heart-problems-in-winter',
      name: 'Heart Problems in Winter | Rashtrotthana Hospital, Bangalore',
      description:
        'Cold weather increases the risk of heart attacks and blood pressure problems. Learn how to protect your heart in winter and get expert cardiac care at Rashtrotthana Hospital, Bangalore.',
      medicalAudience: { '@type': 'MedicalAudience', audienceType: 'Patient' },
      about: {
        '@type': 'MedicalCondition',
        name: 'Winter-related cardiovascular risk',
        associatedAnatomy: { '@type': 'AnatomicalStructure', name: 'Heart' },
      },
      provider: {
        '@type': 'Hospital',
        name: 'Rashtrotthana Hospital',
        url: BASE,
        telephone: '080 6923 9999',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'RR Nagar',
          addressRegion: 'Karnataka',
          addressCountry: 'India',
        },
      },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: BASE + '/' },
        { '@type': 'ListItem', position: 2, name: 'Heart Problems in Winter', item: BASE + '/heart-problems-in-winter' },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Why do heart attacks increase in winter?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Cold weather causes blood vessels to constrict, raising blood pressure and making the heart work harder, which increases the risk of heart attacks, especially in people with existing heart disease.',
          },
        },
        {
          '@type': 'Question',
          name: 'How can I protect my heart during winter?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Stay warm, remain physically active indoors, eat a heart-healthy diet, take medications as prescribed, avoid sudden exertion in the cold and get regular cardiac check-ups.',
          },
        },
        {
          '@type': 'Question',
          name: 'Where can I get cardiac care in Bangalore?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Rashtrotthana Hospital in RR Nagar, Bangalore provides comprehensive cardiac care with experienced cardiologists and 24/7 emergency support.',
          },
        },
      ],
    },
  ],
};
