export interface CertificateItem {
  label: string;
  image: string;
  alt: string;
  date?: string;
  credentialId?: string;
  score?: string;
}

export interface CertificationEntry {
  id: string;
  title: string;
  issuer: string;
  category: 'Course' | 'Internship';
  period?: string;
  certificates: CertificateItem[];
}

export const CERTIFICATIONS: CertificationEntry[] = [
  {
    id: 'nptel-joy-python',
    title: 'Joy of Computing Using Python',
    issuer: 'NPTEL · IIT Madras',
    category: 'Course',
    period: 'Jul – Oct 2024',
    certificates: [
      {
        label: 'Certificate',
        image: '/certificates/joy-of-computing-python.png',
        alt: 'NPTEL Elite Certificate — The Joy of Computing Using Python awarded to Durai Murugan S',
        date: 'Jul – Oct 2024',
        credentialId: 'NPTEL24CS113S858601601',
        score: '61% · Elite',
      },
    ],
  },
  {
    id: 'nptel-intro-iot',
    title: 'Introduction to Internet of Things',
    issuer: 'NPTEL · IIT Kharagpur',
    category: 'Course',
    period: 'Jul – Oct 2025',
    certificates: [
      {
        label: 'Certificate',
        image: '/certificates/intro-to-iot.png',
        alt: 'NPTEL Elite Silver Certificate — Introduction to Internet of Things awarded to Durai Murugan S',
        date: 'Jul – Oct 2025',
        credentialId: 'NPTEL25CS147S1062300916',
        score: '75% · Elite + Silver',
      },
    ],
  },
  {
    id: 'cybernaut-trio',
    title: 'Trio Course Certificate',
    issuer: 'Cybernaut EdTech Pvt. Ltd.',
    category: 'Course',
    period: 'Jul – Oct 2024',
    certificates: [
      {
        label: 'C++',
        image: '/certificates/trio-cpp.png',
        alt: 'Cybernaut Tech Trio Course Certificate in C++ awarded to Durai Murugan S',
        date: '28 Jul 2024',
        credentialId: 'CNCPP24000489',
        score: '79%',
      },
      {
        label: 'Java',
        image: '/certificates/trio-java.png',
        alt: 'Cybernaut Tech Trio Course Certificate in Java awarded to Durai Murugan S',
        date: '28 Aug 2024',
        credentialId: 'CNJV24000530',
        score: '86%',
      },
      {
        label: 'Python',
        image: '/certificates/trio-python.png',
        alt: 'Cybernaut Tech Trio Course Certificate in Python awarded to Durai Murugan S',
        date: '25 Oct 2024',
        credentialId: 'CNPY24000557',
        score: '80%',
      },
    ],
  },
  {
    id: 'tnext-se-2026',
    title: 'TalentNext — Java Full Stack',
    issuer: 'Wipro Limited (TalentNext)',
    category: 'Course',
    period: 'Jul – Oct 2026',
    certificates: [
      {
        label: 'Certificate',
        image: '/certificates/tnext-se-2026.png',
        alt: 'Wipro TalentNext Course Completion Certificate — Java Full Stack awarded to Durai Murugan S',
        date: 'Jul – Oct 2026',
        credentialId: 'TNext-SE-2026-J_262290354',
      },
    ],
  },
  {
    id: 'cybernaut-python-intern',
    title: 'Python Project Intern Certificate',
    issuer: 'Cybernaut EdTech Pvt. Ltd.',
    category: 'Internship',
    period: 'Aug – Nov 2025',
    certificates: [
      {
        label: 'Certificate',
        image: '/certificates/python-project-intern.png',
        alt: 'Cybernaut Internship Certificate — Python Project Intern awarded to Durai Murugan S',
        date: '27 Nov 2025',
        credentialId: 'CNWD2500054',
      },
    ],
  },
  {
    id: 'cbm-data-analysis-cert',
    title: 'Data Analysis Intern Certificate',
    issuer: 'CBM Tech Solutions Pvt. Ltd.',
    category: 'Internship',
    period: 'May 2026',
    certificates: [
      {
        label: 'Certificate',
        image: '/certificates/data-analysis-intern.jpg',
        alt: 'CBM Tech Solutions Certificate of Internship Completion — Data Analyst awarded to Durai Murugan S',
        date: '01 Jun 2026',
        credentialId: 'CBMT/CERT/2026/0601',
      },
    ],
  },
];
