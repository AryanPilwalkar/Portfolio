// src/data/skills.js

export const skillCategories = [
  {
    id: 'languages-databases',
    label: 'Languages & Databases',
    skills: [
      { name: 'Python', proficiency: 'Proficient', level: 85 },
      { name: 'SQL', proficiency: 'Proficient', level: 80 },
      { name: 'R', proficiency: 'Intermediate', level: 60 },
      { name: 'C++', proficiency: 'Intermediate', level: 60 },
      { name: 'MySQL', proficiency: 'Intermediate', level: 70 },
    ],
  },
  {
    id: 'analytics-bi',
    label: 'Data Analytics & BI Tools',
    skills: [
      { name: 'Excel', proficiency: 'Proficient', level: 85 },
      { name: 'Power BI', proficiency: 'Intermediate', level: 70 },
      { name: 'Google Sheets', proficiency: 'Intermediate', level: 70 },
      { name: 'Looker Studio', proficiency: 'Intermediate', level: 65 },
      { name: 'BigQuery', proficiency: 'Intermediate', level: 65 },
    ],
  },
  {
    id: 'python-libraries',
    label: 'Python Libraries',
    skills: [
      { name: 'Pandas', proficiency: 'Proficient', level: 85 },
      { name: 'NumPy', proficiency: 'Proficient', level: 80 },
      { name: 'Scikit-learn', proficiency: 'Intermediate', level: 70 },
      { name: 'Matplotlib', proficiency: 'Intermediate', level: 70 },
      { name: 'Seaborn', proficiency: 'Intermediate', level: 70 },
    ],
  },
  {
    id: 'analytics-concepts',
    label: 'Machine Learning & Analytics',
    skills: [
      { name: 'Exploratory Data Analysis', proficiency: 'Proficient', level: 85 },
      { name: 'Data Cleaning', proficiency: 'Proficient', level: 85 },
      { name: 'Dashboard Development', proficiency: 'Proficient', level: 80 },
      { name: 'Statistical Analysis', proficiency: 'Intermediate', level: 70 },
      { name: 'Machine Learning', proficiency: 'Intermediate', level: 70 },
      { name: 'Regression', proficiency: 'Intermediate', level: 65 },
      { name: 'Classification', proficiency: 'Intermediate', level: 65 },
      { name: 'Natural Language Processing', proficiency: 'Intermediate', level: 65 },
      { name: 'Deep Learning', proficiency: 'Beginner', level: 50 },
    ],
  },
  {
    id: 'tools-platforms',
    label: 'Tools & Platforms',
    skills: [
      { name: 'Git', proficiency: 'Intermediate', level: 70 },
      { name: 'GitHub', proficiency: 'Intermediate', level: 70 },
      { name: 'Google Colab', proficiency: 'Proficient', level: 80 },
      { name: 'AWS', proficiency: 'Beginner', level: 50 },
      { name: 'Hadoop', proficiency: 'Beginner', level: 45 },
    ],
  },
]

// Proficiency scale reference (shown in Skills section legend)
export const proficiencyScale = [
  { label: 'Beginner', description: 'Learning fundamentals', color: '#94A3B8' },
  { label: 'Intermediate', description: 'Can work independently', color: '#38BDF8' },
  { label: 'Proficient', description: 'Comfortable in real projects', color: '#34D399' },
  { label: 'Advanced', description: 'Deep expertise, go-to resource', color: '#A78BFA' },
]