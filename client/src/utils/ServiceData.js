import {
  BadgeIndianRupee,
  CalendarDays,
  FileText,
  Home,
  HeartHandshake,
  Users,
  GraduationCap,
  Landmark,
  Briefcase,
  IdCard,
} from "lucide-react";

export const servicesData = [
  {
    id:1,

    slug:"income-certificate",

    title:"Income Certificate",

    category:"Revenue",

    department:"Revenue Department",

    description:
      "Certificate issued to verify annual family income for scholarships, reservations, government schemes and financial assistance.",

    fee:"₹20",
    icon: FileText,
    color: "bg-blue-100",
    iconColor: "text-blue-700",

    timeline:"7-15 Days",

    office:"Tehsil Office",

    officialWebsite:
    "https://aaplesarkar.mahaonline.gov.in",

    eligibility:[
        "Resident of Maharashtra",
        "Applicant must possess valid identity proof",
        "Income proof must be available"
    ],

    documents:[
        "Aadhaar Card",
        "Address Proof",
        "Income Proof",
        "Passport Size Photo",
        "Self Declaration"
    ],

    faqs:[
        {
          q:"Can I apply online?",
          a:"Yes, through Aaple Sarkar portal."
        },
        {
          q:"How long does it take?",
          a:"Usually within 7 to 15 working days."
        }
    ]
  },
  {
    id: 2,
    slug: "birth-certificate",
    title: "Birth Certificate",
    category: "Municipal",
    department: "Municipal Corporation",
    description: "Official proof of birth issued by local authority.",
    fee: "₹25",
    timeline: "3-7 Days",
    office: "Municipal Office",
    popular: true,
    icon: HeartHandshake,
    color: "bg-green-100",
    iconColor: "text-green-700",
  },
  {
    id: 3,
    slug: "marriage-certificate",
    title: "Marriage Certificate",
    category: "Civil",
    department: "Registrar Office",
    description: "Official certificate for registered marriages.",
    fee: "₹100",
    timeline: "15 Days",
    office: "Registrar Office",
    popular: true,
    icon: Users,
    color: "bg-orange-100",
    iconColor: "text-orange-700",
  },
  {
    id: 4,
    slug: "domicile-certificate",
    title: "Domicile Certificate",
    category: "Revenue",
    department: "Revenue Department",
    description: "Proof of permanent residence.",
    fee: "₹50",
    timeline: "10 Days",
    office: "Tehsil Office",
    popular: true,
    icon: Home,
    color: "bg-purple-100",
    iconColor: "text-purple-700",
  },
  {
    id: 5,
    slug: "caste-certificate",
    title: "Caste Certificate",
    category: "Revenue",
    department: "Revenue Department",
    description: "Certificate verifying caste category.",
    fee: "₹30",
    timeline: "15 Days",
    office: "Tehsil Office",
    popular: false,
    icon: Landmark,
    color: "bg-red-100",
    iconColor: "text-red-700",
  },
  {
    id: 6,
    slug: "nationality-certificate",
    title: "Nationality Certificate",
    category: "Identity",
    department: "Collector Office",
    description: "Proof of Indian nationality.",
    fee: "₹50",
    timeline: "10 Days",
    office: "Collector Office",
    popular: false,
    icon: IdCard,
    color: "bg-indigo-100",
    iconColor: "text-indigo-700",
  },
  {
    id: 7,
    slug: "character-certificate",
    title: "Character Certificate",
    category: "Certificates",
    department: "Police Department",
    description: "Certificate regarding character verification.",
    fee: "₹100",
    timeline: "15 Days",
    office: "Police Station",
    popular: false,
    icon: Briefcase,
    color: "bg-yellow-100",
    iconColor: "text-yellow-700",
  },
  {
    id: 8,
    slug: "bonafide-certificate",
    title: "Bonafide Certificate",
    category: "Education",
    department: "School / College",
    description: "Proof of student enrollment.",
    fee: "Free",
    timeline: "1 Day",
    office: "Educational Institution",
    popular: false,
    icon: GraduationCap,
    color: "bg-pink-100",
    iconColor: "text-pink-700",
  },
];