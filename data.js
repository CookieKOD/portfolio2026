/* ============================================================
   CONTENU DU PORTFOLIO — modifiez uniquement ce fichier
   pour mettre à jour textes, projets, compétences et liens.

   Le site est bilingue FR / EN (bouton en haut à droite).
   - window.PORTFOLIO.common  : ce qui ne change pas selon la langue
     (nom, identifiants, liens).
   - window.PORTFOLIO.fr / .en : tout le contenu traduit. Les deux
     objets ont exactement la même forme — pour ajouter un projet,
     ajoutez-le dans "fr" ET dans "en" (même ordre, même "icon",
     même "category").

   Chaque projet peut porter une icône (voir la liste ICON_IDS
   dans script.js) choisie pour illustrer son domaine.
   ============================================================ */
window.PORTFOLIO = {
  common: {
    name: "Marie A. A. Sène",
    handle: "CookieKOD",
    avatar: "https://github.com/cookieKOD.png",
    links: {
      github: "https://github.com/cookieKOD",
      linkedin: "https://www.linkedin.com/in/marie-a-a-sene-1b7309249/",
      email: "mariesene.tech@gmail.com",
      cv: "",    // ex. "/cv.pdf" — déposez le PDF à côté de index.html
    },
  },

  fr: {
    title: "Ingénieure IA & Big Data, AI Forward Deployed Engineer",
    location: "Dakar, Sénégal",
    pitch:
      "Du cadrage des besoins métier au déploiement et à la validation terrain : je conçois des solutions combinant développement logiciel, données et IA. Master Intelligence Artificielle & Big Data à l'ESP/UCAD, promotion 2026.",
    availability: "Ouverte aux stages et aux opportunités en ingénierie IA & data",

    // Texte défilant en haut du hero (police "Unbounded", décoratif).
    marquee: ["Ingénieure IA & Big Data", "Agents & RAG", "Computer Vision", "Data Engineering", "AI Forward Deployed Engineer", "Du cadrage au déploiement"],

    // Bloc "Disponibilités" affiché dans la carte du hero.
    disponibilite: {
      loc: "Dakar, Sénégal (GMT, UTC+0)",
      remote: "Télétravail, hybride ou présentiel",
      status: "Ouverte aux stages et à un premier poste d'ingénieure IA",
    },

    about: [
      "Je suis arrivée à l'IA par le génie logiciel : un DST puis une Licence en Génie Logiciel et Systèmes d'Information à l'ESP/UCAD, avant de me spécialiser en Master Intelligence Artificielle & Big Data. Cette base explique ma façon de travailler , je pense d'abord en systèmes et en données avant de penser en modèles.",
      "Sur chaque projet, je garde le même fil : comprendre le besoin métier avec les utilisateurs avant de coder, construire une solution qui tient en production (API, base de données, intégration), puis tester et ajuster avec de vrais retours de terrain. C'est ce que j'ai fait chez SENELEC et Sonatel sur des API d'entreprise, et c'est ce que j'applique aujourd'hui à l'IA appliquée à la santé.",
      "Mon dernier stage a porté sur KORAI, un assistant clinique qui combine vision par ordinateur et RAG médical pour les consultations ORL du CHU de Fann. En parallèle, j'approfondis les architectures multi-agents et le Model Context Protocol, pour construire des systèmes d'IA qui collaborent plutôt que de simples modèles isolés.",
      "À moyen terme, je veux évoluer vers des rôles d'ingénieure IA appliquée sur des produits à impact réel dans les domaines de la santé, de l'éducation, du secteur public , des entreprises tout en restant proche des utilisateurs finaux. Je suis ouverte au télétravail, à l'hybride ou au présentiel, au Sénégal comme à l'international.",
    ],

    // Catégories utilisées par les filtres au-dessus de la liste de projets.
    // L'id doit correspondre au champ "category" de chaque projet.
    categories: [
      { id: "agents-llm", label: "Agents & RAG" },
      { id: "ml-vision", label: "Machine learning & vision" },
      { id: "data-entreprise", label: "Data engineering & entreprise" },
      { id: "data-viz", label: "Data visualisation" },
    ],

    featured: {
      icon: "pulse",
      name: "KORAI",
      subtitle: "Assistant clinique IA pour les consultations ORL",
      context: "Mémoire de Master, DiCentre4AI × service ORL du CHU de Fann",
      summary:
        "Plateforme qui aide les médecins ORL à poser un pré-diagnostic à partir d'une image d'otoscopie et à interroger une base de connaissances médicales en français, avec des réponses sourcées et contrôlées contre l'hallucination.",
      points: [
        "Cadrage des besoins et analyse du workflow de consultation avec les professionnels ORL du CHU de Fann, avant toute conception technique.",
        "Solution combinant Computer Vision (classification d'images ORL, EfficientNet-B0 exporté en ONNX) et RAG multilingue (ChromaDB, Mistral Large), exposée via une API FastAPI et une interface React.",
        "Cycles de tests et de validation terrain avec les praticiens : collecte des retours, identification des écarts, amélioration itérative.",
        "Déploiement du prototype, documentation des procédures et accompagnement des utilisateurs finaux.",
      ],
      metrics: [
        { value: "97,8 %", label: "précision top-3 (vision)" },
        { value: "80,8 %", label: "F1 macro (vision)" },
        { value: "86,9 %", label: "pertinence des réponses (RAGAS)" },
        { value: "76,1 %", label: "fidélité aux sources (RAGAS)" },
      ],
      stack: ["Python", "FastAPI", "PyTorch", "ONNX Runtime", "LangChain", "ChromaDB", "Mistral", "React", "SQLite"],
      confidential: true,
      confidentialNote: "Projet réalisé en stage au Data Innovation Centre, en collaboration avec le service ORL du CHU de Fann. Le code et les données cliniques sont confidentiels.",
      publicPost: { label: "Voir la présentation par le Data Innovation Centre", url: "" },
      // repo: "https://github.com/cookieKOD/KORAI-chatbot",
      // demo: "https://korai-demo.vercel.app",
      // video: "https://youtu.be/XXXXXXXXXXX",
      // images: [{ src: "/captures/korai-chat.png", alt: "Interface de chat clinique de KORAI" }],
    },

    projects: [
       {
        icon: "doc",
        category: "agents-llm",
        name: "Assistant documentaire sur les rapports de la BCEAO",
        year: "2026",
        tags: ["rag", "llm", "nlp", "finance", "evaluation", "BCEAO", "UEMOA"],
        summary:
          "Chatbot RAG qui répond à des questions sur cinq rapports publics de la BCEAO et cite la page d'origine. Recherche hybride (mots-clés et embeddings) et refus de répondre sans source. Sur 20 questions de test, la bonne page figure dans les 5 premiers passages dans 85 % des cas, contre 70 % avec les mots-clés seuls. Projet personnel, sans lien officiel avec la BCEAO.",
        stack: ["Python", "RAG", "BM25", "Sentence Transformers", "Gemini", "Streamlit", "pytest"],
        repo: "https://github.com/cookieKOD/assistant-rapports-uemoa",
      },
      
      {
        icon: "agents",
        category: "agents-llm",
        name: "GridPilot : assistant multi-agents pour les incidents électriques",
        year: "2026",
        tags: ["agents", "llm", "cloud"],
        summary:
          "Projet final de la formation AI Agent Architect : conception d'une solution multi-agents orientée production sur Microsoft Foundry, après une série de labs sur la construction, la supervision, l'évaluation et le déploiement de workflows agentiques.",
        stack: ["Microsoft Foundry", "Azure AI", "Agents", "Python"],
        repo: "https://github.com/cookieKOD/gridpilot",
        video: "https://youtu.be/B3XeD6KyFmE",
        extra: { label: "Labs du hackathon", url: "https://github.com/cookieKOD/FrontierWeekHack-AI-Architect" },
      },
      {
        icon: "signature",
        category: "data-entreprise",
        name: "Collecte numérique de signatures et cachets",
        year: "2024",
        tags: ["api", "entreprise", "données"],
        summary:
          "Réalisé en stage chez SENELEC : API REST pour la collecte, le traitement et le stockage de signatures numériques, avec une base de données modélisée et optimisée, et une documentation Swagger/OpenAPI pour faciliter l'intégration et la maintenance par d'autres équipes.",
        stack: ["Express.js", "Node.js", "MySQL", "Swagger / OpenAPI"],
        confidential: true,
        
      },
      {
        icon: "network",
        category: "data-entreprise",
        name: "Suivi des KPI d'incidents réseau",
        year: "2023",
        tags: ["api", "entreprise", "données"],
        summary:
          "Réalisé en stage chez Sonatel : modélisation des données opérationnelles liées aux incidents réseau, aux équipements et aux délais d'intervention, puis API REST et interface Angular pour suivre les indicateurs clés auprès des équipes techniques.",
        stack: ["LoopBack 4", "Angular", "API REST", "SQL"],
        confidential: true,
        confidentialNote: "Projet réalisé en stage chez Sonatel. Code et données opérationnelles confidentiels.",
      },
      {
        icon: "flask",
        category: "agents-llm",
        name: "Banc d'évaluation d'un RAG médical",
        year: "2025",
        tags: ["rag", "llm", "evaluation"],
        summary:
          "Notebook de recherche reproductible sur Kaggle en deux phases : sélection du LLM générateur par métriques RAGAS et tests statistiques, puis comparaison de cinq architectures RAG de complexité croissante. Optimisé pour tenir dans les 20 Go de disque de Kaggle.",
        stack: ["Python", "RAGAS", "Qwen2.5-7B", "Hugging Face", "Kaggle"],
        confidential: true,
      },
      {
        icon: "funnel",
        category: "data-entreprise",
        name: "API de nettoyage de données",
        year: "2025",
        tags: ["big data", "data engineering", "api"],
        summary:
          "Service REST qui automatise la préparation de jeux de données CSV, JSON et XML : imputation des valeurs manquantes, suppression des valeurs aberrantes et des doublons, normalisation min-max. Livré avec une interface web pour téléverser un fichier et récupérer la version nettoyée.",
        stack: ["Scala", "Akka HTTP", "Spray JSON", "ScalaTest", "Bootstrap"],
        repo: "https://github.com/cookieKOD/API-nettoyage-de-donnees",
      },
      {
        icon: "shield",
        category: "ml-vision",
        name: "Détection de malwares",
        year: "2025",
        tags: ["machine learning", "cybersécurité"],
        summary:
          "Classifieur qui détermine si un exécutable Windows est malveillant à partir de caractéristiques statiques de sa structure PE. Arbre de décision optimisé par GridSearchCV, puis variante réseau de neurones TensorFlow, déployée dans une interface Streamlit.",
        stack: ["Python", "scikit-learn", "TensorFlow", "Streamlit", "pandas"],
        repo: "https://github.com/cookieKOD/MachineLearning",
        extra: { label: "Version Streamlit", url: "https://github.com/cookieKOD/MalwareDetection" },
      },
      {
        icon: "chart",
        category: "data-viz",
        name: "Tableau de bord des ventes en Afrique de l'Ouest",
        year: "2025",
        tags: ["data viz", "bi"],
        summary:
          "Rapport Power BI sur trois ans de ventes au Sénégal, au Mali et au Nigeria : préparation des données avec Power Query, mesures DAX pour le chiffre d'affaires, la marge brute et le taux de marge, comparaison de la rentabilité par pays.",
        stack: ["Power BI", "Power Query", "DAX", "Excel"],
        repo: "https://github.com/cookieKOD/PowerBI-projects",
      },
      {
        icon: "digit",
        category: "ml-vision",
        name: "Reconnaissance de chiffres manuscrits",
        year: "2024",
        tags: ["machine learning", "vision"],
        summary:
          "Modèle SVM entraîné sur des images de chiffres manuscrits, sérialisé puis servi par une petite application de démonstration pour tester la prédiction sur de nouvelles images.",
        stack: ["Python", "scikit-learn", "SVM"],
        repo: "https://github.com/cookieKOD/deep-learning",
      },
      {
        icon: "book",
        category: "data-entreprise",
        name: "Suivi de l'effectivité des enseignements",
        year: "2024",
        tags: ["bases de données"],
        summary:
          "Application de gestion des cahiers de texte pour vérifier que les heures de cours prévues sont réellement dispensées, avec modélisation UML complète (cas d'utilisation, classes, séquences) et base MySQL.",
        stack: ["Python", "MySQL", "UML"],
        repo: "https://github.com/cookieKOD/projetSGBD",
      },
    ],

    others: [
      { name: "Plateforme de discussion (PHP, XML/XSD)", url: "https://github.com/cookieKOD/Plateforme-de-Discussion" },
      { name: "Gestion de bibliothèque en Java (POO)", url: "https://github.com/cookieKOD/ProjetPOO" },
      { name: "Architecture MVC en PHP", url: "https://github.com/cookieKOD/Architecture-MVC" },
      { name: "Application mobile Cordova", url: "https://github.com/cookieKOD/Application-Mobile-Cordova" },
    ],

    skills: [
      { group: "Développement & intégration", items: ["Python", "Java", "JavaScript", "Node.js", "Express.js", "FastAPI", "LoopBack 4", "REST API", "HTTP/JSON", "Swagger / OpenAPI", "Git", "Docker"] },
      { group: "Données & bases de données", items: ["SQL", "MySQL", "MongoDB", "ETL", "Modélisation de données", "Power BI", "DAX", "Power Query", "pandas", "Excel avancé", "ERP", "CRM", "SIRH"] },
      { group: "Machine learning & vision", items: ["Machine Learning", "Deep Learning", "Computer Vision", "NLP", "scikit-learn", "ONNX", "EfficientNet"] },
      { group: "IA générative & RAG", items: ["LLM", "RAG", "Embeddings", "Recherche vectorielle", "Mistral", "LangChain", "ChromaDB"] },
      { group: "Cadrage, tests & déploiement", items: ["Analyse des besoins", "Intégration applicative", "Tests fonctionnels et d'intégration", "Validation utilisateur", "Documentation", "Accompagnement utilisateur"] },
    ],

    learning: ["Agentic AI", "Multi-Agent Systems", "Model Context Protocol (MCP)", "Microsoft Copilot Studio", "Azure AI Foundry", "Microsoft 365 Copilot", "Amazon Bedrock", "Amazon SageMaker AI"],

    education: [
      { when: "2024 – 2026", what: "Master Intelligence Artificielle & Big Data", where: "École Supérieure Polytechnique, UCAD, Dakar" },
      { when: "2023 – 2024", what: "Licence Génie Logiciel et Systèmes d'Information", where: "École Supérieure Polytechnique, UCAD, Dakar" },
      { when: "2021 – 2023", what: "Diplôme Supérieur de Technologie en informatique", where: "École Supérieure Polytechnique, UCAD, Dakar" },
    ],

    experience: [
      { when: "janv. – juin 2026", what: "Ingénieure Software & Data / IA, Data Innovation Centre", where: "Plateforme KORAI : cadrage des besoins, conception, tests terrain et déploiement avec le service ORL du CHU de Fann, sous la direction du Pr Mouhamadou Lamine Ba" },
      { when: "2024", what: "Stagiaire Développement logiciel & Data, SENELEC", where: "API REST (Express.js), base MySQL, documentation Swagger/OpenAPI pour la collecte de signatures numériques" },
      { when: "2023", what: "Stagiaire Data & Développement logiciel, Sonatel", where: "Modélisation de données d'incidents réseau, API REST (LoopBack 4) et interface Angular de suivi des KPI" },
    ],

    distinctions: [
      { name: "Data Engineering Competition — DataForge Africa (Zindi / FORCE-N)", note: "9ᵉ place sur 15 équipes, 2025" },
    ],

    certifications: [
      { name: "Deep Learning", by: "NVIDIA" },
      { name: "ML Foundations & Generative AI", by: "AWS" },
      { name: "AI Scientist Nanodegree", by: "Udacity" },
      { name: "Python Essentials", by: "Cisco" },
      { name: "AI Explorer", by: "Founderz" },
      { name: "AI Maker", by: "Founderz" },
      { name: "AI Architect", by: "Founderz" },
    ],

    contactNote: "Ouverte aux postes d'ingénieure IA, data scientist ou ML engineer, en présentiel, hybride ou à distance, et aux collaborations de recherche en IA appliquée à la santé.",
  },

  en: {
    title: "AI & Big Data Engineer, AI Forward Deployed Engineer",
    location: "Dakar, Senegal",
    pitch:
      "From scoping business needs to deployment and field validation: I build solutions that combine software engineering, data and AI. Master's in Artificial Intelligence & Big Data at ESP/UCAD, Class of 2026.",
    availability: "Open to internships and opportunities in AI & data engineering",

    marquee: ["AI & Big Data Engineer", "Agents & RAG", "Computer Vision", "Data Engineering", "AI Forward Deployed Engineer", "From scoping to deployment"],

    disponibilite: {
      loc: "Dakar, Senegal (GMT, UTC+0)",
      remote: "Remote, hybrid or on-site",
      status: "Open to internships and a first role as an AI engineer",
    },

    about: [
      "I came to AI through software engineering: a two-year technical degree (DST) followed by a Bachelor's in Software Engineering & Information Systems at ESP/UCAD, before specializing in a Master's in Artificial Intelligence & Big Data. That foundation shapes how I work — I think in systems and data first, models second.",
      "On every project I keep the same thread: understand the business need with real users before writing code, build something that actually holds up in production (API, database, integration), then test and adjust against real-world feedback. That's what I did at SENELEC and Sonatel on enterprise APIs, and it's what I bring to AI applied to healthcare today.",
      "My current work is KORAI, a clinical assistant that combines computer vision and medical RAG for ENT consultations at CHU de Fann. Alongside it, I'm going deeper into multi-agent architectures and the Model Context Protocol, to build AI systems that collaborate rather than operate as isolated models.",
      "In the medium term, I want to grow into applied AI engineering roles on products with real-world impact — healthcare, education, the public sector — while staying close to end users. I'm open to remote, hybrid or on-site work, in Senegal or internationally.",
    ],

    categories: [
      { id: "agents-llm", label: "Agents & RAG" },
      { id: "ml-vision", label: "Machine learning & vision" },
      { id: "data-entreprise", label: "Data engineering & enterprise" },
      { id: "data-viz", label: "Data visualization" },
    ],

    featured: {
      icon: "pulse",
      name: "KORAI ORL",
      subtitle: "AI clinical assistant for ENT consultations",
      context: "Master's thesis, DiCentre4AI × ENT service at CHU de Fann",
      summary:
        "A platform that helps ENT physicians reach a pre-diagnosis from an otoscopy image and query a French-language medical knowledge base, with sourced answers checked against hallucination.",
      points: [
        "Scoped the needs and analyzed the consultation workflow with ENT practitioners at CHU de Fann, before any technical design.",
        "A solution combining computer vision (ENT image classification, EfficientNet-B0 exported to ONNX) and multilingual RAG (ChromaDB, Mistral Large), exposed through a FastAPI backend and a React interface.",
        "Cycles of field testing and validation with practitioners: gathering feedback, identifying gaps, iterating.",
        "Deployed the prototype, documented the procedures, and supported end users.",
      ],
      metrics: [
        { value: "97.8%", label: "top-3 accuracy (vision)" },
        { value: "80.8%", label: "macro F1 (vision)" },
        { value: "86.9%", label: "answer relevance (RAGAS)" },
        { value: "76.1%", label: "faithfulness to sources (RAGAS)" },
      ],
      stack: ["Python", "FastAPI", "PyTorch", "ONNX Runtime", "LangChain", "ChromaDB", "Mistral", "React", "SQLite"],
      confidential: true,
      confidentialNote: "Carried out during an internship at the Data Innovation Centre, in partnership with the ENT service at CHU de Fann. The code and clinical data are confidential.",
      publicPost: { label: "See the presentation by the Data Innovation Centre", url: "" },
    },

    projects: [
      {
        icon: "agents",
        category: "agents-llm",
        name: "Multi-agent solution on Microsoft Foundry",
        year: "2026",
        tags: ["agents", "llm", "cloud"],
        summary:
          "Final project of the AI Agent Architect training: designing a production-oriented multi-agent solution on Microsoft Foundry, after a series of labs on building, monitoring, evaluating and deploying agentic workflows.",
        stack: ["Microsoft Foundry", "Azure AI", "Agents", "Python"],
        repo: "https://github.com/cookieKOD/Agent-Architect-Final-Project",
        extra: { label: "Hackathon labs", url: "https://github.com/cookieKOD/FrontierWeekHack-AI-Architect" },
      },
      {
        icon: "signature",
        category: "data-entreprise",
        name: "Digital collection of signatures and stamps",
        year: "2024",
        tags: ["api", "enterprise", "data"],
        summary:
          "Built during an internship at SENELEC: a REST API for collecting, processing and storing digital signatures, with a modeled and optimized database, and Swagger/OpenAPI documentation to ease integration and maintenance by other teams.",
        stack: ["Express.js", "Node.js", "MySQL", "Swagger / OpenAPI"],
        repo: "https://github.com/cookieKOD/SignAPI-project",
      },
      {
        icon: "network",
        category: "data-entreprise",
        name: "Network incident KPI tracking",
        year: "2023",
        tags: ["api", "enterprise", "data"],
        summary:
          "Built during an internship at Sonatel: modeled operational data on network incidents, equipment and response times, then a REST API and an Angular interface to track key indicators for technical teams.",
        stack: ["LoopBack 4", "Angular", "REST API", "SQL"],
        confidential: true,
        confidentialNote: "Carried out during an internship at Sonatel. Code and operational data are confidential.",
      },
      {
        icon: "flask",
        category: "agents-llm",
        name: "Medical RAG evaluation benchmark",
        year: "2025",
        tags: ["rag", "llm", "evaluation"],
        summary:
          "A reproducible research notebook on Kaggle in two phases: selecting the generator LLM via RAGAS metrics and statistical tests, then comparing five RAG architectures of increasing complexity. Optimized to fit Kaggle's 20 GB disk limit.",
        stack: ["Python", "RAGAS", "Qwen2.5-7B", "Hugging Face", "Kaggle"],
        confidential: true,
      },
      {
        icon: "funnel",
        category: "data-entreprise",
        name: "Data cleaning API",
        year: "2025",
        tags: ["big data", "data engineering", "api"],
        summary:
          "A REST service that automates the preparation of CSV, JSON and XML datasets: missing-value imputation, outlier and duplicate removal, min-max normalization. Shipped with a web interface to upload a file and retrieve the cleaned version.",
        stack: ["Scala", "Akka HTTP", "Spray JSON", "ScalaTest", "Bootstrap"],
        repo: "https://github.com/cookieKOD/API-nettoyage-de-donnees",
      },
      {
        icon: "shield",
        category: "ml-vision",
        name: "Malware detection",
        year: "2025",
        tags: ["machine learning", "cybersecurity"],
        summary:
          "A classifier that determines whether a Windows executable is malicious from static features of its PE structure. A decision tree tuned with GridSearchCV, then a TensorFlow neural-network variant, deployed in a Streamlit interface.",
        stack: ["Python", "scikit-learn", "TensorFlow", "Streamlit", "pandas"],
        repo: "https://github.com/cookieKOD/MachineLearning",
        extra: { label: "Streamlit version", url: "https://github.com/cookieKOD/MalwareDetection" },
      },
      {
        icon: "chart",
        category: "data-viz",
        name: "West Africa sales dashboard",
        year: "2025",
        tags: ["data viz", "bi"],
        summary:
          "A Power BI report on three years of sales across Senegal, Mali and Nigeria: data prep with Power Query, DAX measures for revenue, gross margin and margin rate, and a profitability comparison by country.",
        stack: ["Power BI", "Power Query", "DAX", "Excel"],
        repo: "https://github.com/cookieKOD/PowerBI-projects",
      },
      {
        icon: "digit",
        category: "ml-vision",
        name: "Handwritten digit recognition",
        year: "2024",
        tags: ["machine learning", "vision"],
        summary:
          "An SVM model trained on handwritten digit images, serialized and served through a small demo app to test predictions on new images.",
        stack: ["Python", "scikit-learn", "SVM"],
        repo: "https://github.com/cookieKOD/deep-learning",
      },
      {
        icon: "book",
        category: "data-entreprise",
        name: "Teaching coverage tracking",
        year: "2024",
        tags: ["databases"],
        summary:
          "A class-log management app to verify that scheduled teaching hours are actually delivered, with full UML modeling (use cases, classes, sequences) and a MySQL database.",
        stack: ["Python", "MySQL", "UML"],
        repo: "https://github.com/cookieKOD/projetSGBD",
      },
    ],

    others: [
      { name: "Discussion platform (PHP, XML/XSD)", url: "https://github.com/cookieKOD/Plateforme-de-Discussion" },
      { name: "Library management system in Java (OOP)", url: "https://github.com/cookieKOD/ProjetPOO" },
      { name: "MVC architecture in PHP", url: "https://github.com/cookieKOD/Architecture-MVC" },
      { name: "Cordova mobile application", url: "https://github.com/cookieKOD/Application-Mobile-Cordova" },
    ],

    skills: [
      { group: "Development & integration", items: ["Python", "Java", "JavaScript", "Node.js", "Express.js", "FastAPI", "LoopBack 4", "REST API", "HTTP/JSON", "Swagger / OpenAPI", "Git", "Docker"] },
      { group: "Data & databases", items: ["SQL", "MySQL", "MongoDB", "ETL", "Data modeling", "Power BI", "DAX", "Power Query", "pandas", "Advanced Excel", "ERP", "CRM", "HRIS"] },
      { group: "Machine learning & vision", items: ["Machine Learning", "Deep Learning", "Computer Vision", "NLP", "scikit-learn", "ONNX", "EfficientNet"] },
      { group: "Generative AI & RAG", items: ["LLM", "RAG", "Embeddings", "Vector search", "Mistral", "LangChain", "ChromaDB"] },
      { group: "Scoping, testing & deployment", items: ["Needs analysis", "Application integration", "Functional & integration testing", "User validation", "Documentation", "User support"] },
    ],

    learning: ["Agentic AI", "Multi-Agent Systems", "Model Context Protocol (MCP)", "Microsoft Copilot Studio", "Azure AI Foundry", "Microsoft 365 Copilot", "Amazon Bedrock", "Amazon SageMaker AI"],

    education: [
      { when: "2024 – 2026", what: "Master's in Artificial Intelligence & Big Data", where: "École Supérieure Polytechnique, UCAD, Dakar" },
      { when: "2023 – 2024", what: "Bachelor's in Software Engineering & Information Systems", where: "École Supérieure Polytechnique, UCAD, Dakar" },
      { when: "2021 – 2023", what: "Advanced Technical Diploma in Computer Science", where: "École Supérieure Polytechnique, UCAD, Dakar" },
    ],

    experience: [
      { when: "Jan. – June 2026", what: "Software & Data / AI Engineer, Data Innovation Centre", where: "KORAI platform: needs scoping, design, field testing and deployment with the ENT service at CHU de Fann, under the supervision of Pr Mouhamadou Lamine Ba" },
      { when: "2024", what: "Software Development & Data Intern, SENELEC", where: "REST API (Express.js), MySQL database, Swagger/OpenAPI documentation for digital signature collection" },
      { when: "2023", what: "Data & Software Development Intern, Sonatel", where: "Network incident data modeling, REST API (LoopBack 4) and Angular KPI tracking interface" },
    ],

    distinctions: [
      { name: "Data Engineering Competition — DataForge Africa (Zindi / FORCE-N)", note: "9th place out of 15 teams, 2025" },
    ],

    certifications: [
      { name: "Deep Learning", by: "NVIDIA" },
      { name: "ML Foundations & Generative AI", by: "AWS" },
      { name: "AI Scientist Nanodegree", by: "Udacity" },
      { name: "Python Essentials", by: "Cisco" },
      { name: "AI Explorer", by: "Founderz" },
      { name: "AI Maker", by: "Founderz" },
      { name: "AI Architect", by: "Founderz" },
    ],

    contactNote: "Open to roles as an AI engineer, data scientist or ML engineer — on-site, hybrid or remote — and to research collaborations in AI applied to healthcare.",
  },
};
