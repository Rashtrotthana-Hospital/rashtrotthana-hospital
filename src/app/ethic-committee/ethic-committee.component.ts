import { Component } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';

@Component({
  selector: 'app-ethic-committee',
  templateUrl: './ethic-committee.component.html',
  styleUrl: './ethic-committee.component.css'
})
export class EthicCommitteeComponent {

  constructor(private title: Title, private meta: Meta) {
    this.title.setTitle('Ethics Committee | Rashtrotthana Hospital, Bangalore');
    const description =
      'Institutional Ethics Committee of Jayadev Memorial Rashtrotthana Hospital & Research Centre, Bangalore - members, their roles and research oversight.';
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ property: 'og:title', content: 'Ethics Committee | Rashtrotthana Hospital, Bangalore' });
    this.meta.updateTag({ property: 'og:description', content: description });
  }

  members = [
      {
        image : "../../assets/member_1.png",
        name : "Dr. B. R RAMAKRISHNA",
        qualification : "BAMS, MD, PhD",
        designation : "Pro-Chancellor",
        address : "Swami Vivekananda Yoga Anusandhana Samsthana Bengaluru, Karnataka 560105",
        role : "Former Vice President",
        roleDesv : "Central Council for Indian Medicine, Government of India",
        description : "Designation/ role of member in Ethics Committee : Chairperson",
        role_2 : "Chair Person" 
      },
      {
        image : "../../assets/member_2.webp",
        name : "Dr. Swarnarekha Bhat",
        qualification : "MBBS, MD (PAEDIATRICS)",
        designation : "Chair Person",
        address : "Clinical Audit Committee, Jayadev Memorial Rashtrotthana Hospital and Research Centre, 5th Stage, Rajarajeshwari Nagar, Bengaluru 560098",
        role : "",
        roleDesv : "",
        description : "Designation/ role of member in Ethics Committee : Member Secretary ",
        role_2 : "Member Secretary" 
      },
      {
        image : "../../assets/member_13.webp",
        name : "Dr. Vinodkumar T. G Nair",
        qualification : "BAMS",
        designation : "Senior Scientist",
        designation_2 : "",
        address : "Jawaharlal Nehru Tropical Botanic Garden & Research Institute, Karimancode, Palode, Kerala-695562.",
        role : "",
        roleDesv : "Former Member, Board of Governors, Central Council for Indian Medicine, Government of India",
        description : "Designation/ role of member in Ethics Committee : Member",
        role_2 : "Member"
      },
      {
        image : "../../assets/member_3.webp",
        name : "Dr. T. N Sathyaprabha",
        qualification : "MBBS, MD, PhD",
        designation : "Professor",
        address : "Dept of Neurophysiology, National Institute of Mental Health and Neurosciences (NIMHANS)",
        role : "",
        roleDesv : "",
        description : "Designation/ role of member in Ethics Committee : Basic Medical Scientist",
        role_2 : "Basic Medical Scientist"
      },
      {
        image : "../../assets/member_4.webp",
        name : "Dr. Bhagya V Rao",
        qualification : "B Pharm, M Pharm, PhD",
        designation : "Associate Professor",
        address : "KLE College of Pharmacy, KLE University, Bengaluru 560021",
        role : "",
        roleDesv : "",
        description : "Designation/ role of member in Ethics Committee : Basic Medical Scientist",
        role_2 : "Basic Medical Scientist "
      },
      {
        image : "../../assets/member_5.webp",
        name : "Dr. Neetina Kumar Patil",
        qualification : "BAMS, PhD",
        designation : "Associate Professor",
        address : "(Yoga Therapy & Ayurveda Consultant)",
        role : "",
        roleDesv : "Centre for Integrative Medicine & Research (CIMR) Manipal Academy Of Higher Education",
        description : "Designation/ role of member in Ethics Committee : Clinician",
        role_2 : "Clinician"
      },
      {
        image : "../../assets/member_6.webp",
        name : "Dr. Shreelakshmi G",
        qualification : "MBBS, MD",
        designation : "Consultant",
        address : "Obstetrics and Gynaecology",
        role : "",
        roleDesv : "Jayadev Memorial Rashtrotthana Hospital & Research Centre, 5th Stage, Rajarajeshwari Nagar Bengaluru 560098",
        description : "Designation/ role of member in Ethics Committee : Clinician",
        role_2 : "Clinician"
      },
      {
        image : "../../assets/member_7.webp",
        name : "Dr. Suchithra S Patil",
        qualification : "BAMS, MD, PhD",
        designation : "Assistant Professor",
        address : "Swami Vivekananda Yoga Anusandhana Samsthana Bengaluru, Karnataka 560105",
        role : "",
        roleDesv : "",
        description : "Designation/ role of member in Ethics Committee : Clinician",
        role_2 : "Clinician"
      },
      {
        image : "../../assets/member_12.webp",
        name : "Dr. Shubha Madhusudhan",
        qualification : "PhD in Psychology",
        designation : "Senior Clinical Psychologist and Director",
        address : "",
        role : "",
        roleDesv : "Manasvi Counselling Centre in Banashankari, Bangalore.",
        description : "Designation/ role of member in Ethics Committee : Member ",
        role_2 : "Member"
      },
      {
        image : "../../assets/member_8.webp",
        name : "Dr. Jagdisha Sharma",
        qualification : "",
        designation : "Social activist and Writer",
        address : "",
        role : "",
        roleDesv : "",
        description : "Designation/ role of member in Ethics Committee : Social Scientist",
        role_2 : "Social Scientist"
      },
      {
        image : "../../assets/member_11.webp",
        name : "Adv. Vishwajith K",
        qualification : "",
        designation : "Advocate",
        address : "",
        role : "",
        roleDesv : "",
        description : "Designation/ role of member in Ethics Committee : Legal Expert ",
        role_2 : "Legal Expert"
      },
      {
        image : "../../assets/member_9.webp",
        name : "Dr. Subrahmanya Bharati Konale",
        qualification : "",
        designation : "Chair Man",
        address : "BISKUROM Foundation",
        role : "Social Activist",
        roleDesv : "",
        description : "Designation/ role of member in Ethics Committee : Social Scientist ",
        role_2 : "Social Scientist"
      },
      {
        image : "../../assets/member_10.webp",
        name : "Mr. Durganna D",
        designation : "Rt. Teacher",
        address : "",
        role : "",
        roleDesv : "",
        description : "Designation/ role of member in Ethics Committee : Lay Person ",
        role_2 : "Lay Person"
      },
  ]

  researchTeam = [
    {
      image : "../../assets/member_16.webp",
      name : "Dr. Sooraj Mohan R",
      qualification : "BAMS",
      designation : "Research Officer",
      address : "Former Senior Research Fellow National ayurveda Research Institute for Panchakarma",
      role : "",
      roleDesv : "Former Research Fellow, Dept. of Ethno medicine, JNTBGRI",
      description : "",
      role_2 : "Research Officer"
    },
    {
      image : "../../assets/member_14.webp",
      name : "Dr. Rohith K. R",
      qualification : "BAMS",
      designation : "Research Co-ordinator",
      address : "",
      role : "",
      roleDesv : "",
      description : "",
      role_2 : "Research Co-ordinator"
    }
  ]

  selectedPopUp:any = null

  popUpInfo(team : any){
      this.selectedPopUp =team;
  }

  closeInfo(){
    this.selectedPopUp =null;
  }

}