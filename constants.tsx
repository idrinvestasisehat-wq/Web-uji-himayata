import { FileText, BarChart3, ClipboardList, FilePlus, ShieldCheck } from 'lucide-react';
import { NavItem, ServiceItem, TeamMember, Testimonial, Client } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', path: '/' },
  { 
    label: 'About', 
    path: '/about',
    children: [
      { label: 'Our Company', path: '/about' },
      { label: 'Leadership & Team', path: '/about' },
      { label: 'Certificates', path: '/about' },
      { label: 'Sustainability Report', path: '/about' },
    ]
  },
  { 
    label: 'Solutions', 
    path: '/solutions',
    children: [
      { label: 'Amdal / DELH', path: '/solutions' },
      { label: 'RKL-RPL Rinci', path: '/solutions' },
      { label: 'UKL-UPL / DPLH', path: '/solutions' },
      { label: 'Adendum Andal', path: '/solutions' },
      { label: 'SPPL', path: '/solutions' },
    ]
  },
  { label: 'Contact Us', path: '/contact' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'amdal',
    title: 'Amdal / DELH',
    shortDescription: 'Comprehensive Environmental Impact Analysis.',
    fullDescription: 'We provide comprehensive Environmental Impact Analysis (AMDAL) and Environmental Evaluation Documents (DELH). Our team ensures strict adherence to government regulations, analyzing potential environmental risks and designing robust mitigation strategies for major infrastructure and industrial projects.',
    icon: FileText
  },
  {
    id: 'rkl-rpl',
    title: 'RKL-RPL Rinci',
    shortDescription: 'Detailed Management & Monitoring Plans.',
    fullDescription: 'The RKL-RPL Rinci service focuses on the detailed implementation of Environmental Management Plans (RKL) and Environmental Monitoring Plans (RPL). We help clients operationalize their environmental commitments with specific, measurable, and actionable protocols.',
    icon: BarChart3
  },
  {
    id: 'ukl-upl',
    title: 'UKL-UPL / DPLH',
    shortDescription: ' streamlined efforts for manageable impacts.',
    fullDescription: 'For activities with less significant impacts, we prepare Environmental Management Efforts (UKL) and Environmental Monitoring Efforts (UPL), as well as Environmental Management Documents (DPLH). We ensure a streamlined process that maintains high environmental standards without unnecessary bureaucratic hurdles.',
    icon: ClipboardList
  },
  {
    id: 'adendum',
    title: 'Adendum Andal',
    shortDescription: 'Analysis updates for project expansions.',
    fullDescription: 'When project scopes change or expand, an Addendum to the Environmental Impact Analysis (Andal) is required. We assist in evaluating the new parameters, updating the original assessments, and ensuring continued compliance with evolving environmental regulations.',
    icon: FilePlus
  },
  {
    id: 'sppl',
    title: 'SPPL',
    shortDescription: 'Undertaking Statement for small businesses.',
    fullDescription: 'We guide small businesses and specific low-impact projects through the SPPL (Surat Pernyataan Kesanggupan Pengelolaan dan Pemantauan Lingkungan Hidup) process, ensuring formal registration and commitment to basic environmental standards.',
    icon: ShieldCheck
  }
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: "Dr. Budi Santoso",
    role: "Chief Executive Officer",
    image: "https://picsum.photos/id/1005/400/400",
    bio: "With over 20 years in environmental science, Dr. Santoso leads our strategic vision."
  },
  {
    name: "Siti Rahmawati, M.Sc",
    role: "Head of Technical Analysis",
    image: "https://picsum.photos/id/1011/400/400",
    bio: "Expert in hydrology and environmental risk assessment with a decade of field experience."
  },
  {
    name: "Ir. Joko Nugroho",
    role: "Senior Consultant",
    image: "https://picsum.photos/id/1025/400/400",
    bio: "Specializes in regulatory compliance and government relations for large infrastructure projects."
  }
];

export const CERTIFICATES = [
  { title: "ISO 14001:2015", issuer: "International Standards Organization", year: "2023" },
  { title: "LPJP Registration", issuer: "Ministry of Environment and Forestry", year: "2022" },
  { title: "Green Building Council Member", issuer: "GBC Indonesia", year: "2024" },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    text: "PT Cipta Himayata demonstrated exceptional Regulatory Expertise. They navigated the complex Amdal process for our new mining site with precision, ensuring we obtained permits months ahead of schedule.",
    author: "James Hartono",
    role: "Project Director",
    company: "Nusantara Mining Corp"
  },
  {
    id: 2,
    text: "The Technical Accuracy of their RKL-RPL documents is unmatched. Their team identified potential runoff issues we hadn't considered, saving us significant remediation costs down the line.",
    author: "Sarah Wibowo",
    role: "VP of Sustainability",
    company: "Indo Energy Group"
  },
  {
    id: 3,
    text: "We value Timely Delivery above all else in our infrastructure projects. PT Cipta Himayata delivered the SPPL and UKL-UPL documents flawlessly, allowing us to break ground on time.",
    author: "Michael Tan",
    role: "Operations Manager",
    company: "Grand City Developers"
  }
];

export const CLIENTS: Client[] = [
  { id: 1, name: "Waskita", logoUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9d/Logo_Waskita_Karya_%28Persero%29_Tbk.png/800px-Logo_Waskita_Karya_%28Persero%29_Tbk.png" },
  { id: 2, name: "Adhi Karya", logoUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Adhi_Karya_Logo.png/320px-Adhi_Karya_Logo.png" },
  { id: 3, name: "Wijaya Karya", logoUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/WIKA_Logo.svg/320px-WIKA_Logo.svg.png" },
  { id: 4, name: "PLN", logoUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/97/Logo_PLN.png/320px-Logo_PLN.png" },
  { id: 5, name: "Jaya Konstruksi", logoUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/89/Jaya_Konstruksi_logo.png/320px-Jaya_Konstruksi_logo.png" },
  { id: 6, name: "Adaro", logoUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Adaro_Energy_logo.svg/320px-Adaro_Energy_logo.svg.png" },
];