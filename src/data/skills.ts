export interface SkillItem {
  name: string;
  source: 'Resume' | 'GitHub' | 'Resume & GitHub';
}

export interface SkillCategory {
  id: string;
  title: string;
  summary: string;
  icon: 'code' | 'globe' | 'brain' | 'database' | 'wrench' | 'palette';
  skills: SkillItem[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming Languages',
    summary: 'Core languages used across coursework, problem solving, and projects.',
    icon: 'code',
    skills: [
      { name: 'Java', source: 'Resume' },
      { name: 'Python', source: 'Resume & GitHub' },
      { name: 'SQL', source: 'Resume' },
      { name: 'JavaScript', source: 'GitHub' },
    ],
  },
  {
    id: 'web',
    title: 'Web Development',
    summary: 'Frontend interfaces and Python web frameworks found in public repositories.',
    icon: 'globe',
    skills: [
      { name: 'HTML5', source: 'GitHub' },
      { name: 'CSS3', source: 'GitHub' },
      { name: 'React', source: 'GitHub' },
      { name: 'Tailwind CSS', source: 'GitHub' },
      { name: 'Django', source: 'Resume & GitHub' },
      { name: 'Django REST Framework', source: 'GitHub' },
      { name: 'Flask', source: 'GitHub' },
      { name: 'Streamlit', source: 'Resume & GitHub' },
      { name: 'Recharts', source: 'GitHub' },
    ],
  },
  {
    id: 'ai-ml',
    title: 'AI / Machine Learning',
    summary: 'Deep learning, NLP, and data libraries used in ML and analytics projects.',
    icon: 'brain',
    skills: [
      { name: 'TensorFlow', source: 'GitHub' },
      { name: 'CNN / EfficientNetB0', source: 'Resume' },
      { name: 'Scikit-learn', source: 'GitHub' },
      { name: 'NLTK', source: 'GitHub' },
      { name: 'TextBlob', source: 'GitHub' },
      { name: 'OpenCV', source: 'GitHub' },
      { name: 'Pandas', source: 'GitHub' },
      { name: 'NumPy', source: 'GitHub' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    summary: 'Relational storage, ORM mapping, and cloud realtime database integration.',
    icon: 'database',
    skills: [
      { name: 'SQLite', source: 'GitHub' },
      { name: 'SQLAlchemy', source: 'GitHub' },
      { name: 'Firebase', source: 'GitHub' },
    ],
  },
  {
    id: 'dev-tools',
    title: 'Development Tools',
    summary: 'Version control, browser automation, build tools, and project hardware utilities.',
    icon: 'wrench',
    skills: [
      { name: 'Git', source: 'Resume' },
      { name: 'GitHub', source: 'Resume' },
      { name: 'Selenium', source: 'GitHub' },
      { name: 'Vite', source: 'GitHub' },
      { name: 'Jupyter Notebook', source: 'GitHub' },
      { name: 'ESP32 / DHT11 / Soil Sensor', source: 'Resume' },
    ],
  },
  {
    id: 'design-tools',
    title: 'Design Tools',
    summary: 'Visual communication and interface prototyping tools listed on the resume.',
    icon: 'palette',
    skills: [
      { name: 'Figma', source: 'Resume' },
      { name: 'Canva', source: 'Resume' },
    ],
  },
];
