window.PORTFOLIO_DATA = {
  skillGroups: [
    {
      id: "languages",
      title: { bs: "Programski jezici", en: "Programming languages" },
      icon: "code-2",
      items: ["Java", "C#", "JavaScript", "SQL"],
    },
    {
      id: "frameworks",
      title: { bs: "Frameworks & biblioteke", en: "Frameworks & libraries" },
      icon: "blocks",
      items: ["Spring Boot", "React", "Node.js", "Express.js", "JavaFX"],
    },
    {
      id: "databases",
      title: { bs: "Baze podataka", en: "Databases" },
      icon: "database",
      items: ["MySQL", "MSSQL"],
    },
    {
      id: "tools",
      title: { bs: "Alati & metodologije", en: "Tools & methodologies" },
      icon: "git-branch",
      items: ["Git", "GitHub", "GitHub Actions", "Postman", "YouTrack", "Scrum"],
    },
  ],
  projects: [
    {
      id: "ai-shop",
      title: { bs: "AI Shop", en: "AI Shop" },
      category: { bs: "E-commerce", en: "E-commerce" },
      description: {
        bs: "Full-stack e-commerce web aplikacija sa integrisanim AI asistentom koji pomaže korisnicima pri pretrazi proizvoda i daje personalizovane preporuke.",
        en: "Full-stack e-commerce web application featuring an integrated AI assistant that helps users search products and receive tailored recommendations.",
      },
      highlights: {
        bs: ["Integrisani AI asistent za pretragu i preporuku artikala", "Kompletan tok kupovine: katalog, korpa i proces plaćanja", "Backend REST API arhitektura u Spring Bootu povezana s MSSQL bazom"],
        en: ["Integrated AI assistant for product search and recommendations", "End-to-end shopping flow: product catalog, cart, and checkout", "Spring Boot REST API backend integrated with an MSSQL database"],
      },
     
      repoUrl: "https://github.com/fatmir12/AI-shop",
      technologies: ["Java", "Spring Boot", "React", "JavaScript", "MSSQL"],
      cover: "photos/AI-shop/AI-Shop-pocetna.png",
      screenshots: [
        {
          src: "photos/AI-shop/AI-Shop-pocetna.png",
          name: { bs: "Početna stranica", en: "Home Page" },
        },
        {
          src: "photos/AI-shop/AI-shop-pocetna2.png",
          name: { bs: "Početna stranica — istaknuta ponuda", en: "Home Page — Featured Section" },
        },
        {
          src: "photos/AI-shop/Proizvodi.png",
          name: { bs: "Katalog proizvoda", en: "Products Catalog" },
        },
        {
          src: "photos/AI-shop/AI-Shop-assistant.png",
          name: { bs: "AI asistent za kupovinu", en: "AI Shopping Assistant" },
        },
        {
          src: "photos/AI-shop/Korpa.png",
          name: { bs: "Korpa", en: "Shopping Cart" },
        },
        {
          src: "photos/AI-shop/Plaćanje.png",
          name: { bs: "Plaćanje i narudžba", en: "Checkout & Payment" },
        },
      ],
    },
    {
      id: "ai-finance-manager",
      title: { bs: "AI Finance Manager", en: "AI Finance Manager" },
      category: { bs: "Lične finansije", en: "Personal finance" },
      description: {
        bs: "Web aplikacija za upravljanje ličnim finansijama, praćenje prihoda, rashoda i budžeta uz AI asistenta koji analizira potrošačke navike.",
        en: "Web application for personal finance management, tracking income, expenses, and budgets with an AI assistant that analyzes spending habits.",
      },
      highlights: {
        bs: ["AI finansijski asistent za analizu potrošnje i savjete za budžetiranje", "Upravljanje računima, transakcijama, ponavljajućim troškovima i ciljevima", "Vizuelni pregled finansijske statistike i sistema obavijesti"],
        en: ["AI financial assistant for spending insights and budgeting guidance", "Management of accounts, transactions, recurring expenses, and goals", "Visual dashboard for financial analytics and notification tracking"],
      },
      repoUrl: "https://github.com/fatmir12/ai-personal-finance-manager",
      technologies: ["Java", "Spring Boot", "React", "JavaScript", "MSSQL"],
      cover: "photos/Finance-manager/Pocetna1.png",
      screenshots: [
        {
          src: "photos/Finance-manager/Pocetna1.png",
          name: { bs: "Početna — pregled finansija", en: "Dashboard — Financial Overview" },
        },
        {
          src: "photos/Finance-manager/Pocetna2.png",
          name: { bs: "Početna — statistika i analitika", en: "Dashboard — Analytics" },
        },
        {
          src: "photos/Finance-manager/Transakcije.png",
          name: { bs: "Transakcije", en: "Transactions" },
        },
        {
          src: "photos/Finance-manager/Budzeti.png",
          name: { bs: "Budžeti", en: "Budgets" },
        },
        {
          src: "photos/Finance-manager/Ciljevi.png",
          name: { bs: "Finansijski ciljevi", en: "Financial Goals" },
        },
        {
          src: "photos/Finance-manager/Ponavljajuće.png",
          name: { bs: "Ponavljajuće transakcije", en: "Recurring Transactions" },
        },
        {
          src: "photos/Finance-manager/Racuni.png",
          name: { bs: "Računi", en: "Accounts" },
        },
        {
          src: "photos/Finance-manager/AI-assistent.png",
          name: { bs: "AI finansijski asistent", en: "AI Financial Assistant" },
        },
        {
          src: "photos/Finance-manager/Obavijesti.png",
          name: { bs: "Obavijesti", en: "Notifications" },
        },
      ],
    },
    {
      id: "ld-rental",
      title: { bs: "LD Rental", en: "LD Rental" },
      category: { bs: "Desktop aplikacija", en: "Desktop application" },
      role: { bs: "Team Lead & Scrum Master", en: "Team Lead & Scrum Master" },
      description: {
        bs: "Desktop aplikacija za upravljanje rent-a-car poslovanjem — evidencija voznog parka, klijenata, rezervacija i dnevnih operacija.",
        en: "Desktop management application for rent-a-car operations — handling vehicle fleet tracking, clients, reservations, and daily workflows.",
      },
      highlights: {
        bs: ["Vođenje razvojnog tima u ulozi Team Lead & Scrum Master (organizacija sprintova i zadataka)", "Održavanje automatizovanih CI/CD pipeline-a putem GitHub Actionsa", "Evidencija klijenata, vozila i rezervacija u JavaFX i MySQL okruženju"],
        en: ["Leading the development team as Team Lead & Scrum Master (sprint and task organization)", "Maintaining automated CI/CD pipelines using GitHub Actions", "Client, fleet, and reservation management built with JavaFX and MySQL"],
      },
      isPrivate: true,
      technologies: ["Java", "JavaFX", "MySQL", "GitHub Actions", "Scrum"],
      cover: "photos/LD-Rental/LD-Rental-vozila.png",
      screenshots: [
        {
          src: "photos/LD-Rental/LD-Rental-prijava.png?v=2",
          name: { bs: "Prijava u sistem", en: "System Login" },
        },
        {
          src: "photos/LD-Rental/LD-Rental-vozila.png",
          name: { bs: "Vozni park", en: "Vehicle Fleet" },
        },
        {
          src: "photos/LD-Rental/LD-Rental-rezervacije.png",
          name: { bs: "Aktivne rezervacije", en: "Active Reservations" },
        },
        {
          src: "photos/LD-Rental/LD-Rental-nova-rezervacija.png",
          name: { bs: "Nova rezervacija", en: "New Reservation" },
        },
        {
          src: "photos/LD-Rental/LD-Rental-historija.png",
          name: { bs: "Historija rezervacija", en: "Reservation History" },
        },
        {
          type: "progress",
          name: { bs: "Razvoj u toku", en: "In progress" },
        },
      ],
    },
  ],
};
