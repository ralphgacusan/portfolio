// Each id is its page URL slug. Add essay sections to story and extra photos to images.
// See README.md for an example with paragraphs, alt text, and captions.

export const experience = [
  {
    id: "freelance-full-stack-engineer",
    longDescription: "I work as a freelance full-stack software engineer, developing web applications for clients. My focus is on the backend: designing APIs, structuring databases, and connecting application logic to responsive interfaces.",
    story: [
      {
        "heading": "From backend to interface",
        "paragraphs": [
          "Full-stack development brings together several layers of a product. My work covers the APIs that expose application features, the databases that store information, and the interfaces people use to interact with them.",
          "The focus is on making those layers work together as a complete application. Backend decisions need to support the interface, while the interface needs to make the underlying features clear and usable."
        ]
      },
      {
        "heading": "Engineering focus",
        "paragraphs": [
          "My broader development work includes FastAPI and PostgreSQL services, Laravel applications, authentication, and real-time communication. These are the areas that shape my backend-leaning approach to full-stack engineering.",
          "I am interested in work that connects sound technical foundations with practical use cases, from the data model through to the final user experience."
        ]
      }
    ],
    images: [],
    role: "Freelance Full-Stack Software Engineer",
    org: "Self-Employed",
    period: "January 2026 — Present",
    description: "Building full-stack web applications, with a focus on APIs, databases, and responsive interfaces.",
  },
];

export const education = [
  {
    id: "bs-information-technology",
    longDescription: "I am pursuing a B.S. in Information Technology at the Technological Institute of the Philippines, Quezon City, with an expected graduation in June 2027. My academic work spans software development, databases, and machine learning.",
    story: [
      {
        "heading": "A foundation in computing",
        "paragraphs": [
          "My degree provides the setting for exploring how applications are built, how data is organized, and how software can address practical problems. Backend development, databases, and machine learning are recurring areas across my coursework and projects.",
          "I have maintained Consistent Lister recognition from my first year, first semester through my third year, second semester. That recognition is part of my academic journey alongside the applications and technical projects in this portfolio."
        ]
      },
      {
        "heading": "Connecting study and projects",
        "paragraphs": [
          "The projects in this portfolio extend that learning into complete systems: web applications, backend APIs, a lecture digitization pipeline, and a household analysis and eligibility prediction project.",
          "Together, these projects connect application engineering with data work. They reflect my interest in understanding both how a system behaves and how the information inside it is structured and used."
        ]
      }
    ],
    images: [],
    role: "B.S. Information Technology",
    org: "Technological Institute of the Philippines, Quezon City",
    period: "August 2023 — June 2027",
    description: "Information Technology student exploring backend systems, databases, and machine learning.",
  },
];

export const achievements = [
  {
    id: "consistent-lister",
    longDescription: "Academic recognition spanning my first year, first semester through my third year, second semester at the Technological Institute of the Philippines, Quezon City.",
    story: [
      {
        "heading": "Sustained academic progress",
        "paragraphs": [
          "Consistent Lister recognition marks an ongoing part of my B.S. Information Technology studies. The period covers six semesters, from the beginning of my degree through the end of my third year.",
          "Rather than representing a single event, this achievement records academic consistency across different stages of the program."
        ]
      },
      {
        "heading": "Alongside the coursework",
        "paragraphs": [
          "My academic interests include backend development, databases, and machine learning. The projects in this portfolio show how those areas connect to practical software and data problems.",
          "The certificate shown here documents the recognition, while my education and project pages provide more context about the technical work alongside it."
        ]
      }
    ],
    images: [],
    title: "Consistent Lister",
    period: "1st Year, 1st Sem — 3rd Year, 2nd Sem",
    image: "/achievements/consistent-lister.jpg",
    imageAlt: "Consistent Lister certificate",
    description: "", // optional short caption
  },
  {
    id: "hack-it-up-2026",
    longDescription: "Finalist recognition at the Hack-it-UP Hackathon during UP SoCompSci Tech Week 2026, held on May 16, 2026.",
    story: [
      {
        "heading": "The event",
        "paragraphs": [
          "Hack-it-UP was part of UP SoCompSci Tech Week 2026. My participation resulted in finalist recognition, recorded here alongside the event photo.",
          "This achievement sits alongside my academic work and independent projects as another part of my software engineering journey."
        ]
      },
      {
        "heading": "What we built — FinSight",
        "paragraphs": [
          "FinSight is an offline-first mobile application designed to help Filipinos assess purchases before spending. It combines AI-powered affordability analysis, personalized financial profiles, camera scanning with OCR, and conversational guidance to show how a purchase could affect a user’s budget until payday. The project aims to make financial decision support more accessible, particularly for students, first-time workers, and low-income earners."
        ]
      }
    ],
    images: [],
    title: "Finalist — UP SoCompSci Tech Week 2026: Hack-it-UP Hackathon",
    period: "May 16, 2026",
    image: "/achievements/hack-it-up.jpg",
    imageAlt: "Hack-it-UP Hackathon finalist photo",
    description: "",
  },
  {
    id: "egovph-hackathon",
    longDescription: "Top 30 recognition at the eGovPH Hackathon, held on July 21–22, 2026. This page brings together the result and the event photo.",
    story: [
      {
        "heading": "The achievement",
        "paragraphs": [
          "My eGovPH Hackathon participation earned a place in the Top 30. The event took place over July 21–22, 2026.",
          "This result is one of the competition milestones featured in my portfolio, alongside finalist recognition at the Hack-it-UP Hackathon earlier that year."
        ]
      },
      {
        "heading": "What we proposed — eBuhay",
        "paragraphs": [
          "eBuhay is a proposed web-based organ donation and transplant coordination platform designed for integration with eGovPH. It brings together verified donor and recipient registration, hospital review, and transparent waitlisting, with blockchain-backed records for consent and auditability. The project aims to reduce fragmented paperwork and improve coordination between citizens, hospitals, and government services."
        ]
      }
    ],
    images: [],
    title: "Top 30 — eGovPH Hackathon",
    period: "July 21–22, 2026",
    image: "/achievements/egovph.jpg",
    imageAlt: "eGovPH Hackathon Top 30 photo",
    description: "",
  },
];

// Put badge images in /public/badges/ and paste your real Credly URLs.
// Leave verifyUrl out (or "") for certs that aren't on Credly.
export const certifications = [
  {
    id: "comptia-it-fundamentals",
    longDescription: "I earned the CompTIA IT Fundamentals (ITF+) certification on January 24, 2024. It is an early credential in my Information Technology journey, preceding the larger application and data projects in this portfolio.",
    story: [
      {
        "heading": "Building the foundation",
        "paragraphs": [
          "IT Fundamentals represents the foundational stage of my technical development. It sits alongside the early part of my B.S. Information Technology studies at the Technological Institute of the Philippines.",
          "A foundation in computing gives context to more specialized work. My later projects explore that progression through web applications, backend services, databases, and data analysis."
        ]
      },
      {
        "heading": "From fundamentals to practice",
        "paragraphs": [
          "Today, my portfolio includes FastAPI and PostgreSQL backends, Laravel applications, and Python data projects. This credential records an earlier milestone in that progression.",
          "The certificate image is included here as a record of the credential and its award date."
        ]
      }
    ],
    images: [],
    name: "CompTIA IT Fundamentals (ITF+)",
    date: "January 24, 2024",
    badge: "/badges/comptia-itf.png",
    verifyUrl: "",
  },
  {
    id: "practical-competency-it",
    longDescription: "I received Competent Level recognition in the Test of Practical Competency in IT on December 10, 2025. It is a separate milestone from my academic recognition and technology-specific certifications.",
    story: [
      {
        "heading": "The credential",
        "paragraphs": [
          "The Test of Practical Competency in IT records my result at the Competent Level. This page preserves the credential name, award date, and certificate image together.",
          "It forms part of a broader record of technical development that includes university study, independent projects, and professional certifications."
        ]
      },
      {
        "heading": "Alongside applied work",
        "paragraphs": [
          "My portfolio emphasizes practical implementation: building applications, organizing relational data, connecting APIs, and working with Python-based analysis.",
          "The project case studies provide the technical context for that work, including the roles, implementation choices, and challenges behind each system."
        ]
      }
    ],
    images: [],
    name: "Test of Practical Competency in IT (Competent Level)",
    date: "December 10, 2025",
    badge: "/badges/tpc-it.jpg",
    verifyUrl: "",
  },
  {
    id: "data-analysis-python",
    longDescription: "I completed Cognitive Class — Data Analysis with Python on March 9, 2026. This credential complements the Python and machine learning work presented in my portfolio.",
    story: [
      {
        "heading": "A focus on data",
        "paragraphs": [
          "Data analysis is a second thread in my work alongside application engineering. This credential records focused learning in Python-based analysis, with an issuer verification link available above.",
          "My interest is in the path from source data to a useful result: organizing information, preparing it for analysis, and understanding what the output means."
        ]
      },
      {
        "heading": "Related project work",
        "paragraphs": [
          "My Household Segmentation & KADIWA Eligibility project uses Python, Pandas, Scikit-learn, and NumPy to process more than 41,000 household records. It includes preprocessing, feature engineering, classification, and clustering.",
          "That project provides an example of my wider data work. Its case study covers the implementation and reported evaluation results in more detail."
        ]
      }
    ],
    images: [],
    name: "Cognitive Class — Data Analysis with Python",
    date: "March 9, 2026",
    badge: "/badges/cognitive-class-python.png",
    verifyUrl: "https://courses.cognitiveclass.ai/certificates/bfa944ef4e0b4e1088463d17cbaad383#",
  },
  {
    id: "sap-generative-ai-developer",
    longDescription: "I earned SAP Certified - SAP Generative AI Developer on September 17, 2026. The credential adds a generative AI milestone to my backend-leaning software engineering portfolio.",
    story: [
      {
        "heading": "The certification",
        "paragraphs": [
          "This SAP certification is part of my continued interest in AI and software development. The badge and public verification link document the credential and its award date.",
          "It appears here alongside my SAP Back-End Developer certification, providing a record of two related areas of professional development."
        ]
      },
      {
        "heading": "AI in the broader portfolio",
        "paragraphs": [
          "My wider application work includes integrating the Gemini AI API into the Nurtura backend. Other projects explore data analysis and machine learning in Python.",
          "Those projects provide practical context for my interest in AI: connecting application services and data workflows to features that support a larger system. They are separate from the certification itself."
        ]
      }
    ],
    images: [],
    name: "SAP Certified - SAP Generative AI Developer",
    date: "September 17, 2026",
    badge: "/badges/sap-generative-ai-developer.png",
    verifyUrl: "https://www.credly.com/badges/04655498-1099-423d-96a8-7d5a180dfb30/public_url",
  },
  {
    id: "sap-back-end-developer",
    longDescription: "I earned SAP Certified - Back-End Developer on October 30, 2026. Backend engineering is the main focus of my full-stack work, making this credential a relevant milestone in my development.",
    story: [
      {
        "heading": "The certification",
        "paragraphs": [
          "The SAP Back-End Developer credential forms part of my professional learning alongside university studies and project work. Its public badge can be verified through the issuer link above.",
          "It follows my SAP Generative AI Developer certification from September 2026, extending the certification record shown in this portfolio."
        ]
      },
      {
        "heading": "A backend-centered direction",
        "paragraphs": [
          "My application projects focus on APIs, relational databases, authentication, real-time communication, and deployment. FastAPI, PostgreSQL, Laravel, and MySQL appear across that work.",
          "The project case studies document those implementation choices directly. Together with this credential, they show the technical direction I am pursuing as a backend-leaning full-stack engineer."
        ]
      }
    ],
    images: [],
    name: "SAP Certified - Back-End Developer",
    date: "October 30, 2026",
    badge: "/badges/sap-back-end-developer.png",
    verifyUrl: "https://www.credly.com/badges/3f1133d6-24c9-429a-8be0-b62478c959e8/public_url",
  },
];