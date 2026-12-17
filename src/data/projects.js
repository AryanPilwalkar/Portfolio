// src/data/projects.js

export const projects = [
  {
    id: 'fnp-sales-analytics',

    title: 'FNP Sales Analytics Dashboard',
    category: 'Data Visualization',

    tagline:
      'Built an interactive Excel dashboard to analyze sales KPIs, customer segments, and product performance.',

    context:
      'Sales data cleaned and transformed in Excel for KPI tracking, sales analysis, and dashboard reporting.',

    finding:
      'Analyzed revenue, order volume, product performance, customer segments, and sales trends to identify patterns in customer behavior.',

    impact:
      'Created a clear, interactive dashboard that supports business decisions through accessible KPI monitoring and sales insights.',

    tools: ['Excel', 'Data Cleaning', 'Data Analysis', 'Dashboard Development'],

    githubUrl: 'https://github.com/AryanPilwalkar/FNP-Sales-Analysis',
    liveUrl: null,

    // Add an image with this filename in public/projects/ when available.
    imageUrl: '/projects/fnp-sales-analytics.webp',

    featured: true,
  },
  {
    id: 'subscription-spending-analytics',

    title: 'Subscription Spending Analytics',
    category: 'SQL & Database Analysis',

    tagline:
      'Analyzed subscription spending data to identify users exceeding their monthly budgets.',

    context:
      'Multi-table subscription database analyzed with SQL to evaluate user budgets, subscriptions, and AI tool spending.',

    finding:
      'Used joins, GROUP BY, aggregations, and HAVING clauses to identify users whose subscription costs exceeded budget thresholds and quantify AI tool spending.',

    impact:
      'Validated data quality across disparate sources and produced insights into subscription spending as a percentage of users’ monthly budgets.',

    tools: ['SQL', 'Database Analysis', 'Joins', 'Aggregations'],

    githubUrl:
      'https://github.com/AryanPilwalkar/Subscription-Fatigue-Analysis-Dashboard',
    liveUrl: null,

    // Add an image with this filename in public/projects/ when available.
    imageUrl: '/projects/subscription-spending-analytics.webp',

    featured: true,
  },
  {
    id: 'movie-recommendation-system',

    title: 'AI-Based Movie Recommendation System',
    category: 'Machine Learning',

    tagline:
      'Built a movie recommendation system using NLP techniques and the MovieLens dataset.',

    context:
      'MovieLens dataset containing 610 users, 9,742 movies, and more than 100,000 ratings.',

    finding:
      'Applied TF-IDF vectorization and cosine similarity to generate movie recommendations, while exploring collaborative filtering for personalized suggestions.',

    impact:
      'Demonstrated how machine learning and user preference data can be used to deliver relevant movie recommendations.',

    tools: ['Python', 'Pandas', 'Scikit-learn', 'NLP', 'TF-IDF'],

    githubUrl:
      'https://github.com/AryanPilwalkar/movie-recommendation-system',
    liveUrl: null,

    // Add an image with this filename in public/projects/ when available.
    imageUrl: '/projects/movie-recommendation-system.webp',

    featured: false,
  },
]