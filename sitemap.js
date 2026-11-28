const fs = require('fs');
const path = require('path');
const { SitemapStream, streamToPromise } = require('sitemap');

const hostname = 'https://www.rashtrotthanahospital.com';

const doctorData = require('./doctors.json') 
const blogSlugs = require('./blogSlug.json')

function nameToSlug(name) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .replace(/\s+/g, '-')
    .trim();
}

const staticRoutes = [
  // -----------------------------
  // CORE PAGES
  // -----------------------------
  '/',
  '/about-us',
  '/career',
  '/contact-us-bangalore',
  '/best-doctors-bangalore',
  '/donate-to-hospital-bangalore',
  '/health-check-up-packages-bangalore',
  '/health-check-up-instructions',
  '/terms-and-conditions',
  '/privacy-policy',
  '/blog',
  '/tenders',
  '/research-center',
  '/swasthya-bharati',
  '/advisory-board-members',
  '/ethical-committee',
  '/samraksha',
  '/annual-report',
  '/tie-up-page',

  // -----------------------------
  // SPECIALITIES  (/specialities/*)
  // -----------------------------
  '/specialities/best-modern-medicine-hospital-in-bangalore',
  '/specialities/internal-medicine-hospital-in-bangalore',
  '/specialities/best-general-surgery-hospital-in-bangalore',
  '/specialities/best-paediatric-hospital-in-bangalore',
  '/specialities/best-nephrology-hospital-in-bangalore',
  '/specialities/best-urology-hospital-in-bangalore',
  '/specialities/best-orthopaedics-hospital-in-bangalore',
  '/specialities/best-gastroenterology-hospital-in-bangalore',
  '/specialities/best-cardiology-hospital-in-bangalore',
  '/specialities/best-pulmonology-hospital-in-bangalore',
  '/specialities/best-eye-hospital-in-bangalore',
  '/specialities/best-dental-hospital-in-bangalore',
  '/specialities/best-ent-hospital-in-bangalore',
  '/specialities/best-neurology-hospital-in-bangalore',
  '/specialities/best-pshychiatry-hospital-in-bangalore',
  '/specialities/best-oncology-hospital-in-bangalore',
  '/specialities/best-emergency-medicine-hospital-in-bangalore',
  '/specialities/best-anesthesiology-hospital-in-india',
  '/specialities/best-obstetrics-and-gynecologist-hospital-in-bangalore',
  '/specialities/best-endocrinology-hospital-in-bangalore',
  '/specialities/rheumatology-hospital-bangalore',
  '/specialities/best-vascular-surgery-hospital-in-bangalore',

  // AYUSH / integrative medicine (canonical under /specialities/)
  '/specialities/yoga-therapy-bangalore',
  '/specialities/ayurvedic-treatment-bangalore',
  '/specialities/homeopathy-treatment-bangalore',
  '/specialities/lifestyle-medicine-bangalore',

  // -----------------------------
  // FACILITIES  (/facility/*)
  // -----------------------------
  '/facility/best-ambulance-service-rashtrotthana-hospital-bangalore',
  '/facility/dietary-services-bangalore',
  '/facility/best-emergency-trauma-multispeciality-hospital-bangalore',
  '/facility/best-intensive-care-unit-multispeciality-hospital-bangalore',
  '/facility/laboratory-services-bangalore',
  '/facility/operation-theatre-bangalore',
  '/facility/physiotherapy-services-bangalore',
  '/facility/inpatient-facility-bangalore',
  '/facility/top-diagnostics-multi-speciality-hospital-bangalore',
  '/facility/endoscopy-services-bangalore',
  '/facility/nutrition-dietetics-services-bangalore',
  '/facility/24-hours-pharmacy-store-bangalore',
  '/facility/health-insurance-plans-bangalore',
  '/facility/best-kidney-dialysis-multispeciality-hospital-bangalore',

  // -----------------------------
  // SURGERIES
  // -----------------------------
  '/total-knee-replacement-bangalore',
  '/acl-reconstruction-surgery-bangalore',
  '/hernia-hospital-bangalore',
  '/piles-hospital-bangalore',
  '/maternity-care',
  '/tonsillectomy-surgery-in-bangalore',
  '/adenoidectomy-surgery-in-bangalore',
  '/gallstone-removal-surgery-bangalore',
  '/kidney-stone-surgery-bangalore',
  '/hysterectomy-surgery-bangalore',

  // -----------------------------
  // INTEGRATED CLINICS & TREATMENTS
  // -----------------------------
  '/diabetic-foot-clinic-in-bangalore',
  '/allergy-clinic-in-bangalore',
  '/heart-problems-in-winter',
  '/ayurvedic-thyroid-treatment',
  '/mathrubhava-treatment',

  // -----------------------------
  // HEALTH PACKAGES
  // -----------------------------
  '/health-package/annual-master-diabetes-care'
];

const doctorRoutes = doctorData.map(doc => `/doctor/${nameToSlug(doc.name)}`);
const blogRoutes = blogSlugs.map(blog => `/blog/${blog}`)

// De-duplicate while preserving order (guards against repeated slugs in the data files).
const allRoutes = [...new Set([...staticRoutes, ...doctorRoutes, ...blogRoutes])];

(async () => {
  const sitemap = new SitemapStream({ hostname });
  const sitemapPath = path.resolve(__dirname, 'src', 'sitemap.xml');
  const writeStream = fs.createWriteStream(sitemapPath);

  sitemap.pipe(writeStream);

  allRoutes.forEach(route => {
    sitemap.write({ url: route, changefreq: 'monthly', priority: 0.8 });
  });

  sitemap.end();

  await streamToPromise(sitemap);
  console.log(`✅ Sitemap successfully generated at ${sitemapPath}`);
})();