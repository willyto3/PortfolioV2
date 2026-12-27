export const en = {
  // Navigation
  nav: {
    nombre: 'Willy Corzo',
    items: [
      { label: 'Home', ruta: '/' },
      { label: 'Experience', ruta: '/experiencia' },
      { label: 'Education', ruta: '/estudios' },
      { label: 'Tools', ruta: '/herramientas' },
      { label: 'Projects', ruta: '/proyectos' },
    ],
    recorrido: {
      anterior: 'Previous',
      siguiente: 'Next',
      aria: 'Portfolio tour',
    },
    aria: {
      abrirMenu: 'Open menu',
      cerrarMenu: 'Close menu',
      menu: 'Menu',
      // They name the concrete action rather than a generic one, so a screen
      // reader also reveals which theme and language the page is in.
      temaAOscuro: 'Switch to dark mode',
      temaAClaro: 'Switch to light mode',
      idioma: 'Language',
      navegacion: 'Main navigation',
      saltarContenido: 'Skip to content',
      cargando: 'Loading',
    },
    // Each language is named in its own tongue, same in es.js and en.js
    idiomas: [
      { codigo: 'es', corto: 'ES', nombre: 'Español' },
      { codigo: 'en', corto: 'EN', nombre: 'English' },
    ],
  },

  // Per-route metadata. A SPA serves the same index.html on all five routes,
  // so without this all five would declare the home page's canonical and
  // Google would treat them as duplicates. Keys are the routes in nav.items.
  seo: {
    '/': {
      titulo: 'Willy Corzo | Measurement Lead | Chemical Engineer',
      descripcion:
        'Willy Corzo, Chemical Engineer with a Master\'s in Project Management: 18+ years in hydrocarbons, focused on measurement and custody transfer.',
    },
    '/experiencia': {
      titulo: 'Professional Experience | Willy Corzo',
      descripcion:
        'Over 18 years in hydrocarbons: measurement and custody transfer at Applus+, SGS, Intertek, OTI and Inspectorate, and data automation for Ecopetrol.',
    },
    '/estudios': {
      titulo: 'Education | Willy Corzo',
      descripcion:
        'Master\'s in Project Management (Universidad Isabel I), Chemical Engineering (Universidad del Atlántico) and technological specialization in ISO/IEC 17025.',
    },
    '/herramientas': {
      titulo: 'Tools & Technologies | Willy Corzo',
      descripcion:
        'Advanced Python and Power BI, Excel and VBA, SQL, Power Automate and web development with React, with years of experience and real uses of each tool.',
    },
    '/proyectos': {
      titulo: 'Projects | Willy Corzo',
      descripcion:
        'Software for hydrocarbon metrology and measurement: laboratory management, flow meter analysis, an API calculator and automation with Python and VBA.',
    },
  },

  // Home Page
  home: {
    saludo: 'Hi, my name is',
    nombre: 'Willy Corzo Lubo',
    altFoto: 'Photo of Willy Corzo',
    roles: [
      'Measurement and Fiscal Metering Lead',
      'Chemical Engineer',
      "Master's in Project Management",
      'ISO/IEC 17025 Specialist',
      'Automation and Data Intelligence',
      'Python and Power BI Developer',
    ],
    bio: [
      "Chemical Engineer with a Master's in Project Management and over 18 years in the hydrocarbon sector. I am currently Measurement Lead at Sabana Resources (through Applus+), working on measurement, fiscal metering and custody transfer under API MPMS, ASTM, ISO/IEC 17025 and Resolution 40236 of 2022 of the Colombian Ministry of Mines and Energy.",
      'I build the tools my work needs: calculation and balance programs for laboratory and inspection, Power BI control dashboards, and a laboratory metrology management system in Python, built with the help of AI. I automate from the problem, not from the technology.',
    ],
    cta: {
      experiencia: 'View experience',
      contactar: 'Get in touch',
      // The contact button opens WhatsApp in a new tab; announced in the
      // accessible name so it does not surprise screen reader users.
      contactarAria: 'Get in touch on WhatsApp (opens in a new tab)',
    },
    // Chips in two rows: the tools first, then what measurement recruiters
    // look for. The soft skills were dropped: the experience shows them
    // better than a chip.
    habilidades: [
      'Python',
      'SQL',
      'Power BI',
      'Excel-VBA',
      'Generative AI',
    ],
    medicion: [
      'API MPMS',
      'ISO/IEC 17025',
      'Custody transfer',
      'Fiscal metering',
      'Metrology',
    ],
  },

  // Experience Page
  experienciaUI: {
    titulo: 'Professional Experience',
    labels: {
      contratante: 'Employer',
      servicioPara: 'Client',
      logoCliente: 'Client logo',
    },
  },
  experiencia: [
    {
      imageLight: 'Applus.W.webp',
      imageDark: 'Applus.B.webp',
      alt: 'Applus corporate image - Measurement Lead',
      cargo: 'Measurement Lead',
      empresa: 'Applus+',
      cliente: 'Sabana Resources',
      clientImageLight: 'Sabana.W.webp',
      clientImageDark: 'Sabana.B.webp',
      clientAlt: 'Sabana Resources logo',
      fecha: 'February 2025 - Present',
      lugar: 'Bogotá D.C., Colombia',
      actividades: [
        'Perform fiscal measurement of hydrocarbon volumes and quality (light and heavy crudes) dispatched to third parties, ensuring metrological traceability at custody transfer points.',
        'Ensure calibration and verification of meters, tanks and laboratory equipment.',
        'Take part in metrological audits of measurement systems, verifying compliance with API MPMS and Resolution 40236 of 2022 of the Colombian Ministry of Mines and Energy, and handle the related claims.',
        'Coordinate inspections and improvement plans for measurement systems.',
        'Train staff.',
        'Analyze the physicochemical properties of production fluids and validate the uncertainty of the measurement process.',
        'Validate daily and monthly balances, analyzing volume and quality deviations.',
        'Manage third-party relations to ensure correct dispatch and certification of produced fluids.',
        'Prepare technical reports and dashboards for management follow-up of measurement.',
      ],
    },
    {
      imageLight: 'Copco.W.webp',
      imageDark: 'Copco.B.webp',
      alt: 'Copco corporate image - Semi-Senior Professional',
      cargo: 'Semi-Senior Professional – Automation and Data Intelligence',
      empresa: 'Copco',
      cliente: 'Ecopetrol S.A.',
      clientImageLight: 'Ecopetrol.W.webp',
      clientImageDark: 'Ecopetrol.B.webp',
      clientAlt: 'Ecopetrol logo',
      fecha: 'December 2023 - December 2024',
      lugar: 'Bogotá D.C., Colombia',
      actividades: [
        'Built the Energy and Gas Information Center dashboard to monitor production and self-consumption at refineries.',
        'Designed and implemented the RPA robots Robot JAVI and Robot CIEG and Power BI dashboards integrated with SQL Server and Power Automate for real-time monitoring of fuel and energy transport.',
        'Automated the Fuel Supply Module for operational follow-up.',
        'Modeled and analyzed fuel and energy transport data for demand forecasting and operating scenarios.',
        'Managed and optimized the Supply Chain Center SQL database, ensuring traceability and availability of operational data.',
        'Provided cross-functional support for the Programador Digital Prodigio tool across its 5 functional modules.',
      ],
    },
    {
      imageLight: 'SInmediatas.W.webp',
      imageDark: 'SInmediatas.B.webp',
      alt: 'Soluciones Inmediatas corporate image',
      cargo: 'Programmer – Integrator',
      empresa: 'Soluciones Inmediatas',
      cliente: 'Ecopetrol S.A.',
      clientImageLight: 'Ecopetrol.W.webp',
      clientImageDark: 'Ecopetrol.B.webp',
      clientAlt: 'Ecopetrol logo',
      fecha: 'August 2023 - November 2023',
      lugar: 'Bogotá D.C., Colombia',
      actividades: [
        'Developed automation modules to optimize supply and manage corporate databases.',
        'Implemented the Refined Scenarios dashboard to control and forecast operating scenarios.',
        'Developed the GIP Management dashboard to track management milestones and indicators.',
      ],
    },
    {
      imageLight: 'SGS.W.webp',
      imageDark: 'SGS.B.webp',
      alt: 'SGS corporate image',
      cargo: 'Professional Inspector',
      empresa: 'SGS Colombia',
      cliente: 'Cenit',
      fecha: 'July 2021 - July 2023',
      lugar: 'Apiay Station - Villavicencio, Meta',
      actividades: [
        'Performed fiscal measurement of crude and refined products at a high-volume station, with quality and quantity control of receipts and dispatches and reconciliation of volumetric balances, with loss control by calculating and analyzing volumes to identify possible measurement errors.',
        'Ran physicochemical analyses under ASTM and API MPMS to determine the properties that affect net volume (density, temperature, water and sediment).',
        'Implemented and maintained the ISO/IEC 17025:2017 management system with full metrological traceability, control of standards and calibrations.',
        'Developed the LabCal system in Excel VBA to automate physicochemical analyses, reducing manual error in volumetric settlement.',
      ],
    },
    {
      imageLight: 'Intertek.W.webp',
      imageDark: 'Intertek.B.webp',
      alt: 'Intertek corporate image',
      cargo: 'Contracts Administration Coordinator',
      empresa: 'Intertek Colombia',
      fecha: 'June 2019 - June 2021',
      lugar: 'Bogotá D.C., Colombia',
      actividades: [
        'Coordinated 6 hydrocarbon inspection contracts simultaneously, leading and training a team of up to 50 people.',
        'Managed the procurement of goods and services for the best quality/cost ratio within budget, with fiscal responsibility.',
        'Managed the budget process and operating cost control of the contracts.',
        'Prepared terms of reference and contract documentation for procuring goods and services.',
        'Carried out technical evaluations of suppliers and negotiated with them, tracking corporate performance indicators.',
        'Planned and carried out audits of hydrocarbon transport systems.',
        'Handled and responded to claims.',
        'Developed the Nómina program in Excel VBA for payroll control and overtime surcharge calculation.',
      ],
    },
    {
      imageLight: 'OTI.W.webp',
      imageDark: 'OTI.B.webp',
      alt: 'OTI corporate image',
      cargo: 'Hydrocarbon Inspector',
      empresa: 'OTI Colombia',
      fecha: 'February 2017 - June 2019',
      lugar: 'Rubiales CPF1 and CPF2 - Puerto Gaitán, Meta',
      actividades: [
        'Certified, analyzed and controlled crude quality and quantity at high-volume production facilities, in one of the highest-producing fields in the country.',
        'Implemented ISO/IEC 17025:2017 from scratch in the field measurement laboratory: procedures, records and metrological traceability.',
        'Developed the Analito software and the Balance program for physicochemical analysis calculations and production balances.',
      ],
    },
    {
      imageLight: 'BV.W.webp',
      imageDark: 'BV.B.webp',
      alt: 'Bureau Veritas corporate image',
      cargo: 'Inspector Analyst',
      empresa: 'Inspectorate Colombia Ltda. (Bureau Veritas group)',
      cliente: 'Ocensa',
      fecha: 'June 2008 - July 2016',
      lugar: 'Coveñas Terminal - Coveñas, Sucre',
      actividades: [
        'Performed fiscal measurement at an export terminal: static tank measurement, tank strapping, gross and net volume calculation and cargo certification at custody transfer.',
        'Inspected volumes on tankers under API MPMS and ISO, handling discrepancies between loaded and received volume.',
        'Prepared cargo certificates and export support documents, managing relations with clients, traders and third parties.',
        'Prepared daily and monthly operating reports on terminal receipts, storage and dispatches.',
      ],
    },
  ],

  // Education Page
  estudiosUI: {
    // Page heading
    titulo: 'Education & Training',
    labels: {
      tesis: 'Thesis',
      logros: 'Achievements',
    },
  },

  // Tools Page
  herramientasUI: {
    titulo: 'Tools & Technologies',
    anio: 'year',
    anios: 'years',
  },

  // Projects Page
  proyectosUI: {
    verProyecto: 'View project',
    // The link opens in a new tab; announced in the accessible name.
    verProyectoAria: 'View project (opens in a new tab)',
    titulo: 'Projects',
  },

  estudios: {
    tituloFormales: 'Academic Education',
    tituloCortos: 'Complementary Training',
    tituloIdiomas: 'Languages',
    idiomas: [
      { idioma: 'Spanish', nivel: 'Native' },
      { idioma: 'English', nivel: 'B2, upper intermediate' },
    ],
    tarjetas: [
      {
        institucion: 'Universidad Isabel I',
        fecha: 'Online, Spain - 2020',
        estudio: 'Project Management',
        fondo: 'isabel.W.png',
        fondoOscuro: 'isabel.B.webp',
        grado: "Master's Degree",
        tipo: 'formal',
        descripcion: 'Postgraduate program focused on project direction and management under the PMI framework, with emphasis on team leadership, strategic planning, and cost control in complex environments.',
        tesis: null,
      },
      {
        institucion: 'Universidad del Atlántico',
        fecha: 'Barranquilla - 2007',
        estudio: 'Chemical Engineering',
        fondo: 'ua.W.webp',
        fondoOscuro: 'ua.B.webp',
        grado: "Bachelor's Degree",
        tipo: 'formal',
        descripcion: 'Degree focused on the design and optimization of industrial processes, with a solid foundation in physical chemistry, thermodynamics, unit operations, and materials analysis applied to the hydrocarbons sector.',
        tesis: 'HEDA - Heat Exchanger Design Assistant: Excel-VBA spreadsheet for heat exchanger design',
        logros: [
          'Thesis graded Meritorious, with Meritorious Mention.',
          'Fourth place in the Caribbean Coast region in the ECAES exams (2005), with 114.7 points.',
        ],
      },
      {
        institucion: 'Servicio Nacional de Aprendizaje - SENA',
        fecha: 'Bogotá - 2018',
        estudio: 'Management of Testing and Calibration Laboratories - ISO/IEC 17025 Standard',
        fondo: 'sena.W.webp',
        fondoOscuro: 'sena.B.webp',
        grado: 'Technological Specialization',
        tipo: 'formal',
        descripcion: 'Specialization in implementing and managing quality systems for testing and calibration laboratories under the requirements of the NTC-ISO/IEC 17025 standard.',
        tesis: null,
      },
      {
        institucion: 'Udemy',
        fecha: 'Online - 2025',
        estudio: 'Python from Zero to Expert',
        fondo: 'udemy.W.webp',
        fondoOscuro: 'udemy.B.webp',
        grado: 'Course',
        tipo: 'corto',
        descripcion: 'Python programming course from the fundamentals to advanced topics.',
        habilidades: ['Python'],
        duracion: '86.5 hours',
      },
      {
        institucion: 'Udemy',
        fecha: 'Online - 2023',
        estudio: 'Power BI: BI and Financial Dashboards',
        fondo: 'udemy.W.webp',
        fondoOscuro: 'udemy.B.webp',
        grado: 'Course',
        tipo: 'corto',
        descripcion: 'Business intelligence course on building financial dashboards in Power BI.',
        habilidades: ['Power BI'],
        duracion: '27 hours',
      },
      {
        institucion: 'Udemy',
        fecha: 'Online - 2023',
        estudio: 'Frontend Web Developer',
        fondo: 'udemy.W.webp',
        fondoOscuro: 'udemy.B.webp',
        grado: 'Course',
        tipo: 'corto',
        descripcion: 'Frontend web development course.',
        habilidades: ['HTML', 'CSS', 'JavaScript'],
        duracion: '30.5 hours',
      },
      {
        institucion: 'Universidad del Norte - MinTIC',
        fecha: 'Barranquilla - 2021',
        estudio: 'Software Development',
        fondo: 'uninorte.W.webp',
        fondoOscuro: 'uninorte.B.webp',
        grado: 'Course',
        tipo: 'corto',
        descripcion: 'Training program in frontend web development with emphasis on modern web technologies and version control.',
        habilidades: ['HTML', 'CSS', 'JavaScript', 'Git', 'React'],
        duracion: '600 hours',
      },
      {
        institucion: 'Udemy',
        fecha: 'Online - 2021',
        estudio: 'Learn HTML from Scratch to Expert',
        fondo: 'udemy.W.webp',
        fondoOscuro: 'udemy.B.webp',
        grado: 'Course',
        tipo: 'corto',
        descripcion: 'HTML course from the fundamentals to an advanced level.',
        habilidades: ['HTML'],
        duracion: '6.5 hours',
      },
      {
        institucion: 'Servicio Nacional de Aprendizaje - SENA',
        fecha: '2017',
        estudio: 'Chemical Products Handling',
        fondo: 'sena.W.webp',
        fondoOscuro: 'sena.B.webp',
        grado: 'Course',
        tipo: 'corto',
        descripcion: 'Course on the safe handling of chemical products.',
        habilidades: ['Chemical products'],
        duracion: '40 hours',
      },
      {
        institucion: 'Servicio Nacional de Aprendizaje - SENA',
        fecha: '2016',
        estudio: 'English Dot Works 1 and 2',
        fondo: 'sena.W.webp',
        fondoOscuro: 'sena.B.webp',
        grado: 'Course',
        tipo: 'corto',
        descripcion: 'Two-level English training.',
        habilidades: ['English'],
        duracion: '120 hours',
      },
      {
        institucion: 'Servicio Nacional de Aprendizaje - SENA',
        fecha: '2016',
        estudio: 'ISO 9001 - Fundamentals of a Quality Management System',
        fondo: 'sena.W.webp',
        fondoOscuro: 'sena.B.webp',
        grado: 'Course',
        tipo: 'corto',
        descripcion: 'Fundamentals of quality management systems under the ISO 9001 standard.',
        habilidades: ['ISO 9001'],
        duracion: '40 hours',
      },
      {
        institucion: 'Servicio Nacional de Aprendizaje - SENA',
        fecha: 'Bogotá - 2016',
        estudio: 'Microsoft Excel Tools',
        fondo: 'sena.W.webp',
        fondoOscuro: 'sena.B.webp',
        grado: 'Course',
        tipo: 'corto',
        descripcion: 'Training in advanced Microsoft Excel usage, from data management and functions to automation with macros and VBA programming.',
        habilidades: ['Advanced Formulas', 'Pivot Tables', 'Macros', 'VBA', 'Power Query'],
        duracion: '40 hours',
      },
    ],
    herramientas: {
      items: [
        {
          titulo: 'Python',
          imagen: 'piton.webp',
          parrafo: 'Programming language used to automate operational processes and build calculation and analysis tools.',
          conocimiento: 'Advanced',
          anios: 3,
          categoria: 'Automation & Data',
          usos: [
            'Process automation with Robot JAVI and Robot CIEG.',
            'Laboratory metrology management system with FastAPI and over 1,500 pytest tests.',
            'Flow meter metrological analysis: calibration certificates and control charts with Pandas and NumPy.',
            'Digital tools for the Supply Chain Center operation.',
          ],
        },
        {
          titulo: 'Power BI',
          imagen: 'powerbi.svg',
          parrafo: 'Business Intelligence tool for building control dashboards and reports from operational data.',
          conocimiento: 'Advanced',
          anios: 3,
          categoria: 'Automation & Data',
          usos: [
            'Refined Scenarios and GIP Management dashboards.',
            'Energy and Gas Information Center.',
            'Technical reports for management follow-up.',
          ],
        },
        {
          titulo: 'Power Automate',
          imagen: 'powerautomate.svg',
          parrafo: 'Microsoft workflow automation platform, integrated with Power BI and SQL Server.',
          conocimiento: 'Intermediate',
          anios: 1,
          categoria: 'Automation & Data',
          usos: [
            'RPA robots Robot JAVI and Robot CIEG for monitoring fuel and energy transport.',
            'Automation of operational reports at Ecopetrol.',
          ],
        },
        {
          titulo: 'Generative AI',
          imagen: 'ia.svg',
          parrafo: 'I use AI assistants (Claude and Claude Code) to write code, review it, document and automate. I check everything the AI produces with tests before I use it.',
          conocimiento: 'Intermediate',
          anios: 1,
          categoria: 'Automation & Data',
          usos: [
            'Built a laboratory metrology management system with Claude Code: over 1,300 changes, each one backed by tests.',
            'Code quality and security reviews using my own rules for the AI.',
            'Drafting and formatting technical measurement documents.',
          ],
        },
        {
          titulo: 'SQL',
          imagen: 'sql.svg',
          parrafo: 'Standard language for querying, inserting, updating, and managing data in relational databases.',
          conocimiento: 'Intermediate',
          anios: 5,
          categoria: 'Databases',
          usos: [
            'Production data queries and analysis.',
            'Report generation from corporate databases.',
            'Data integration with Business Intelligence tools.',
          ],
        },
        {
          titulo: 'Excel',
          imagen: 'excel.webp',
          parrafo: 'Spreadsheet application for manipulating numerical and text data, with automation capabilities through macros and VBA.',
          conocimiento: 'Advanced',
          anios: 18,
          categoria: 'Office Suite',
          usos: [
            'Hydrocarbon production and measurement balances.',
            'Report automation with macros and VBA.',
            'Data analysis with pivot tables and Power Query.',
          ],
        },
        {
          titulo: 'Word',
          imagen: 'word.svg',
          parrafo: 'Word processor for creating, editing, and formatting professional documents with advanced writing tools.',
          conocimiento: 'Advanced',
          anios: 18,
          categoria: 'Office Suite',
          usos: [
            'Writing technical reports and inspection reports.',
            'Preparing operating procedures and manuals.',
            'Documenting contracts and commercial proposals.',
          ],
        },
        {
          titulo: 'HTML',
          imagen: 'html-5.png',
          parrafo: 'Markup language that defines the structure and meaning of web content.',
          conocimiento: 'Advanced',
          anios: 4,
          categoria: 'Web Development',
          usos: [
            'Semantic layout of web interfaces.',
            'Base structure of React applications.',
          ],
        },
        {
          titulo: 'CSS',
          imagen: 'css-3.webp',
          parrafo: 'Style language for defining the visual presentation of HTML documents.',
          conocimiento: 'Intermediate',
          anios: 3,
          categoria: 'Web Development',
          usos: [
            'Responsive and mobile-first design.',
            'Custom styles with Material UI.',
          ],
        },
        {
          titulo: 'JavaScript',
          imagen: 'js.webp',
          imagenOscura: 'js.B.webp',
          parrafo: 'Programming language that enables logic and interactivity in web applications.',
          conocimiento: 'Intermediate',
          anios: 3,
          categoria: 'Web Development',
          usos: [
            'Web application logic.',
            'REST API consumption.',
          ],
        },
        {
          titulo: 'React',
          imagen: 'atom.webp',
          imagenOscura: 'atom.B.webp',
          parrafo: 'JavaScript library for building user interfaces based on reusable components.',
          conocimiento: 'Intermediate',
          anios: 2,
          categoria: 'Web Development',
          usos: [
            'SPA application development.',
            'State management with Zustand.',
          ],
        },
        {
          titulo: 'Git & GitHub',
          imagen: 'github.svg',
          parrafo: 'Code hosting platform with Git version control for collaboration and deployment.',
          conocimiento: 'Intermediate',
          anios: 3,
          categoria: 'Web Development',
          usos: [
            'Project version control.',
            'Team collaboration and continuous deployment.',
          ],
        },
      ],
    },
  },

  // Projects Page
  proyectos: {
    items: [
      {
        nombre: 'Laboratory Metrology Management System',
        lugar: 'Sabana Resources',
        imagen: 'piton.webp',
        descripcion: 'In development: equipment calibration and metrological confirmation, alerts to calibration providers, water % and Karl Fischer factor calculation, and decision traceability with an audit log.',
        tecnologias: ['Python', 'FastAPI', 'JavaScript', 'pytest'],
        categoria: 'Metrology & Measurement',
      },
      {
        nombre: 'Flow Meter Metrological Analysis',
        lugar: 'Sabana Resources',
        imagen: 'piton.webp',
        descripcion: 'In development: automatic reading of PDF calibration certificates, Shewhart control charts of the meter factor and recalibration interval per OIML D 10, with automatic PDF reports.',
        tecnologias: ['Python', 'Pandas', 'NumPy', 'Matplotlib'],
        categoria: 'Metrology & Measurement',
      },
      {
        nombre: 'API Calculator',
        lugar: 'Personal project',
        imagen: 'calculadora-api.svg',
        descripcion: 'Web app for hydrocarbon measurement per API MPMS and ASTM: API gravity, density and volume correction factor (VCF) for crude oil, refined products and lubricating oils, plus tanks, meters, provers and unit conversions. In Spanish, English and Portuguese.',
        tecnologias: ['Rust', 'Dioxus', 'WebAssembly'],
        url: 'https://willyto3.github.io/calculadora-api/',
        categoria: 'Metrology & Measurement',
      },
      {
        nombre: 'LabCal, Balance, Analito and Nómina suite',
        lugar: 'Balance and Analito at OTI · LabCal at SGS · Nómina at Intertek',
        imagen: 'excel.webp',
        descripcion: 'Industrial calculation systems in Excel VBA for mass balances, quality certification, physicochemical analyses applied to measurement, and payroll control with surcharge calculation.',
        tecnologias: ['Excel', 'VBA'],
        categoria: 'Metrology & Measurement',
      },
      {
        nombre: 'Robot JAVI and Robot CIEG',
        lugar: 'Ecopetrol',
        imagen: 'powerautomate.svg',
        descripcion: 'Robots that automate data and operational reports for fuel transport and energy and gas monitoring.',
        tecnologias: ['Python', 'SQL', 'Power Automate', 'Power BI'],
        categoria: 'Automation & Engineering',
      },
      {
        nombre: 'HEDA – Heat Exchanger Design Assistant',
        lugar: 'Universidad del Atlántico',
        imagen: 'excel.webp',
        descripcion: 'Graduation project with Meritorious Mention: heat exchanger design simulator using mass and energy balances, thermal and hydraulic calculations, and process engineering criteria.',
        tecnologias: ['Excel', 'VBA'],
        categoria: 'Automation & Engineering',
      },
    ],
  },

  // 404 Page
  error404: {
    subtitulo: 'Page not found',
    descripcion:
      'The address you are looking for does not exist or has been moved. Head back home and keep exploring.',
    boton: 'Back to Home',
  },

  // Page that exists but could not be loaded
  errorPagina: {
    titulo: 'This page could not be loaded',
    descripcion:
      'Your connection may have dropped, or the site may have just been updated. Check your connection and try again.',
    boton: 'Try again',
  },

  // Contact
  contacto: {
    email: 'ing.willy.corzo@gmail.com',
    telefono: '+57 301 789 3883',
    whatsapp: 'https://api.whatsapp.com/send?phone=573017893883&text=Hi%2C%20Willy.%20I%20saw%20your%20website%20and%20I%27d%20like%20to%20know%20more%20about%20your%20r%C3%A9sum%C3%A9.',
    linkedin: 'https://www.linkedin.com/in/ing-quimico-willy-corzo/',
    github: 'https://github.com/willyto3',
  },

  // Footer
  footer: {
    aria: {
      telefono: 'Call phone number',
      email: 'Send email',
      // They open a new tab and say so, like every other external link
      linkedin: 'LinkedIn profile (opens in a new tab)',
      github: 'GitHub profile (opens in a new tab)',
      whatsapp: 'WhatsApp (opens in a new tab)',
    },
  },
}
