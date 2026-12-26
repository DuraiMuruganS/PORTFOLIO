export interface EducationEntry {
  id: string;
  degree: string;
  institution: string;
  period: string;
  score: string;
  field: string;
  logo: string;
  logoAlt: string;
}

export const PROFILE = {
  name: 'Durai Murugan S',
  displayName: 'DURAI MURUGAN SANKAR',
  monogram: 'DM',
  title: 'Aspiring Software Developer',
  tagline: 'Turning ideas into meaningful digital solutions.',
  email: 'duraimurugansankar@gmail.com',
  phone: '+91 9578931792',
  phoneHref: 'tel:+919578931792',
  githubUrl: 'https://github.com/DuraiMuruganS',
  githubHandle: 'DuraiMuruganS',
  linkedinUrl: 'https://www.linkedin.com/in/durai-murugan-sankar',
  linkedinHandle: 'durai-murugan-sankar',
  resumePath: '/resume/Durai_Murugan_S_Resume.pdf',
  resumeFileName: 'Durai_Murugan_S_Resume.pdf',
  locationNote: 'Tamil Nadu, India',
  aboutLead:
    'I am a Computer Science and Business Systems student, Focused on software development, programming, web and application development, and AI-based software solutions.',
  aboutParagraphs: [
    'With a foundation in Java, Python, and SQL, I enjoy turning clearly defined problems into maintainable applications — from Django and Flask web systems to Scikit-learn, TensorFlow, and Streamlit-powered AI software.',
    'Through hands-on academic projects and short-term internships, I have built practical experience developing web applications, backend APIs, data pipelines, and machine learning software prototypes across real-world problem domains.',
    'My goal as an aspiring software developer is to keep strengthening core engineering fundamentals while contributing to practical, reliable, and scalable software products.',
  ],
} as const;

export const EDUCATION: EducationEntry[] = [
  {
    id: 'btech-csbs',
    degree: 'B.Tech — Computer Science and Business Systems',
    institution: 'Sethu Institute of Technology',
    period: '2023–2027',
    score: 'CGPA: 7.81',
    field: 'Undergraduate Engineering',
    logo: '/education/clg-logo.png',
    logoAlt: 'Sethu Institute of Technology logo',
  },
  {
    id: 'hse-maths-cs',
    degree: 'HSE — Mathematics and Computer Science',
    institution: 'Sri Gomathi Ambal Matric Higher Secondary School',
    period: '2021–2023',
    score: '76.6%',
    field: 'Higher Secondary Education',
    logo: '/education/school-logo.webp',
    logoAlt: 'Sri Gomathi Ambal Matric Higher Secondary School logo',
  },
];
