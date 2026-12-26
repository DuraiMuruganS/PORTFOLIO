export interface ExperienceEntry {
  id: string;
  company: string;
  role: string;
  duration: string;
  domain: string;
}

export const INTERNSHIPS: ExperienceEntry[] = [
  {
    id: 'cybernaut-python',
    company: 'Cybernaut EdTech Pvt. Ltd.',
    role: 'Python Project Intern',
    duration: '3 Months',
    domain: 'Python Development',
  },
  {
    id: 'cbm-data-analysis',
    company: 'CBM Tech Solutions Private Limited',
    role: 'Data Analysis Intern',
    duration: '2 Weeks',
    domain: 'Data Analysis',
  },
  {
    id: 'zetspire-iot',
    company: 'Zetspire Technologies Private Limited',
    role: 'IoT Basic Projects',
    duration: '1 Week',
    domain: 'Internet of Things',
  },
];
