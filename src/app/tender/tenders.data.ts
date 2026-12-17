export interface TenderDocument {
  /** used in the viewer URL: /tenders/view/<slug> */
  slug: string;
  title: string;
  /** file name inside src/assets/tenders */
  file: string;
}

/** Tender documents listed on the tender page and opened by the viewer. */
export const TENDER_DOCUMENTS: TenderDocument[] = [
  {
    slug: 'anesthesia-workstation-with-agm',
    title: 'Anesthesia Work Station with AGM',
    file: 'anesthesia-workstation-with-agm.pdf'
  },
  {
    slug: 'transport-ventilator',
    title: 'Transport Ventilator',
    file: 'transport-ventilator.pdf'
  },
  {
    slug: 'thulium-laser-machine',
    title: 'Thulium Laser Machine',
    file: 'thulium-laser-machine.pdf'
  },
  {
    slug: 'neuro-drill',
    title: 'Neuro Drill',
    file: 'neuro-drill.pdf'
  },
  {
    slug: 'ortho-power-drill',
    title: 'Ortho Power Drill',
    file: 'ortho-power-drill.pdf'
  },
  {
    slug: 'microscope-ent-neuro',
    title: 'Microscope (ENT & Neuro)',
    file: 'microscope-ent-neuro.pdf'
  },
  {
    slug: 'microdebrider',
    title: 'Microdebrider',
    file: 'microdebrider.pdf'
  },
  {
    slug: 'lap-tower-with-instruments',
    title: 'Lap Tower with Instruments',
    file: 'lap-tower-with-instruments.pdf'
  },
  {
    slug: 'general-surgical-set',
    title: 'General Surgical Set',
    file: 'general-surgical-set.pdf'
  },
  {
    slug: 'clinic-on-wheels',
    title: 'Clinic on Wheels',
    file: 'clinic-on-wheels.pdf'
  },
  {
    slug: 'cautery-machine',
    title: 'Cautery Machine',
    file: 'cautery-machine.pdf'
  },
  {
    slug: 'c-arm-machine',
    title: 'C-Arm Machine',
    file: 'c-arm-machine.pdf'
  },
  ...([
    ['anaesthesia-workstation', 'Anaesthesia Workstation'],
    ['emg-machine', 'EMG Machine'],
    ['audiometry-advanced-audiology-system', 'Audiometry (Advanced Audiology, OAE, ABR, VEMP & Sound Booth System)'],
    ['eeg-machine', 'EEG Machine'],
    ['automatic-autoclave', 'Automatic Autoclave'],
    ['fully-automated-biochemistry-analyzer', 'Fully Automated Biochemistry Analyzer'],
    ['ultrasound-machine-adult-pediatric-tee', 'Ultrasound Machine with Adult, Pediatric and TEE'],
    ['cardiovascular-surgery-instrument-set', 'Cardiovascular Surgery Instrument Set'],
    ['heart-lung-machine', 'Heart-Lung Machine'],
    ['intra-aortic-balloon-pump-iabp-system', 'Intra-Aortic Balloon Pump (IABP) System'],
    ['cardiac-ot-surgical-light-and-operating-table', 'Cardiac OT Surgical Light and Electric Operating Table'],
    ['cath-lab', 'Cath Lab'],
    ['mri-compatible-syringe-and-infusion-pump', 'MRI-Compatible Syringe Pump & Volumetric Infusion Pump'],
    ['mri-compatible-icu-ventilator', 'MRI-Compatible ICU Ventilator'],
    ['mri-compatible-multiparameter-patient-monitor', 'MRI-Compatible Multiparameter Patient Monitor'],
    ['mri-compatible-anesthesia-workstation', 'MRI-Compatible Anesthesia Workstation'],
    ['hospital-beds', 'Hospital Beds'],
    ['microbiology-histopathology-laboratory-equipment', 'Microbiology & Histopathology Laboratory Equipment'],
    ['neurosurgery-surgical-instrument-set', 'Neurosurgery Surgical Instrument Set'],
    ['neuro-ot-table-and-ot-light-system', 'Neuro OT Table & OT Light System'],
    ['mri-system-1-5-tesla-helium-free', 'MRI System 1.5 Tesla Superconducting Helium-Free'],
    ['endoscopic-co2-insufflator', 'Endoscopic CO₂ Insufflator'],
    ['harmonic-system-open-laparoscopic', 'Harmonic System with Open & Laparoscopic Accessories'],
    ['esr-analyzer', 'ESR Analyzer'],
    ['ecg-machine', 'Electrocardiograph (ECG) Machine'],
    ['rehabilitation-treadmill-with-igait', 'Rehabilitation Treadmill with iGAIT'],
    ['biphasic-defibrillator', 'Biphasic Defibrillator'],
    ['hemodialysis-machine-with-hdf', 'Hemodialysis Machine with HDF'],
    ['universal-icu-ventilator', 'Universal ICU Ventilator'],
    ['ecmo-system', 'ECMO System'],
    ['multiparameter-monitors', 'Multiparameter Monitors']
  ] as const).map(([slug, title]) => ({ slug, title, file: `${slug}.pdf` }))
];
