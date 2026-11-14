/* ============================================================
   EDIT THIS FILE ONLY.
   Content comes from your résumé and PROJECT_BRIEF.md.
   Keep company data, customer data and store names OFF this page
   unless your employer has given permission.
   ============================================================ */
const ME = {
  name: "Salman Faris A",
  role: "Trainee Engineer — C# · .NET · SQL Server",
  status: "Open to new opportunities",
  headline: "I build and fix full-stack features for retail POS systems — from SQL to screen.",
  lead: "Trainee engineer working on a retail POS and omnichannel platform. I develop and maintain REST APIs in C# and .NET, write SQL Server queries, build Angular screens, and track problems from the browser request down to the database. B.Tech in Artificial Intelligence and Data Science.",
  location: "Coimbatore, Tamil Nadu, India",
  email: "salmanfaris00785@gmail.com",
  github: "",                                   // intentionally empty — projects are in the company's private GitLab
  linkedin: "https://www.linkedin.com/in/salmanfaris-abdulhakkim",
  resume: "",                                   // add "resume.pdf" only if you remove your phone number from it first
  stats: [
    ["Oct 2025", "Started as Trainee Engineer"],
    ["B.Tech AI & DS", "SNS College of Engineering, 2021–2025"],
    ["C# · .NET · SQL", "Core working stack"],
    ["4 languages", "Tamil, English, Malayalam, Japanese"]
  ],
  projects: [
    {
      name: "Customer Age-Group & Gender Capture at POS Checkout",
      sub: "Full-stack feature · built and tested; UI redesigned after review",
      problem: "The business had no way to attach customer demographics to a sale at the till.",
      built: "A mandatory checkout popup (age group + gender) that travels through the existing invoice save path and is stored by the stored procedure inside the invoice transaction, so failed invoices leave no orphan rows. Later redesigned as a card-based layout.",
      result: "Data saves to the invoice-customer table after payment. Traced a null value in the request payload to the Angular layer and fixed it. Limits documented: corporate invoices, offline and some payment flows are not covered.",
      tech: ["Angular", "TypeScript", "ASP.NET Web API", "C#", "ADO.NET", "SQL Server", "Stored procedures"],
      image: "images/age-gender-popup.png",
      imageAlt: "Checkout popup with four age-group cards, Male and Female cards, and a green Confirm & Save button",
      imageCaption: "Screenshot of the feature I built (card-grid version, before the later gender-first layout change)."
    },
    {
      name: "OMNI–TAP Payment Reconciliation Report",
      sub: "Reporting & data reconciliation · Excel export",
      problem: "Finance needed to see payments missing on either side of a gateway-vs-system comparison, per store, in a readable workbook.",
      built: "A dynamic Sheet 3 driven by a TAP-Based / System-Based selector (Date, Store, Amount, Order No, Payment ID), a restructured multi-store Sheet 2 with grouped headers and borders, results shown only after Get, and a stored-procedure fix for blank invoice columns using OUTER APPLY on the invoice header.",
      result: "Sheet 3 confirmed correct in review. Diagnosed that invoice numbers were blank because the procedure read the wrong source table.",
      tech: ["Angular", "TypeScript", "SQL Server", "OUTER APPLY", "SheetJS (xlsx)", "ExcelJS"]
    },
    {
      name: "SKU Invoice Details Report — Invoice Totals & Live Fix",
      sub: "Reporting · SQL · API · UI",
      problem: "Users needed invoice-level totals beside SKU lines, and on the live system every search was rejected with a “0 days” limit.",
      built: "Joined the invoice header to the SKU query and validated it in SSMS; exposed the new fields through the API; hardened the Angular grid against empty or failed responses.",
      result: "Found the root cause of the live bug: a null-coalescing fallback (??) does not treat a stored 0 as missing. Fixed with Number(x) || 60. Confirmed working.",
      tech: ["SQL Server", "C#", "ADO.NET", "Angular", "TypeScript", "Browser DevTools"]
    },
    {
      name: "Brand-Wise Store Filtering",
      sub: "Filtering & data modelling · implemented",
      problem: "Stores needed to be grouped by brand so report users could narrow the store list.",
      built: "A brand-to-store mapping table, a Brand dropdown, and a parameterised DAL branch behind the existing store lookup, so current callers keep working unchanged. Included a re-runnable SQL load script.",
      result: "Store dropdown filters by brand and country. Reused the existing controller, BLL and DAL rather than adding new layers.",
      tech: ["SQL Server", "C#", "Parameterised queries", "Angular", "TypeScript"]
    },
    {
      name: "Prepaid Sales Report — Export Fix",
      sub: "Bug fix · Excel export",
      problem: "The Sales Employee Name column appeared in the Excel export but was empty, although the screen showed names.",
      built: "Found a case-sensitive property mismatch (employeename vs employeeName) and corrected it, then positioned the column to match the on-screen report.",
      result: "Names now export correctly.",
      tech: ["Angular", "TypeScript", "SheetJS (xlsx)"]
    }
  ],
  skills: {
    "Back end & data": ["C#", ".NET", "ASP.NET Web API", "REST APIs", "SQL Server (T-SQL)", "Stored procedures", "MySQL", "MongoDB"],
    "Front end": ["Angular", "TypeScript", "HTML", "CSS", "JavaScript"],
    "Data & Python": ["Python", "Pandas", "NumPy", "Matplotlib", "Tableau", "MS Excel", "Django", "Flask"],
    "Cloud & tools": ["AWS (IAM, EC2, S3, CloudShell)", "Boto3", "Postman", "SSMS", "Git (company GitLab)", "Browser DevTools"],
    "Languages": ["Tamil", "English", "Malayalam", "Japanese"]
  },
  experience: [
    { when: "Oct 2025 — Present",
      title: "Trainee Engineer · AsstenLabs",
      points: [
        "Develop and maintain REST APIs using C# and .NET.",
        "Work with SQL Server for database operations and query optimisation.",
        "Debug and fix backend issues in enterprise applications.",
        "Test APIs with Postman and collaborate with the development team.",
        "Provide technical support and troubleshooting for users and clients.",
        "Delivered full-stack POS features across Angular, Web API and SQL Server, including a checkout age/gender capture feature and reconciliation report improvements."
      ] },
    { when: "Jan 2024 — Feb 2024",
      title: "Data Analysis Intern · Cognifyz Technologies (Remote)",
      points: [
        "Created dashboards, reports and visualisations using real-world restaurant datasets.",
        "Cleaned, pre-processed and transformed data to improve analytical accuracy.",
        "Used visualisation and analytical tools to support data-driven decisions."
      ] },
    { when: "2021 — 2025",
      title: "B.Tech, Artificial Intelligence & Data Science · SNS College of Engineering",
      points: ["CGPA: 7.5 / 10"] }
  ],
  academic: [
    {
      name: "Eye Precaution with AI",
      points: [
        "AI-based eye-health monitor that analyses screen exposure, blink rate and prolonged device use to detect eye strain.",
        "Smart alerts and personalised recommendations for healthier screen habits.",
        "Real-time monitoring using computer vision and machine learning for posture correction and break reminders."
      ],
      tech: ["Python", "OpenCV", "MediaPipe", "TensorFlow/Keras", "Flask/Streamlit", "SQLite/MySQL"]
    },
    {
      name: "Real-Time Communication Translator",
      points: [
        "Converts speech to text and translates it into multiple languages instantly.",
        "Speech recognition and NLP techniques to improve multilingual accuracy and contextual translation."
      ],
      tech: ["Python", "SpeechRecognition", "NLP", "Deep Translator", "TensorFlow", "Flask/Streamlit"]
    },
    {
      name: "Meditron — AI-Powered Medical Chatbot",
      points: [
        "Predicts possible diseases from user symptoms using the Gemini API and machine learning.",
        "Interactive conversational interface suggesting treatments, precautions and health recommendations.",
        "Responsive Streamlit application."
      ],
      tech: ["Python", "Gemini API", "Streamlit", "Machine Learning", "NLP", "Pandas", "NumPy"]
    }
  ],
  certifications: [
    "Python Course — PREPINSTA",
    "AWS Educate: Introduction to Cloud 101 — Amazon Web Services (2024)",
    "Gen AI Study Jams — Google Developer Student Clubs"
  ],
  contactTitle: "Let’s talk.",
  contactText: "I’m looking for software roles working with C#, .NET, SQL Server and Angular. Email or LinkedIn is the fastest way to reach me."
};
