export interface Project {
  id: string;
  category: 'data-analysis' | 'platform';
  title: {
    en: string;
    fr: string;
  };
  shortDescription: {
    en: string;
    fr: string;
  };
  businessDescription: {
    en: string;
    fr: string;
  };
  businessProblem: {
    en: string;
    fr: string;
  };
  dataset: {
    en: string;
    fr: string;
  };
  tools: string[];
  methodology: {
    en: string[];
    fr: string[];
  };
  insights: {
    en: string[];
    fr: string[];
  };
}

export const projects: Project[] = [
  {
    id: 'heart-disease',
    category: 'data-analysis',
    title: {
      en: 'Heart Disease Analysis Dashboard',
      fr: 'Tableau de bord d\'analyse des maladies cardiaques'
    },
    shortDescription: {
      en: 'Identifying key risk factors for heart disease through interactive dashboards',
      fr: 'Identification des principaux facteurs de risque des maladies cardiaques'
    },
    businessDescription: {
      en: 'A data analytics project focused on identifying key risk factors associated with heart disease. Medical datasets were analyzed and visualized using Power BI to support healthcare decision-making through interactive dashboards and KPI monitoring.',
      fr: 'Projet d\'analyse de données visant à identifier les principaux facteurs de risque liés aux maladies cardiaques à l\'aide de tableaux de bord Power BI interactifs.'
    },
    businessProblem: {
      en: 'Healthcare providers need to identify high-risk patients and understand the key factors contributing to heart disease to improve preventive care and treatment outcomes.',
      fr: 'Les professionnels de la santé doivent identifier les patients à haut risque et comprendre les facteurs clés contribuant aux maladies cardiaques pour améliorer les soins préventifs et les résultats du traitement.'
    },
    dataset: {
      en: 'Medical records dataset containing patient demographics, clinical measurements (blood pressure, cholesterol, heart rate), and heart disease diagnosis. Dataset size: 1000+ patient records.',
      fr: 'Base de données de dossiers médicaux contenant les données démographiques des patients, les mesures cliniques (tension artérielle, cholestérol, fréquence cardiaque) et le diagnostic de maladie cardiaque. Taille: 1000+ dossiers patients.'
    },
    tools: ['Power BI', 'DAX', 'Excel', 'SQL'],
    methodology: {
      en: [
        'Data cleaning and handling missing values in medical records',
        'Exploratory Data Analysis to identify correlations between risk factors',
        'Created calculated measures using DAX for risk scoring',
        'Designed interactive dashboards with drill-down capabilities',
        'Implemented KPI monitoring for key health indicators'
      ],
      fr: [
        'Nettoyage des données et traitement des valeurs manquantes',
        'Analyse exploratoire pour identifier les corrélations entre facteurs de risque',
        'Création de mesures calculées avec DAX pour le scoring de risque',
        'Conception de tableaux de bord interactifs avec capacités d\'exploration',
        'Mise en place de suivi des KPI pour les indicateurs de santé clés'
      ]
    },
    insights: {
      en: [
        'Identified age, cholesterol levels, and blood pressure as top 3 risk factors',
        'Patients over 50 showed 65% higher risk of heart disease',
        'Created risk stratification model helping prioritize preventive interventions',
        'Dashboard enabled healthcare providers to track patient health trends over time'
      ],
      fr: [
        'Identification de l\'âge, du cholestérol et de la tension artérielle comme 3 principaux facteurs de risque',
        'Les patients de plus de 50 ans présentent un risque 65% plus élevé',
        'Création d\'un modèle de stratification des risques pour prioriser les interventions préventives',
        'Le tableau de bord permet aux professionnels de santé de suivre les tendances de santé des patients'
      ]
    }
  },
  {
    id: 'tunis-stock-market',
    category: 'data-analysis',
    title: {
      en: 'Tunis Stock Market Analysis',
      fr: 'Analyse de la Bourse de Tunis'
    },
    shortDescription: {
      en: 'Analyzing historical stock market data to evaluate trends and trading volumes',
      fr: 'Analyse des données historiques de la bourse pour évaluer les tendances'
    },
    businessDescription: {
      en: 'This project analyzes historical stock market data from the Tunis Stock Exchange to evaluate price trends, trading volumes, and market behavior. The analysis supports financial insights and investment decision-making.',
      fr: 'Analyse des données de la Bourse de Tunis afin d\'étudier les tendances des prix, les volumes d\'échange et le comportement du marché financier.'
    },
    businessProblem: {
      en: 'Investors and financial analysts need comprehensive insights into market trends, stock performance, and trading patterns to make informed investment decisions in the Tunisian market.',
      fr: 'Les investisseurs et analystes financiers ont besoin d\'informations complètes sur les tendances du marché, la performance des actions et les modèles de trading pour prendre des décisions d\'investissement éclairées.'
    },
    dataset: {
      en: 'Historical stock market data from Tunis Stock Exchange including daily prices, trading volumes, market capitalization, and sector information. Time period: 2+ years of trading data.',
      fr: 'Données historiques de la Bourse de Tunis incluant les prix quotidiens, volumes d\'échange, capitalisation boursière et informations sectorielles. Période: 2+ années de données.'
    },
    tools: ['Power BI', 'Python', 'Pandas', 'SQL', 'Excel'],
    methodology: {
      en: [
        'Data collection and cleaning from multiple financial sources',
        'Time series analysis to identify market trends and seasonality',
        'Calculated technical indicators (moving averages, volatility)',
        'Sector-wise performance comparison and correlation analysis',
        'Created interactive visualizations for market overview'
      ],
      fr: [
        'Collection et nettoyage de données provenant de sources financières multiples',
        'Analyse de séries temporelles pour identifier les tendances et la saisonnalité',
        'Calcul d\'indicateurs techniques (moyennes mobiles, volatilité)',
        'Comparaison de performance par secteur et analyse de corrélation',
        'Création de visualisations interactives pour aperçu du marché'
      ]
    },
    insights: {
      en: [
        'Identified banking and telecommunications as most traded sectors',
        'Detected seasonal patterns in trading volumes',
        'Analysis revealed key support and resistance levels for major stocks',
        'Provided actionable insights for portfolio diversification strategies'
      ],
      fr: [
        'Identification du secteur bancaire et des télécommunications comme secteurs les plus échangés',
        'Détection de modèles saisonniers dans les volumes de trading',
        'Révélation des niveaux clés de support et de résistance pour les principales actions',
        'Fourniture d\'insights actionnables pour les stratégies de diversification de portefeuille'
      ]
    }
  },
  {
    id: 'company-sales',
    category: 'data-analysis',
    title: {
      en: 'Company Advanced Sales Analysis',
      fr: 'Analyse avancée des ventes d\'entreprise'
    },
    shortDescription: {
      en: 'Comprehensive business intelligence for sales performance optimization',
      fr: 'Intelligence d\'affaires complète pour l\'optimisation des ventes'
    },
    businessDescription: {
      en: 'An advanced business intelligence project analyzing sales performance, customer behavior, and revenue evolution. Dashboards and KPIs were designed to help management optimize strategy and improve decision-making.',
      fr: 'Projet d\'analyse avancée des ventes permettant d\'évaluer la performance commerciale et d\'optimiser les décisions stratégiques à l\'aide d\'indicateurs clés.'
    },
    businessProblem: {
      en: 'Company management needed comprehensive visibility into sales performance, customer segments, and revenue drivers to optimize sales strategies and improve profitability.',
      fr: 'La direction de l\'entreprise avait besoin d\'une visibilité complète sur la performance des ventes, les segments clients et les moteurs de revenus pour optimiser les stratégies commerciales.'
    },
    dataset: {
      en: 'Sales transaction data including order details, customer information, product catalog, geographical data, and time-based metrics. Dataset: 50,000+ transactions across multiple years.',
      fr: 'Données de transactions de vente incluant les détails des commandes, informations clients, catalogue produits, données géographiques et métriques temporelles. Base de données: 50 000+ transactions.'
    },
    tools: ['Power BI', 'DAX', 'SQL', 'Excel'],
    methodology: {
      en: [
        'Data integration from multiple sources (CRM, ERP, sales systems)',
        'Customer segmentation analysis using RFM methodology',
        'Sales trend analysis and forecasting',
        'Product performance analysis and profitability metrics',
        'Created executive dashboard with drill-down capabilities'
      ],
      fr: [
        'Intégration de données provenant de sources multiples (CRM, ERP, systèmes de vente)',
        'Analyse de segmentation client utilisant la méthodologie RFM',
        'Analyse des tendances de vente et prévisions',
        'Analyse de performance produit et métriques de rentabilité',
        'Création d\'un tableau de bord exécutif avec capacités d\'exploration'
      ]
    },
    insights: {
      en: [
        '20% of customers generated 80% of revenue (Pareto principle confirmed)',
        'Identified high-value customer segments for targeted marketing',
        'Seasonal trends revealed optimal timing for promotional campaigns',
        'Product mix analysis led to inventory optimization recommendations'
      ],
      fr: [
        '20% des clients génèrent 80% du chiffre d\'affaires (principe de Pareto confirmé)',
        'Identification des segments clients à haute valeur pour le marketing ciblé',
        'Les tendances saisonnières révèlent le timing optimal pour les campagnes promotionnelles',
        'L\'analyse du mix produit a conduit à des recommandations d\'optimisation des stocks'
      ]
    }
  },
  {
    id: 'airport-authority',
    category: 'data-analysis',
    title: {
      en: 'Airport Authority Analysis',
      fr: 'Analyse de l\'autorité aéroportuaire'
    },
    shortDescription: {
      en: 'Analyzing airport operations for performance monitoring and strategic planning',
      fr: 'Analyse des opérations aéroportuaires pour le suivi de performance'
    },
    businessDescription: {
      en: 'This project focuses on analyzing airport operations data, including passenger traffic, flight movements, delays, and operational efficiency. The objective is to support performance monitoring and strategic planning in airport management.',
      fr: 'Analyse des données d\'une autorité aéroportuaire afin d\'évaluer le trafic, les retards et la performance opérationnelle pour améliorer la gestion aéroportuaire.'
    },
    businessProblem: {
      en: 'Airport authorities need real-time insights into operational efficiency, passenger flow, delay patterns, and resource utilization to optimize operations and enhance passenger experience.',
      fr: 'Les autorités aéroportuaires ont besoin d\'informations en temps réel sur l\'efficacité opérationnelle, le flux de passagers, les retards et l\'utilisation des ressources pour optimiser les opérations.'
    },
    dataset: {
      en: 'Airport operations data including flight schedules, passenger counts, delay records, gate utilization, and weather conditions. Dataset covers 12+ months of operations.',
      fr: 'Données d\'opérations aéroportuaires incluant les horaires de vol, comptages de passagers, enregistrements de retards, utilisation des portes et conditions météorologiques. 12+ mois d\'opérations.'
    },
    tools: ['Power BI', 'SQL', 'Python', 'Excel'],
    methodology: {
      en: [
        'Data consolidation from multiple airport systems',
        'Time-based analysis of passenger traffic patterns',
        'Delay cause analysis and categorization',
        'Resource utilization metrics and bottleneck identification',
        'Created operational dashboards for real-time monitoring'
      ],
      fr: [
        'Consolidation des données provenant de multiples systèmes aéroportuaires',
        'Analyse temporelle des modèles de trafic passagers',
        'Analyse et catégorisation des causes de retard',
        'Métriques d\'utilisation des ressources et identification des goulots d\'étranglement',
        'Création de tableaux de bord opérationnels pour le suivi en temps réel'
      ]
    },
    insights: {
      en: [
        'Peak hours analysis enabled optimized staff scheduling',
        'Identified weather as primary cause of 35% of delays',
        'Gate utilization analysis revealed optimization opportunities',
        'Passenger flow insights led to improved terminal layout recommendations'
      ],
      fr: [
        'L\'analyse des heures de pointe a permis l\'optimisation des plannings du personnel',
        'Identification de la météo comme cause principale de 35% des retards',
        'L\'analyse d\'utilisation des portes a révélé des opportunités d\'optimisation',
        'Les insights de flux passagers ont conduit à des recommandations d\'amélioration de la configuration du terminal'
      ]
    }
  },
  {
    id: 'facial-emotion',
    category: 'data-analysis',
    title: {
      en: 'Facial Emotion Recognition',
      fr: 'Reconnaissance des émotions faciales'
    },
    shortDescription: {
      en: 'AI-powered facial emotion classification using machine learning',
      fr: 'Classification des émotions faciales par IA et machine learning'
    },
    businessDescription: {
      en: 'A data science and AI project that applies machine learning and computer vision techniques to classify facial emotions from images, demonstrating practical use of AI in human-computer interaction.',
      fr: 'Projet de data science utilisant le machine learning et la vision par ordinateur pour reconnaître les émotions faciales à partir d\'images.'
    },
    businessProblem: {
      en: 'Understanding human emotions through facial expressions can enhance user experience in applications ranging from customer service to healthcare, requiring automated and accurate emotion detection systems.',
      fr: 'La compréhension des émotions humaines à travers les expressions faciales peut améliorer l\'expérience utilisateur dans des applications allant du service client aux soins de santé.'
    },
    dataset: {
      en: 'Public facial emotion dataset containing labeled images of human faces expressing various emotions (happy, sad, angry, surprised, neutral, etc.). Dataset: 15,000+ labeled images.',
      fr: 'Dataset public d\'émotions faciales contenant des images étiquetées de visages humains exprimant diverses émotions (joie, tristesse, colère, surprise, neutre, etc.). 15 000+ images.'
    },
    tools: ['Python', 'TensorFlow', 'Keras', 'OpenCV', 'NumPy', 'Pandas', 'Matplotlib'],
    methodology: {
      en: [
        'Image preprocessing and data augmentation techniques',
        'Exploratory analysis of emotion distribution in dataset',
        'Convolutional Neural Network (CNN) model development',
        'Model training with validation and hyperparameter tuning',
        'Performance evaluation using accuracy, precision, and recall metrics'
      ],
      fr: [
        'Prétraitement d\'images et techniques d\'augmentation de données',
        'Analyse exploratoire de la distribution des émotions dans le dataset',
        'Développement d\'un modèle de réseau neuronal convolutif (CNN)',
        'Entraînement du modèle avec validation et optimisation des hyperparamètres',
        'Évaluation de la performance avec métriques d\'exactitude, précision et rappel'
      ]
    },
    insights: {
      en: [
        'Achieved 75% accuracy in emotion classification across 7 emotion categories',
        'Happy and surprised emotions showed highest detection accuracy',
        'Model demonstrated practical applicability for real-time emotion detection',
        'Insights into facial features most indicative of specific emotions'
      ],
      fr: [
        'Atteinte de 75% de précision dans la classification des émotions sur 7 catégories',
        'Les émotions de joie et de surprise ont montré la plus haute précision de détection',
        'Le modèle a démontré une applicabilité pratique pour la détection d\'émotions en temps réel',
        'Insights sur les caractéristiques faciales les plus indicatives d\'émotions spécifiques'
      ]
    }
  },
  {
    id: 'skills-assessment',
    category: 'platform',
    title: {
      en: 'Online Technical Skills Assessment Platform',
      fr: 'Plateforme d\'évaluation des compétences techniques en ligne'
    },
    shortDescription: {
      en: 'AI-powered platform for objective technical skills evaluation',
      fr: 'Plateforme basée sur l\'IA pour l\'évaluation objective des compétences'
    },
    businessDescription: {
      en: 'An AI-powered platform designed to objectively evaluate technical skills through automated tests, intelligent analysis, and detailed reporting.',
      fr: 'Plateforme basée sur l\'IA permettant l\'évaluation objective des compétences techniques via des tests automatisés.'
    },
    businessProblem: {
      en: 'Recruiters and hiring managers need efficient, objective, and scalable solutions to assess candidate technical skills, reducing time-to-hire and improving hiring quality.',
      fr: 'Les recruteurs ont besoin de solutions efficaces, objectives et évolutives pour évaluer les compétences techniques des candidats, réduisant le délai d\'embauche et améliorant la qualité du recrutement.'
    },
    dataset: {
      en: 'Custom technical assessment questions database, candidate response data, and performance metrics. Built-in AI analysis for code evaluation.',
      fr: 'Base de données de questions d\'évaluation technique personnalisées, données de réponses des candidats et métriques de performance. Analyse IA intégrée pour l\'évaluation du code.'
    },
    tools: ['React', 'Node.js', 'Express.js', 'MongoDB', 'AI/ML Integration', 'TypeScript'],
    methodology: {
      en: [
        'Requirements analysis with recruitment stakeholders',
        'Full-stack development with React frontend and Node.js backend',
        'AI integration for automated code evaluation',
        'Real-time testing interface with secure environment',
        'Automated report generation with detailed analytics'
      ],
      fr: [
        'Analyse des besoins avec les parties prenantes du recrutement',
        'Développement full-stack avec frontend React et backend Node.js',
        'Intégration de l\'IA pour l\'évaluation automatisée du code',
        'Interface de test en temps réel avec environnement sécurisé',
        'Génération automatique de rapports avec analyses détaillées'
      ]
    },
    insights: {
      en: [
        'Reduced technical screening time by 60% for recruiters',
        'Provided standardized, bias-free evaluation framework',
        'Enabled data-driven hiring decisions with comprehensive reports',
        'Scalable solution supporting multiple programming languages'
      ],
      fr: [
        'Réduction de 60% du temps de screening technique pour les recruteurs',
        'Fourniture d\'un cadre d\'évaluation standardisé et sans biais',
        'Activation de décisions d\'embauche basées sur les données avec rapports complets',
        'Solution évolutive supportant plusieurs langages de programmation'
      ]
    }
  },
  {
    id: 'gym-management',
    category: 'platform',
    title: {
      en: 'Iron Body Mahdia Gym Management System',
      fr: 'Système de gestion pour la salle de sport Iron Body Mahdia'
    },
    shortDescription: {
      en: 'Digital management system for gym operations and memberships',
      fr: 'Système de gestion digitale pour les opérations de salle de sport'
    },
    businessDescription: {
      en: 'A management system developed to digitalize gym operations, including memberships, payments, and scheduling, improving operational efficiency.',
      fr: 'Système de gestion destiné à digitaliser les opérations d\'une salle de sport.'
    },
    businessProblem: {
      en: 'Traditional paper-based gym management was inefficient, leading to errors in membership tracking, payment processing, and scheduling. The gym needed a digital solution to streamline operations.',
      fr: 'La gestion traditionnelle sur papier de la salle de sport était inefficace, entraînant des erreurs dans le suivi des adhésions, le traitement des paiements et la planification.'
    },
    dataset: {
      en: 'Member profiles, membership plans, payment records, attendance logs, and class schedules. System manages 500+ active members.',
      fr: 'Profils de membres, plans d\'adhésion, enregistrements de paiements, journaux de présence et horaires de cours. Système gérant 500+ membres actifs.'
    },
    tools: ['React', 'Node.js', 'Express.js', 'MongoDB', 'JavaScript'],
    methodology: {
      en: [
        'Business requirements gathering with gym management',
        'Database design for members, payments, and schedules',
        'Frontend development with intuitive user interface',
        'Backend API development for secure data management',
        'Testing and deployment with staff training'
      ],
      fr: [
        'Collecte des besoins métier avec la direction de la salle de sport',
        'Conception de base de données pour membres, paiements et horaires',
        'Développement frontend avec interface utilisateur intuitive',
        'Développement d\'API backend pour gestion sécurisée des données',
        'Tests et déploiement avec formation du personnel'
      ]
    },
    insights: {
      en: [
        'Reduced administrative workload by 50%',
        'Eliminated payment tracking errors',
        'Improved member experience with self-service features',
        'Enabled data-driven insights into peak hours and class popularity'
      ],
      fr: [
        'Réduction de 50% de la charge de travail administrative',
        'Élimination des erreurs de suivi des paiements',
        'Amélioration de l\'expérience membre avec fonctionnalités en libre-service',
        'Activation d\'insights basés sur les données concernant les heures de pointe et la popularité des cours'
      ]
    }
  },
  {
    id: 'vvs-stock',
    category: 'platform',
    title: {
      en: 'VVS Stock Management System',
      fr: 'Système de gestion de stock VVS'
    },
    shortDescription: {
      en: 'Inventory management system for product tracking and logistics',
      fr: 'Système de gestion d\'inventaire pour le suivi des produits'
    },
    businessDescription: {
      en: 'An inventory management system designed to track products, manage stock levels, and optimize logistics processes.',
      fr: 'Système de gestion de stock permettant d\'optimiser le suivi des produits et les opérations logistiques.'
    },
    businessProblem: {
      en: 'VVS Company faced challenges with manual inventory tracking, leading to stock discrepancies, delayed order fulfillment, and inefficient logistics. A digital solution was needed to improve accuracy and efficiency.',
      fr: 'L\'entreprise VVS faisait face à des défis avec le suivi manuel des stocks, entraînant des écarts de stock, des retards dans l\'exécution des commandes et une logistique inefficace.'
    },
    dataset: {
      en: 'Product catalog, stock levels, supplier information, order history, and warehouse locations. System tracks 1000+ SKUs.',
      fr: 'Catalogue de produits, niveaux de stock, informations fournisseurs, historique des commandes et emplacements d\'entrepôt. Système suivant 1000+ références.'
    },
    tools: ['React', 'Node.js', 'Express.js', 'MongoDB', 'JavaScript'],
    methodology: {
      en: [
        'Analysis of existing inventory processes and pain points',
        'Database architecture design for products and transactions',
        'Development of stock tracking and alert system',
        'Order management and reporting modules',
        'Integration with existing business workflows'
      ],
      fr: [
        'Analyse des processus d\'inventaire existants et points de douleur',
        'Conception d\'architecture de base de données pour produits et transactions',
        'Développement de système de suivi de stock et d\'alertes',
        'Modules de gestion des commandes et de reporting',
        'Intégration avec les flux de travail métier existants'
      ]
    },
    insights: {
      en: [
        'Reduced stock discrepancies by 80%',
        'Automated low-stock alerts prevented out-of-stock situations',
        'Order fulfillment time reduced by 40%',
        'Comprehensive reporting enabled better purchasing decisions'
      ],
      fr: [
        'Réduction de 80% des écarts de stock',
        'Les alertes automatiques de stock bas ont prévenu les ruptures de stock',
        'Temps d\'exécution des commandes réduit de 40%',
        'Le reporting complet a permis de meilleures décisions d\'achat'
      ]
    }
  }
];
