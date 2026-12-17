// src/data/about.js

export const about = {
  // Shown in Hero and About section
  name: 'Aryan Prakash Pilwalkar',
  role: 'Aspiring Data Analyst',
  location: 'Saphale, Mumbai, India',
  available: true, // controls the "Open to work" badge

  // 2–3 sentences max. What you do, what drives you, what you're looking for.
  bio: `I'm a B.Tech student specializing in Artificial Intelligence and Data Science,
  passionate about turning raw data into meaningful business insights. I work with Python,
  SQL, Excel, and Power BI to clean data, explore trends, build dashboards, and solve
  practical analytical problems. I'm seeking Data Analyst internships and entry-level
  opportunities where I can apply my skills to real-world datasets.`,

  // Short version used in Hero section (1 sentence)
  tagline: 'I turn raw data into clear insights and data-driven decisions.',

  // What you bring to the table — shown as highlight cards in About section
  highlights: [
    {
      id: 'analysis',
      icon: '📊',
      title: 'Data Analysis',
      description: 'Skilled in exploratory data analysis, data cleaning, statistical analysis, and identifying useful patterns in datasets.',
    },
    {
      id: 'visualization',
      icon: '📈',
      title: 'Dashboards & BI',
      description: 'Create interactive dashboards and clear visual reports using Excel, Power BI, Google Sheets, and Looker Studio.',
    },
    {
      id: 'machine-learning',
      icon: '🤖',
      title: 'Machine Learning',
      description: 'Apply Python, Pandas, Scikit-learn, NLP, regression, classification, and recommendation techniques to data problems.',
    },
  ],

  education: [
    {
      id: 'degree',
      degree: 'B.Tech in Artificial Intelligence & Data Science',
      institution: 'Rizvi College of Engineering, University of Mumbai',
      location: 'Mumbai, India',
      period: '2023 – 2027',
      grade: 'CGPA: 8.94 / 10',
      relevant: [
        'Artificial Intelligence',
        'Data Science',
        'Machine Learning',
        'Database Management Systems',
      ],
    },
    {
      id: 'higher-secondary',
      degree: 'HSC & SSC',
      institution: 'Maharashtra State Board',
      location: 'Maharashtra, India',
      period: 'Completed',
      grade: 'HSC: 74.83% · SSC: 80.20%',
      relevant: [],
    },
  ],

  experience: [
    {
      id: 'sparkiit-internship',
      role: 'Data Analytics Intern',
      company: 'SparkIIT',
      location: 'Remote',
      period: 'April 2026 – July 2026',
      points: [
        'Completed a 90-day structured Data Analytics internship with hands-on training in Python, SQL, and exploratory data analysis.',
        'Delivered four project-based assignments involving data cleaning, SQL querying, and statistical analysis.',
        'Applied analytics fundamentals to real-world datasets and business-oriented data problems.',
      ],
    },
  ],

  // Shown at the bottom of About section
  currentlyLearning: [
    'Advanced SQL',
    'Machine Learning',
    'Data Visualization',
    'Cloud Analytics',
  ],

  // Shown in Contact section alongside form
  contactNote: `I'm actively looking for Data Analyst internships and entry-level opportunities.
  If you have a role where I can contribute through data analysis, dashboards, SQL, or
  Python, I'd be happy to connect.`,
}