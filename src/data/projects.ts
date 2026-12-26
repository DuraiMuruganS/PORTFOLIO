export interface Project {
  id: string;
  title: string;
  description: string;
  category: 'AI / ML' | 'Web Development' | 'IoT' | 'Data & Automation' | (string & {});
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  image?: string;
  featured?: boolean;
  /** Optional concise note shown on card/modal when helpful (e.g. repo upload status). */
  statusNote?: string;
  /** Optional short label describing the visual asset (keeps imagery transparent). */
  imageCaption?: string;
}

/**
 * ============================================================================
 * DYNAMIC PROJECT REGISTRY
 * ============================================================================
 * Every card, category filter, and featured slot in the Projects section is
 * generated automatically from this array.
 *
 * HOW TO ADD A NEW PROJECT:
 * 1. (Optional) Place a cover image or diagram inside `public/projects/`.
 * 2. Append a new object to `PROJECTS` below using the template:
 *
 * {
 *   id: "my-new-project",
 *   title: "My New Project",
 *   description: "Concise, accurate description of what it does.",
 *   category: "Web Development", // or "AI / ML", "IoT", "Data & Automation"
 *   technologies: ["React", "TypeScript", "Python"],
 *   githubUrl: "https://github.com/DuraiMuruganS/my-new-project", // optional
 *   liveUrl: "", // optional — button hides automatically when empty
 *   image: "/projects/my-new-project.png", // optional — fallback art renders if omitted
 *   featured: true, // optional — highlights card inside Featured filter & badge
 * }
 *
 * Unavailable `githubUrl` or `liveUrl` values automatically hide their buttons.
 * ============================================================================
 */
export const PROJECTS: Project[] = [
  {
    id: 'smart-crop-monitor-system',
    title: 'Smart Crop Monitoring System (IoT & AI)',
    description:
      'IoT-based crop monitoring system using ESP32, a soil moisture sensor, and DHT11 to track environmental conditions. Integrates a CNN-based plant disease detection model (Flask, TensorFlow, OpenCV) with a web interface supporting alerts for low soil moisture and abnormal temperature or humidity.',
    category: 'IoT',
    technologies: [
      'ESP32',
      'Python',
      'Flask',
      'TensorFlow',
      'OpenCV',
      'JavaScript',
      'HTML',
      'CSS',
      'Firebase',
    ],
    githubUrl: 'https://github.com/DuraiMuruganS/Smart-crop-monitor-system',
    liveUrl: '',
    image: '/projects/smart-crop-monitor.svg',
    imageCaption: 'Conceptual IoT + CNN architecture diagram',
    featured: true,
  },
  {
    id: 'skin-disease-classifier',
    title: 'Skin Disease Classifier',
    description:
      'Deep learning system that classifies seven types of skin conditions from dermoscopic images using a CNN with transfer learning (EfficientNetB0) and delivers predictions through a Streamlit web interface.',
    category: 'AI / ML',
    technologies: ['Python', 'CNN', 'EfficientNetB0', 'Transfer Learning', 'Streamlit'],
    githubUrl: 'https://github.com/DuraiMuruganS/skin-disease-classifier',
    liveUrl: '',
    image: '/projects/skin-disease-classifier.svg',
    imageCaption: 'Conceptual transfer-learning pipeline diagram',
    featured: true,
  },
  {
    id: 'online-book-store',
    title: 'Online Book Store Website',
    description:
      'Django-based online bookstore featuring categorized book listings, filtering by category, author, genre, and price, a shopping cart module, newsletter subscriptions, admin management, and AI-generated book summaries.',
    category: 'Web Development',
    technologies: [
      'Python',
      'Django',
      'Django REST Framework',
      'SQLite',
      'HTML',
      'CSS',
      'JavaScript',
      'Pillow',
    ],
    githubUrl: 'https://github.com/DuraiMuruganS/Online-Book-Store',
    liveUrl: '',
    image: '/projects/online-book-store.svg',
    imageCaption: 'Conceptual catalog & cart diagram',
    featured: true,
  },
  {
    id: 'product-sentiment-analyzer',
    title: 'Product Sentiment Analyzer & Review Dashboard',
    description:
      'Full-stack review analyzer that scrapes Amazon and Flipkart product reviews using Selenium, scores sentiment polarity (positive, neutral, negative) with TextBlob on a Flask API, and visualizes results in a React + Recharts dashboard.',
    category: 'Web Development',
    technologies: [
      'React',
      'Vite',
      'Tailwind CSS',
      'Recharts',
      'Python',
      'Flask',
      'Selenium',
      'TextBlob',
    ],
    githubUrl:
      'https://github.com/DuraiMuruganS/Product-Sentiment-Analyzer-and-Review-Dashboard',
    liveUrl: '',
    image: '/projects/sentiment-dashboard.svg',
    imageCaption: 'Conceptual sentiment analytics diagram',
    featured: true,
  },
  {
    id: 'smart-traffic-logger',
    title: 'Smart Traffic Logger',
    description:
      'Flask web application for logging traffic violations with SQLAlchemy database models, WTForms validation, user login authentication, digital challan generation with unique QR codes, and paid/unpaid status tracking.',
    category: 'Web Development',
    technologies: [
      'Python',
      'Flask',
      'SQLAlchemy',
      'WTForms',
      'SQLite',
      'HTML',
      'CSS',
      'JavaScript',
    ],
    githubUrl: 'https://github.com/DuraiMuruganS/Smart-traffic-logger',
    liveUrl: '',
    image: '/projects/smart-traffic-logger.svg',
    imageCaption: 'Conceptual QR challan & log diagram',
    featured: false,
  },
  {
    id: 'sleep-quality-predictor',
    title: 'Sleep Quality Predictor',
    description:
      'Machine learning application with a Streamlit interface that estimates sleep quality and suggests tips based on daily habits including bedtime, duration, caffeine intake, exercise, screen time, stress level, mood, and sleep interruptions.',
    category: 'AI / ML',
    technologies: [
      'Python',
      'Scikit-learn',
      'Pandas',
      'NumPy',
      'Streamlit',
      'Joblib',
      'Matplotlib',
      'Seaborn',
    ],
    githubUrl: 'https://github.com/DuraiMuruganS/sleep_quality_predictor',
    liveUrl: '',
    image: '/projects/sleep-quality-predictor.svg',
    imageCaption: 'Conceptual ML cycle diagram',
    featured: false,
  },
  {
    id: 'email-spam-classifier',
    title: 'Email / SMS Spam Classifier',
    description:
      'NLP classification system using NLTK preprocessing (tokenization, stopword removal, lemmatization) and trained Scikit-learn pipelines (Logistic Regression, Naive Bayes, SVC) served via a Flask web interface and CLI.',
    category: 'AI / ML',
    technologies: [
      'Python',
      'Scikit-learn',
      'NLTK',
      'Flask',
      'Pandas',
      'NumPy',
      'Joblib',
      'Jupyter Notebook',
    ],
    githubUrl: 'https://github.com/DuraiMuruganS/Email-Spam-Classifier',
    liveUrl: '',
    image: '/projects/email-spam-classifier.svg',
    imageCaption: 'Conceptual NLP classification diagram',
    featured: false,
  },
];
