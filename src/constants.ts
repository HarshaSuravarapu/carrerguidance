import { CareerOption } from './types';

export const CAREER_OPTIONS: CareerOption[] = [
  {
    id: 'mpc',
    title: 'Intermediate (MPC)',
    category: 'Intermediate',
    description: 'Mathematics, Physics, and Chemistry. The foundation for Engineering and Pure Sciences.',
    duration: '2 Years',
    icon: 'Calculator',
    futureStudies: ['B.Tech / B.E', 'B.Sc Physics/Maths', 'Architecture (B.Arch)', 'NDA'],
    jobs: ['Software Engineer', 'Civil Engineer', 'Scientist', 'Defense Officer'],
    skills: ['Analytical Thinking', 'Problem Solving', 'Mathematical Logic'],
    pathway: ['10th Class', 'Inter MPC (2 yrs)', 'Entrance Exams (JEE/EAMCET)', 'B.Tech (4 yrs)', 'Professional Career']
  },
  {
    id: 'bipc',
    title: 'Intermediate (BiPC)',
    category: 'Intermediate',
    description: 'Biology, Physics, and Chemistry. The gateway to Medicine and Life Sciences.',
    duration: '2 Years',
    icon: 'Stethoscope',
    futureStudies: ['MBBS / BDS', 'B.Pharmacy', 'B.Sc Agriculture', 'Biotechnology'],
    jobs: ['Doctor', 'Pharmacist', 'Agricultural Scientist', 'Biotechnologist'],
    skills: ['Observation', 'Memorization', 'Scientific Inquiry'],
    pathway: ['10th Class', 'Inter BiPC (2 yrs)', 'NEET Exam', 'MBBS (5.5 yrs)', 'Specialization / Practice']
  },
  {
    id: 'mec',
    title: 'Intermediate (MEC)',
    category: 'Intermediate',
    description: 'Mathematics, Economics, and Commerce. Ideal for Finance and Business management.',
    duration: '2 Years',
    icon: 'TrendingUp',
    futureStudies: ['CA / CMA / CS', 'BBA / BMS', 'B.Com', 'Economics (Hons)'],
    jobs: ['Chartered Accountant', 'Investment Banker', 'Business Analyst', 'Economist'],
    skills: ['Financial Literacy', 'Logical Reasoning', 'Business Acumen'],
    pathway: ['10th Class', 'Inter MEC (2 yrs)', 'CA Foundation / Entrance', 'B.Com/BBA + CA', 'Corporate Finance']
  },
  {
    id: 'polytechnic',
    title: 'Polytechnic Diploma',
    category: 'Diploma',
    description: 'Technical education in various engineering branches for early professional entry.',
    duration: '3 Years',
    icon: 'Settings',
    futureStudies: ['B.Tech (Lateral Entry)', 'Advanced Diploma', 'Specialized Certifications'],
    jobs: ['Junior Engineer', 'Technician', 'Site Supervisor', 'Technical Assistant'],
    skills: ['Practical Knowledge', 'Technical Skills', 'Troubleshooting'],
    pathway: ['10th Class', 'POLYCET Exam', 'Diploma (3 yrs)', 'B.Tech 2nd Year (Lateral)', 'Engineering Career']
  },
  {
    id: 'iti',
    title: 'ITI (Industrial Training)',
    category: 'Vocational',
    description: 'Skill-based training in trades like Electrician, Fitter, and Mechanic.',
    duration: '1-2 Years',
    icon: 'Wrench',
    futureStudies: ['CTI (Craft Instructor Training)', 'Diploma (Lateral)', 'Apprenticeship'],
    jobs: ['Electrician', 'Machinist', 'Railway Technician', 'Public Sector Jobs'],
    skills: ['Hands-on Skills', 'Safety Protocols', 'Tool Handling'],
    pathway: ['10th Class', 'ITI Course (1-2 yrs)', 'Apprenticeship', 'Government/Private Job']
  },
  {
    id: 'defense',
    title: 'Defense Services',
    category: 'Government',
    description: 'Direct entry into Army, Navy, or Airforce as Soldiers/Airmen/Sailors.',
    duration: 'Training Period',
    icon: 'Shield',
    futureStudies: ['In-service Education', 'Officer Entry Exams', 'Graduation'],
    jobs: ['Soldier', 'Sailor', 'Airman', 'Technical Entry'],
    skills: ['Physical Fitness', 'Discipline', 'Teamwork'],
    pathway: ['10th Class', 'Recruitment Rally', 'Physical & Medical Test', 'Written Exam', 'Training']
  }
];

export const GOVT_JOBS = [
  { title: 'SSC Multi Tasking Staff (MTS)', eligibility: '10th Pass', dept: 'Central Govt', salary: '₹18,000 - ₹22,000' },
  { title: 'Railway Recruitment Cell (Group D)', eligibility: '10th Pass / ITI', dept: 'Indian Railways', salary: '₹18,000 - ₹25,000' },
  { title: 'Post Office GDS', eligibility: '10th Pass', dept: 'India Post', salary: '₹10,000 - ₹15,000' },
  { title: 'State Police (Constable)', eligibility: '10th/12th Pass', dept: 'State Govt', salary: '₹21,000 - ₹30,000' },
  { title: 'Indian Army (Agniveer)', eligibility: '10th Pass', dept: 'Defense', salary: '₹30,000 + Benefits' },
  { title: 'Indian Navy (MR)', eligibility: '10th Pass', dept: 'Defense', salary: '₹30,000 + Benefits' },
  { title: 'Coast Guard (Navik DB)', eligibility: '10th Pass', dept: 'Defense', salary: '₹21,000 - ₹25,000' },
  { title: 'DRDO (MTS)', eligibility: '10th Pass / ITI', dept: 'Research', salary: '₹18,000 - ₹22,000' },
  { title: 'ISRO (Technician-B)', eligibility: '10th Pass + ITI', dept: 'Space', salary: '₹21,000 - ₹28,000' },
  { title: 'BHEL (Artisan)', eligibility: '10th Pass + ITI', dept: 'PSU', salary: '₹18,000 - ₹24,000' },
];

export const SKILL_PROGRAMS = [
  { title: 'PMKVY (Pradhan Mantri Kaushal Vikas Yojana)', focus: 'Industry Skills' },
  { title: 'DDU-GKY', focus: 'Rural Youth Employment' },
  { title: 'NAPS (National Apprenticeship Promotion Scheme)', focus: 'On-job Training' },
];
