import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { AboutUsComponent } from './about-us/about-us.component';
import { SpecalitiesComponent } from './specalities/specalities.component';
import { FacilitiesComponent } from './facilities/facilities.component';
import { HealthCheckupComponent } from './health-checkup/health-checkup.component';
import { ContactFormComponent } from './contact-form/contact-form.component';
import { DoctorLayoutComponent } from './doctor-layout/doctor-layout.component';
import { DonationComponent } from './donation/donation.component';
import { AbulanceComponent } from './abulance/abulance.component';
import { DieteryComponent } from './dietery/dietery.component';
import { EmergencyFacilityComponent } from './emergency-facility/emergency-facility.component';
import { IcuComponent } from './icu/icu.component';
import { LaboratoryComponent } from './laboratory/laboratory.component';
import { OperationTheatreComponent } from './operation-theatre/operation-theatre.component';
import { PhysiotherapyComponent } from './physiotherapy/physiotherapy.component';
import { InPatientComponent } from './in-patient/in-patient.component';
import { RadiologyComponent } from './radiology/radiology.component';
import { EndoscopyComponent } from './endoscopy/endoscopy.component';
import { NutritionComponent } from './nutrition/nutrition.component';
import { PharmacyComponent } from './pharmacy/pharmacy.component';
import { ModernMedicineComponent } from './modern-medicine/modern-medicine.component';
import { GeneralMedicineComponent } from './general-medicine/general-medicine.component';
import { GeneralSurgeryComponent } from './general-surgery/general-surgery.component';
import { PaediatricsComponent } from './paediatrics/paediatrics.component';
import { NephrologyComponent } from './nephrology/nephrology.component';
import { UrologyComponent } from './urology/urology.component';
import { OrthopedicsComponent } from './orthopedics/orthopedics.component';
import { GastrosciencesComponent } from './gastrosciences/gastrosciences.component';
import { CardiacComponent } from './cardiac/cardiac.component';
import { PulmonologyComponent } from './pulmonology/pulmonology.component';
import { OphthalmologyComponent } from './ophthalmology/ophthalmology.component';
import { DentalComponent } from './dental/dental.component';
import { ENTComponent } from './ent/ent.component';
import { NeurosciencesComponent } from './neurosciences/neurosciences.component';
import { PsychiatryComponent } from './psychiatry/psychiatry.component';
import { OncologyComponent } from './oncology/oncology.component';
import { EmergencyMedicineComponent } from './emergency-medicine/emergency-medicine.component';
import { DialysisComponent } from './dialysis/dialysis.component';
import { AnesthesiologyComponent } from './anesthesiology/anesthesiology.component';
import { ObstetricsGynaecologyComponent } from './obstetrics-gynaecology/obstetrics-gynaecology.component';
import { EndocrinologyComponent } from './endocrinology/endocrinology.component';
import { InsuranceComponent } from './insurance/insurance.component';
import { KneeReplacementComponent } from './knee-replacement/knee-replacement.component';
import { YogaComponent } from './yoga/yoga.component';
import { AyurvedaComponent } from './ayurveda/ayurveda.component';
import { HomeopathyComponent } from './homeopathy/homeopathy.component';
import { NaturopathyComponent } from './naturopathy/naturopathy.component';
import { HerniaComponent } from './hernia/hernia.component';
import { ProctologyComponent } from './proctology/proctology.component';
import { BlogComponent } from './blog/blog.component';
import { BlogPostComponent } from './blog-post/blog-post.component';
import { AdvisoryBoardMembersComponent } from './advisory-board-members/advisory-board-members.component';
import { ResearchComponent } from './research/research.component';
import { EthicCommitteeComponent } from './ethic-committee/ethic-committee.component';
import { MaternityComponent } from './maternity/maternity.component';
import { AyurvedaThyroidComponent } from './ayurveda-thyroid/ayurveda-thyroid.component'
import { RheumatologyComponent } from './rheumatology/rheumatology.component';
import { CareerComponent } from './career/career.component';
import { MuthrubhavaComponent } from './muthrubhava/muthrubhava.component';
import { TermsAndConditionsComponent } from './terms-and-conditions/terms-and-conditions.component';
import { SamrakshaComponent } from './samraksha/samraksha.component';
import { ThankYouComponent } from './thank-you/thank-you.component';
import { VascularSurgeriesComponent } from './vascular-surgeries/vascular-surgeries.component';
import { AllergieClinic } from './rashtrotthana-clinic/allergie-clinic/allergie-clinic';
import { DiabeticFoot } from './rashtrotthana-clinic/diabetic-foot/diabetic-foot';
import { PopupForm } from './rashtrotthana-clinic/popup-form/popup-form';
import { HealthCheckComponent } from './health-package/health-check/health-check.component';
import { DoctorCardComponent } from './doctor-card/doctor-card.component';
import { WinterCardiologyComponent } from './winter-cardiology/winter-cardiology.component';
import { AnnualReportComponent } from './annual-report/annual-report.component';
import { TonsillectomyComponent } from './tonsillectomy/tonsillectomy.component';
import { AdenoidectomyComponent } from './adenoidectomy/adenoidectomy.component';
import { GallstoneRemovalSurgeryComponent } from './gallstone-removal-surgery/gallstone-removal-surgery.component';
import { KidneyStoneComponent } from './kidney-stone/kidney-stone.component';
import { HysterectomySurgeryComponent } from './hysterectomy-surgery/hysterectomy-surgery.component';
import { AclReconstructionComponent } from './acl-reconstruction/acl-reconstruction.component';
import { SurgeryTreatmentCardComponent } from './surgery-treatment-card/surgery-treatment-card.component';
import { TieUpPageComponent } from './tie-up-page/tie-up-page.component';
import { ApplicationFormComponent } from './application-form/application-form.component';
import { CallBackFormComponent } from './call-back-form/call-back-form.component';
import { PrivacyPolicyComponent } from './privacy-policy/privacy-policy.component';
import { HealthCheckupInstructionsComponent } from './health-checkup-instructions/health-checkup-instructions.component';
import { TenderComponent } from './tender/tender.component';
import { TenderViewerComponent } from './tender-viewer/tender-viewer.component';
import { NewDoctorPageComponent } from './new-doctor-page/new-doctor-page.component';
import { NotFoundComponent } from './not-found/not-found.component';
import { NewResearchPageComponent } from './new-research-page/new-research-page.component';
import { SwasthyaBharatiPageComponent } from './swasthya-bharati-page/swasthya-bharati-page.component';

// exported so the SSR server (server.ts) can tell known pages from 404s
export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'about-us', component: AboutUsComponent },
  { path: "career", component: CareerComponent },
  { path: "doctor-card", component: DoctorCardComponent },


  {
    path: 'specialities', component: SpecalitiesComponent,
    children: [
      { path: 'best-modern-medicine-hospital-in-bangalore', component: ModernMedicineComponent },

      { path: 'internal-medicine-hospital-in-bangalore', component: GeneralMedicineComponent },
      { path: 'best-general-surgery-hospital-in-bangalore', component: GeneralSurgeryComponent },
      { path: 'best-paediatric-hospital-in-bangalore', component: PaediatricsComponent },
      { path: 'best-nephrology-hospital-in-bangalore', component: NephrologyComponent },
      { path: 'best-urology-hospital-in-bangalore', component: UrologyComponent },
      { path: 'best-orthopaedics-hospital-in-bangalore', component: OrthopedicsComponent },
      { path: 'best-gastroenterology-hospital-in-bangalore', component: GastrosciencesComponent },
      { path: 'best-cardiology-hospital-in-bangalore', component: CardiacComponent },
      { path: 'best-pulmonology-hospital-in-bangalore', component: PulmonologyComponent },
      { path: 'best-eye-hospital-in-bangalore', component: OphthalmologyComponent },
      { path: 'best-dental-hospital-in-bangalore', component: DentalComponent },
      { path: 'best-ent-hospital-in-bangalore', component: ENTComponent },
      { path: 'best-neurology-hospital-in-bangalore', component: NeurosciencesComponent },
      { path: 'best-pshychiatry-hospital-in-bangalore', component: PsychiatryComponent },
      { path: 'best-oncology-hospital-in-bangalore', component: OncologyComponent },
      { path: 'best-emergency-medicine-hospital-in-bangalore', component: EmergencyMedicineComponent },
      // {path:'emergency-medicine',component:EmergencyMedicineComponent},
      { path: 'best-anesthesiology-hospital-in-india', component: AnesthesiologyComponent },
      { path: 'best-obstetrics-and-gynecologist-hospital-in-bangalore', component: ObstetricsGynaecologyComponent },
      { path: 'best-endocrinology-hospital-in-bangalore', component: EndocrinologyComponent },
      { path: 'rheumatology-hospital-bangalore', component: RheumatologyComponent },
      { path: 'best-vascular-surgery-hospital-in-bangalore', component: VascularSurgeriesComponent },


      { path: 'yoga-therapy-bangalore', component: YogaComponent },
      { path: 'ayurvedic-treatment-bangalore', component: AyurvedaComponent },
      { path: 'homeopathy-treatment-bangalore', component: HomeopathyComponent },
      { path: 'lifestyle-medicine-bangalore', component: NaturopathyComponent },
      { path: 'swasthya-bharati', component: SwasthyaBharatiPageComponent },
      { path: 'research-center', component: ResearchComponent },
      { path: "popup", component: PopupForm },
    ]
  },

  { path: 'yoga-therapy-bangalore', component: YogaComponent },
  { path: 'ayurvedic-treatment-bangalore', component: AyurvedaComponent },
  { path: 'homeopathy-treatment-bangalore', component: HomeopathyComponent },
  { path: 'lifestyle-medicine-bangalore', component: NaturopathyComponent },
  { path: 'advisory-board-members', component: AdvisoryBoardMembersComponent },
  { path: 'ethical-committee', component: EthicCommitteeComponent },
  { path: 'health-package/:slug', component: HealthCheckComponent },
  // { path: 'research-center', component: ResearchComponent },
  { path: 'research-center', component: NewResearchPageComponent },
  { path: 'swasthya-bharati', component: SwasthyaBharatiPageComponent },
  // {
  //   path: 'swasthya-bharati',
  //   loadComponent: () =>
  //     import('./swasthya-bharati-page/swasthya-bharati-page.component').then(
  //       (m) => m.SwasthyaBharatiPageComponent
  //     ),
  // },





  {
    path: 'facility', component: FacilitiesComponent,
    children: [
      { path: 'best-ambulance-service-rashtrotthana-hospital-bangalore', component: AbulanceComponent },
      { path: 'dietary-services-bangalore', component: DieteryComponent },
      { path: 'best-emergency-trauma-multispeciality-hospital-bangalore', component: EmergencyFacilityComponent },
      { path: 'best-intensive-care-unit-multispeciality-hospital-bangalore', component: IcuComponent },
      { path: 'laboratory-services-bangalore', component: LaboratoryComponent },
      { path: 'operation-theatre-bangalore', component: OperationTheatreComponent },
      { path: 'physiotherapy-services-bangalore', component: PhysiotherapyComponent },
      { path: 'inpatient-facility-bangalore', component: InPatientComponent },
      { path: 'top-diagnostics-multi-speciality-hospital-bangalore', component: RadiologyComponent },
      { path: 'endoscopy-services-bangalore', component: EndoscopyComponent },
      { path: 'nutrition-dietetics-services-bangalore', component: NutritionComponent },
      { path: '24-hours-pharmacy-store-bangalore', component: PharmacyComponent },
      { path: 'health-insurance-plans-bangalore', component: InsuranceComponent },
      { path: 'best-kidney-dialysis-multispeciality-hospital-bangalore', component: DialysisComponent },
    ]
  },
  { path: 'laboratory-services-bangalore', component: LaboratoryComponent },
  { path: 'best-kidney-dialysis-multispeciality-hospital-bangalore', component: DialysisComponent },
  { path: '24-hours-pharmacy-store-bangalore', component: PharmacyComponent },
  { path: 'top-diagnostics-multi-speciality-hospital-bangalore', component: RadiologyComponent },
  { path: 'best-emergency-trauma-multispeciality-hospital-bangalore', component: EmergencyFacilityComponent },

  { path: 'health-check-up-packages-bangalore', component: HealthCheckupComponent },
  { path: 'contact-us-bangalore', component: ContactFormComponent },
  { path: 'best-doctors-bangalore', component: DoctorLayoutComponent },
  { path: 'donate-to-hospital-bangalore', component: DonationComponent },

  { path: 'total-knee-replacement-bangalore', component: KneeReplacementComponent },
  { path: 'hernia-hospital-bangalore', component: HerniaComponent },
  { path: 'piles-hospital-bangalore', component: ProctologyComponent },
  { path: 'maternity-care', component: MaternityComponent },
  { path: 'tonsillectomy-surgery-in-bangalore', component: TonsillectomyComponent },
  { path: 'adenoidectomy-surgery-in-bangalore', component: AdenoidectomyComponent },
  { path: 'gallstone-removal-surgery-bangalore', component: GallstoneRemovalSurgeryComponent },
  { path: 'kidney-stone-surgery-bangalore', component: KidneyStoneComponent },
  { path: 'hysterectomy-surgery-bangalore', component: HysterectomySurgeryComponent },
  { path: 'surgery-card', component: SurgeryTreatmentCardComponent },
  { path: 'acl-reconstruction-surgery-bangalore', component: AclReconstructionComponent },
  { path: 'tie-up-page', component: TieUpPageComponent },
  { path: 'application-form', component: ApplicationFormComponent },
  { path: 'callback-form', component: CallBackFormComponent },
  // { path: 'new-doc-page', component: NewDoctorPageComponent },




  { path: 'ayurvedic-thyroid-treatment', component: AyurvedaThyroidComponent },
  { path: 'mathrubhava-treatment', component: MuthrubhavaComponent },
  { path: 'thank-you', component: ThankYouComponent },
  { path: 'annual-report', component: AnnualReportComponent },
  {
    path: 'doctor/:slug',
    // component: NewDocPageComponent
    component: NewDoctorPageComponent
  },
  { path: 'samraksha', component: SamrakshaComponent },
  { path: 'terms-and-conditions', component: TermsAndConditionsComponent },
  {
    path: 'insurance',
    component: InsuranceComponent
  },

  // integrated clinics      
  { path: "diabetic-foot-clinic-in-bangalore", component: DiabeticFoot },
  { path: "allergy-clinic-in-bangalore", component: AllergieClinic },
  { path: 'heart-problems-in-winter', component: WinterCardiologyComponent },


  { path: 'blog', component: BlogComponent },
  { path: 'blog/:slug', component: BlogPostComponent },


  { path: 'privacy-policy', component: PrivacyPolicyComponent },
  { path: 'health-check-up-instructions', component: HealthCheckupInstructionsComponent },
  { path: 'tenders', component: TenderComponent },
  { path: 'tenders/view/:slug', component: TenderViewerComponent },

  { path: '**', component: NotFoundComponent },

];




@NgModule({
  imports: [RouterModule.forRoot(routes, { anchorScrolling: 'enabled', scrollPositionRestoration: 'enabled', useHash: false })],
  exports: [RouterModule]
})
export class AppRoutingModule { }
