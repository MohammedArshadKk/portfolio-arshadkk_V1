export const profile = {
  name: "Mohammed Arshad KK",
  title: "Software Development Engineer",
  email: "arshadkk8590@gmail.com",
  phone: "+91 8590203732",
  github: "https://github.com/MohammedArshadKk",
  linkedin: "https://www.linkedin.com/in/arshad-kk1",
  leetcode: "https://leetcode.com/u/arshad_kk/",
  resume: "https://drive.google.com/file/d/1nMeiIhH0AeFVQD-IzkkxrOasLQdRK89M/view?usp=drive_link",
  intro: "I work backward from your goal, pinpoint the problem, then design and build the system end to end.",
  bio: "I’m Arshad, a software engineer driven by curiosity. I like to understand how people work, why they do things a certain way, and what could be simpler.",
  stack: "For the past two years, I’ve built software products end to end, from Flutter interfaces to Node.js APIs. I use PostgreSQL and MongoDB for data, WebSockets for real-time updates, and Docker to deploy on AWS.",
};

export const job = {
  title: "Software Developer",
  company: "Liquidlab Infosystems",
  period: "Jan 2025 – Present",
  focus: "Full-stack, backend and mobile development",
  highlights: [
    [
      "Payroll & accounting",
      "I built EAMS to automate about 60% of manual payroll and accounting work, including bank reconciliation and journal entries in Zoho Books.",
    ],
    [
      "E-commerce",
      "I cut PROTM’s home screen load time from 15–20 seconds to under 2 seconds for an app with over 100,000 users. I also built admin-controlled layouts and queued payment webhooks with Redis and BullMQ.",
    ],
    [
      "Airport & parking systems",
      "At Bengaluru International Airport, my Flutter app processed over 100 RFID tags per second to track trolleys. I also worked on parking gates and built a valet system with QR verification and push notifications.",
    ],
    [
      "Team collaboration",
      "I customized and hosted Mattermost for staff and clients. I added automated workflows, shared documentation, folder uploads and WebRTC calls.",
    ],
    [
      "Deployment & releases",
      "I automated deployments to AWS with Docker, Nginx and CI/CD pipelines, and managed releases on Google Play and the App Store.",
    ],
    [
      "Client projects",
      "I worked on projects for Bengaluru International Airport (BIAL), Lulu Group, Designa, Schneider Electric and PROTM.",
    ],
  ],
};

export const education = [
  [
    "B.S. in Data Science and Applications",
    "IIT Madras",
    "2026 – Present",
    "Online degree in progress.",
  ],
  [
    "Mobile Application Development using Flutter",
    "Brototype, Calicut",
    "Nov 2023 – Dec 2024",
    "A 12-month intensive programme in full-stack, mobile and backend engineering.",
  ],
];

export const services = [
  [
    "Backend engineering",
    "Build scalable backend services and APIs",
    "Design databases and optimize queries",
    "Secure accounts with role-based access",
    "Process payments and background jobs",
    "Build and integrate custom CRM software",
  ],
  [
    "Web & mobile apps",
    "Create web apps and dashboards",
    "Build cross-platform iOS and Android apps",
    "Integrate sign-in, payments and APIs",
    "Sync data and send push notifications",
    "Deliver over-the-air (OTA) app updates",
  ],
  [
    "Real-time systems & IoT",
    "Track assets and control access with RFID",
    "Connect mobile apps to Bluetooth devices",
    "Link POS terminals, scanners and printers",
    "Sync sales and customer data with CRMs",
    "Stream sensor data and trigger live alerts",
  ],
  [
    "Cloud & app releases",
    "Package services in Docker containers",
    "Deploy APIs and web apps to AWS",
    "Set up cloud storage and secure uploads",
    "Automate builds and releases with CI/CD",
    "Manage iOS and Android store releases",
  ],
];

export const capabilities = [
  [
    "Product engineering",
    "Identify what slows users down",
    "Define the product and prioritize features",
    "Design the system and its data flows",
    "Automate repetitive business tasks",
    "Build and launch the product end to end",
  ],
  ...services,
];

export const skillPages = [
  {
    title: "Languages & runtimes",
    icon: "code",
    description: "I use JavaScript for backend services, Dart for mobile apps and SQL to work with relational data.",
    groups: [
      ["Languages", ["JavaScript", "Dart", "SQL"]],
      ["Runtime", ["Node.js"]],
      ["Working knowledge", ["Go", "TypeScript", "Python"]],
    ],
  },
  {
    title: "Frameworks & platforms",
    icon: "devices",
    description: "I build native Android and iOS apps. I use MethodChannel to send RFID scans to Flutter.",
    groups: [
      ["Mobile development", ["Native Android", "Native iOS", "Flutter", "React Native"]],
      ["Flutter platform channels", ["MethodChannel", "Native APIs"]],
      ["Web & backend", ["Express.js", "React (working knowledge)"]],
    ],
  },
  {
    title: "CS & architecture",
    icon: "architecture",
    description: "I separate business rules from screens and storage so each can change independently.",
    groups: [
      ["Foundations", ["Data structures & algorithms", "Object-oriented programming"]],
      ["Application design", ["Clean Architecture", "MVVM", "MVC"]],
      ["Systems", ["Microservices", "REST APIs", "Server-driven UI"]],
    ],
  },
  {
    title: "Databases & caching",
    icon: "database",
    description: "I model data around how an app reads it, then tune slow queries and cache frequent requests.",
    groups: [
      ["Data storage", ["MongoDB", "Mongoose", "PostgreSQL", "Firebase", "Firestore"]],
      ["Caching & queues", ["Redis", "BullMQ"]],
      ["Performance", ["Indexing", "Query optimization"]],
    ],
  },
  {
    title: "Real-time systems",
    icon: "radio",
    description: "I connect devices to live dashboards and process RFID scans without blocking the interface.",
    groups: [
      ["Messaging", ["MQTT", "WebSockets", "WebRTC signaling", "Firebase Cloud Messaging"]],
      ["Device connectivity", ["Bluetooth Low Energy", "RFID"]],
      ["Parallel processing", ["Dart isolates"]],
    ],
  },
  {
    title: "Cloud, DevOps & releases",
    icon: "cloud",
    description: "I deploy backend services to AWS and manage Android and iOS releases.",
    groups: [
      ["Infrastructure", ["AWS EC2", "AWS S3", "Docker", "Nginx", "Linux"]],
      ["Delivery", ["Git", "CI/CD"]],
      ["App releases", ["Google Play", "Apple App Store"]],
    ],
  },
  {
    title: "Auth & integrations",
    icon: "auth",
    description: "I connect apps to sign-in providers, payment gateways and accounting software.",
    groups: [
      ["Authentication", ["JWT", "Azure AD (MSAL)", "Google Auth"]],
      ["Accounting", ["Zoho Books (OAuth 2.0)"]],
      ["Payments", ["Razorpay", "Cashfree"]],
    ],
  },
  {
    title: "AI tools",
    icon: "ai",
    description: "I use coding assistants to explore code, investigate bugs and review changes.",
    groups: [
      ["Coding agents", ["Claude Code", "Codex"]],
      ["Development environments", ["Antigravity", "Cursor"]],
    ],
  },
] as const;

export type Story = {
  slug: string;
  title: string;
  category: string;
  image: string;
  icon?: string;
  alt: string;
  summary: string;
  features?: string[];
  sections: [string, string][];
  tools?: string[];
  links?: [string, string][];
};

export const projects: Story[] = [
  {
    slug: "eams",
    title: "Employee management",
    category: "EAMS · Web & mobile",
    image: "eams-dashboard",
    alt: "EAMS concept showing a team attendance dashboard and a mobile app for clocking in, requesting leave and viewing payslips",
    summary:
      "I built EAMS, a web and mobile system that manages employee attendance, leave and salaries. It tracks daily check-ins and time off, calculates monthly pay and generates payslips.",
    features: [
      "Salary & payslips",
      "Attendance tracking",
      "Leave management",
      "Expense claims",
      "Loan applications",
      "Salary advances",
    ],
    tools: ["Flutter", "React", "Node.js", "Express", "MongoDB"],
    sections: [
      [
        "Project overview",
        "Employees use the mobile app to clock in and out at work sites, request leave, submit expense receipts and apply for loans or salary advances. Managers review attendance and approve requests on the web dashboard. HR uses those records to prepare payroll.",
      ],
      [
        "From approvals to payroll",
        "When an employee takes a salary advance, they can see which month’s pay will include the deduction. HR can review unpaid leave, reimbursements and loan instalments in each pay run. EAMS calculates provident fund, employee insurance and professional tax deductions.",
      ],
      [
        "Accounting and impact",
        "I integrated Zoho Books so the accounts team can reconcile bank payments and post journal entries without entering the same payment twice. Together, bank reconciliation, salary calculations and deduction reports automated about 60% of the team’s manual accounting and payroll work.",
      ],
      [
        "Connected tools",
        "Employees sign in with their work accounts through Microsoft Entra ID. Mattermost delivers attendance and leave request notifications, and ClickUp keeps project tasks in sync.",
      ],
    ],
  },
  {
    slug: "protm",
    title: "PROTM",
    category: "Store · Android & iOS",
    image: "protm-app",
    icon: "/images/protm-icon.png",
    alt: "PROTM storefront concept on a phone beside whey protein and creatine supplements",
    summary:
      "PROTM helps 100,000+ users shop for protein powders and workout supplements. At Liquidlab, I redesigned the app and cut load times for the home and product screens from 20 seconds to 1–2 seconds.",
    features: [
      "Mobile UI redesign",
      "Dynamic themes",
      "Faster product pages",
      "Payment integrations",
      "Order processing",
      "App & API releases",
    ],
    tools: ["Node.js", "Express", "MongoDB", "Redis", "BullMQ", "Cashfree", "Razorpay", "Flutter"],
    links: [
      ["Google Play", "https://play.google.com/store/apps/details?id=com.liquidlab.tmnutrition"],
      ["App Store", "https://apps.apple.com/in/app/protm/id1634352805"],
    ],
    sections: [
      [
        "My role at Liquidlab",
        "I joined the team working on PROTM’s existing Android and iOS apps. My work covered the Flutter storefront and the Node.js services behind the product catalog, checkout and order processing.",
      ],
      [
        "A flexible storefront",
        "I redesigned the interface across the app and built the backend controls for home screen layouts and themes. The team can now rearrange product sections and change the look of the store from the admin panel without shipping a new app version.",
      ],
      [
        "From 20 seconds to 1–2 seconds",
        "Shoppers sometimes waited up to 20 seconds for the home screen or a product page to load. I ran independent database queries in parallel and added MongoDB indexes. Both screens now load in 1–2 seconds.",
      ],
      [
        "Payments and orders",
        "I integrated Cashfree and Razorpay and redesigned the order processing queues using BullMQ and Redis. The backend handles payment webhooks in the background so a repeated payment notification won’t create a second order.",
      ],
      [
        "Releases and deployments",
        "I managed Android releases on Google Play, iOS releases on the App Store and production deployments for the backend services.",
      ],
    ],
  },
  {
    slug: "trolley-inventory",
    title: "Airport trolley tracking",
    category: "TIMS · BIAL",
    image: "tims-rfid",
    alt: "TIMS concept showing a rugged Chainway handheld RFID reader in front of airport luggage trolleys",
    summary:
      "A Flutter app for Chainway handheld RFID readers at Bengaluru International Airport, decoding 100+ tags per second to track trolleys across terminals.",
    features: [
      "100+ tags / sec",
      "Missing trolley finder",
      "Maintenance scanning",
      "Terminal counts",
      "Targeted trolley search",
      "Cross-terminal alerts",
    ],
    tools: [
      "Flutter",
      "Dart",
      "BLoC/Cubit",
      "Dart isolates",
      "HashMaps",
      "MethodChannel",
      "Chainway RFID",
    ],
    sections: [
      [
        "Project overview",
        "Built at Liquidlab Infosystems for Bengaluru International Airport (BIAL), the Trolley Inventory Management System (TIMS) tracks luggage trolleys using RFID tags. I worked on the application side, building the Flutter reader app for Chainway Android handheld UHF RFID readers.",
      ],
      [
        "Core features",
        "Airport teams use the handheld app to count trolleys across terminals and zones, locate missing units, search for a specific list of trolleys, scan equipment for maintenance and detect trolleys that moved between terminals. A native MethodChannel bridge connects the Chainway reader’s physical trigger controls directly to the Flutter app.",
      ],
      [
        "Handling 100+ tags per second",
        "High-speed RFID sweeps pick up the same tag repeatedly within milliseconds. To keep counts and search results accurate at more than 100 tags per second, I used HashMaps to deduplicate incoming tag reads in real time while keeping the interface responsive.",
      ],
      [
        "Isolates & package optimization",
        "To avoid blocking the main UI thread during heavy tag streams, I moved background JSON encoding and decoding into Dart isolates. I also optimized and reused the underlying package code—especially for searching specific lists of trolleys—keeping lookups fast and overhead low.",
      ],
    ],
  },
  {
    slug: "smart-parking",
    title: "Parking management",
    category: "PMS · Entry & exit system",
    image: "pms-parking",
    alt: "PMS concept showing a Windows exit billing POS terminal with receipt printer, cash drawer and entry monitoring app beside a modern parking barrier",
    summary:
      "A parking entry-exit product built across a Node.js backend, a Flutter entry monitoring app and a Flutter Windows exit POS system.",
    features: [
      "Entry monitoring app",
      "Windows exit POS",
      "ANPR camera flow",
      "Printer & cash drawer",
      "NFC & feedback display",
      "WebRTC intercom calls",
    ],
    tools: [
      "Node.js",
      "Express",
      "MongoDB",
      "Flutter",
      "Flutter Windows",
      "ANPR",
      "WebRTC",
      "NFC",
      "Thermal Printer",
    ],
    sections: [
      [
        "Project overview",
        "PMS is an entry and exit management system designed for any parking lot, covering vehicle entry monitoring, automated plate recognition, tariff billing and exit operations. I worked across the Node.js backend, the mobile monitoring app and the Windows exit POS devices.",
      ],
      [
        "Backend & automated ANPR flow",
        "I built and optimized the Node.js, Express and MongoDB backend handling parking entry and exit workflows. This included automatic ANPR camera integration so vehicle plate reads flow directly through entry logging, session tracking and exit verification.",
      ],
      [
        "Entry monitoring & Windows exit POS",
        "I developed the Flutter entry-mode monitoring app alongside the Flutter Windows desktop application for exit POS billing devices. The POS handles tariff payments, real-time statistics, thermal receipt printing and automatic cash drawer opening on cash payments. I also implemented NFC tag reader configuration and customer feedback display configuration.",
      ],
      [
        "WebRTC intercom for exits",
        "As part of the core PMS product solution, I implemented the WebRTC signaling server and voice intercom calling so operators can assist drivers and resolve issues at parking exits in real time.",
      ],
    ],
  },
  {
    slug: "mattermost",
    title: "Team collaboration",
    category: "Customized Mattermost",
    image: "mattermost-platform",
    alt: "Customized Mattermost collaboration platform shown across a laptop workspace with workflows and documentation canvas and a mobile WebRTC call screen",
    summary:
      "I customized and self-hosted a Mattermost fork for internal teams and clients, extending the Go backend, React web client and React Native mobile app.",
    features: [
      "Dockerized microservices",
      "Workflow engine",
      "Documentation canvas",
      "Folder-wise uploads",
      "Guest access control",
      "WebRTC voice & video",
    ],
    tools: [
      "Go",
      "React",
      "React Native",
      "PostgreSQL",
      "SQL",
      "Docker",
      "CI/CD",
      "WebRTC",
      "Microservices",
    ],
    sections: [
      [
        "Project overview",
        "To give internal teams and clients a self-hosted workspace under our own control, I customized a Mattermost fork across the Go backend, React web client and React Native mobile app.",
      ],
      [
        "Microservices & deployment",
        "I deployed chat, calling and notification services as Dockerized microservices backed by PostgreSQL. Automated CI/CD pipelines handle updates, while restricted guest access keeps client conversations separated from internal channels.",
      ],
      [
        "Workflows, canvas & file sharing",
        "I built a PostgreSQL-backed workflow engine that triggers actions from schedules and keywords. I also added a documentation canvas and folder-wise file and image uploads so teams can organize project material across web and mobile.",
      ],
      [
        "Mobile & WebRTC calling",
        "I integrated the React Native app with the self-hosted backend and added WebRTC voice and video calling so teams can move from chat directly into live calls.",
      ],
    ],
  },
  {
    slug: "rfid-parking",
    title: "Vehicle direction detection",
    category: "RFID parking",
    image: "rfid-direction",
    alt: "A sleek vehicle approaching an automated parking barrier under a UHF RFID panel antenna emitting directional signal arcs",
    summary:
      "A Node.js and Express backend using an RSSI sliding-window algorithm to distinguish entering vehicles from reversing ones and prevent false barrier openings.",
    features: [
      "UHF RFID streaming",
      "RSSI sliding window",
      "Entry vs reverse check",
      "Timeout handling",
      "Duplicate prevention",
      "Reliable gate control",
    ],
    tools: ["Node.js", "Express", "MongoDB", "UHF RFID", "RSSI", "Sliding window algorithm"],
    sections: [
      [
        "Project overview",
        "Standard RFID gate setups struggle when a vehicle pauses near the antenna or reverses away from the lane. I built a Node.js and Express backend that determines movement direction from live UHF RFID signal streams before allowing a gate event.",
      ],
      [
        "Sliding-window direction analysis",
        "I implemented an RSSI sliding-window algorithm that evaluates how signal strength changes across consecutive reads. Rising and falling patterns let the backend distinguish vehicles moving forward into the lane from those backing away, preventing false barrier openings.",
      ],
      [
        "Edge cases & duplicate prevention",
        "Vehicles idling inside the antenna zone generate repeated tag reads. I handled stream timeouts and read-sequence edge cases to keep lane state accurate and prevent duplicate records from landing in MongoDB.",
      ],
    ],
  },
  {
    slug: "valet-parking",
    title: "Valet parking",
    category: "VPMS · Mobile apps",
    image: "vpms-valet",
    alt: "Customer and valet mobile apps displaying a verified QR valet pass, four-side vehicle handover checklist and a car key fob",
    summary:
      "A full-stack valet platform with Flutter customer and valet apps on Android and iOS, unified by a single REST API with QR verification and live return tracking.",
    features: [
      "Customer & valet apps",
      "Google & JWT auth",
      "QR vehicle handover",
      "4-side condition photos",
      "Return request broadcast",
      "ETA & FCM alerts",
    ],
    tools: [
      "Node.js",
      "Express",
      "MongoDB",
      "Flutter",
      "Google Auth",
      "JWT",
      "QR codes",
      "Firebase FCM",
    ],
    sections: [
      [
        "Project overview",
        "The Valet Parking Management System (VPMS) replaces paper valet tickets with dedicated customer and valet Flutter apps on Android and iOS, powered by a Node.js, Express and MongoDB backend.",
      ],
      [
        "Unified API & role-based auth",
        "Both apps connect through a single REST API with separate authentication flows—Google Auth for customers and JWT authentication for valets. Each customer account can register and manage multiple vehicles.",
      ],
      [
        "QR verification & condition photos",
        "I generated a unique, server-verified QR code for every vehicle check-in. Each handover record links to four-side vehicle condition photos and key photos captured at both drop-off and handover for clear accountability.",
      ],
      [
        "Status flow, returns & notifications",
        "I modeled the full vehicle lifecycle as a status state flow from verification through handover. When a driver requests their car back, the backend broadcasts the request to available valets—the first valet to accept claims the job, with ETA tracking and Firebase Cloud Messaging (FCM) push notifications keeping the customer updated.",
      ],
    ],
  },
  {
    slug: "hub-and-spoke",
    title: "Hub & Spoke",
    category: "Schneider Electric · Supply chain",
    image: "hub-spoke",
    alt: "An industrial thermal label printer dispensing a QR label beside a handheld scanner and tablet showing Hub dispatch and Spoke assembly tracking",
    summary:
      "Two Flutter QR tracking apps for Schneider Electric linking central warehouse dispatch with remote site assembly across switchboards and enclosures.",
    features: [
      "Central Hub packing",
      "Remote Spoke assembly",
      "QR label generation",
      "Zebra ZPL over TCP/IP",
      "Sunmi scanner support",
      "Part & CR lookup",
    ],
    tools: ["Flutter", "Dart", "Provider", "REST APIs", "Zebra ZSDK", "ZPL over TCP/IP", "Sunmi"],
    sections: [
      [
        "Project overview",
        "Built for Schneider Electric’s supply chain operations, Hub & Spoke is a two-app QR tracking system built with Flutter, Dart, Provider and REST APIs. It keeps central warehouse dispatches connected with assembly teams working at remote sites.",
      ],
      [
        "Two-app supply chain workflow",
        "The Hub app handles warehouse packing, QR label generation and dispatch tracking. The Spoke app supports remote site assembly across switchboards, enclosures and Circuit References (CRs), giving teams clear traceability from warehouse floor to site installation.",
      ],
      [
        "Hardware scanning & label printing",
        "I improved hardware QR scanning and thermal label printing workflows using Zebra ZSDK (ZPL over TCP/IP) as well as Sunmi printers and scanners, making field scanning and label output faster and more dependable.",
      ],
      [
        "Reliability across devices",
        "I refined session handling, part and CR lookup screens, and overall stability so both apps run reliably across the phones and tablets used on warehouse floors and assembly sites.",
      ],
    ],
  },
];

export const plugin = {
  slug: "msal-auth",
  title: "msal_auth_plugin",
  category: "Open source · v1.0.2",
  image: "msal",
  alt: "Flutter connected to Microsoft Entra ID",
  summary:
    "I built this open-source plugin so Flutter developers can add single-tenant Microsoft Entra ID (Azure AD) sign-in to Android and iOS apps.",
  tools: ["Flutter", "Microsoft Entra ID", "MSAL", "Android", "iOS"],
  links: [["View on pub.dev", "https://pub.dev/packages/msal_auth_plugin"]],
  sections: [
    [
      "One organization, two platforms",
      "For an internal app, developers can configure sign-in for one organization’s Microsoft Entra tenant. The plugin gives Flutter apps a shared Dart API backed by the native Microsoft Authentication Library (MSAL) on Android and iOS.",
    ],
    [
      "Sign in once, stay connected",
      "The plugin supports one account at a time. Developers can sign users in through Microsoft Authenticator, a browser or an in-app web view. When users return, the app can request a token silently and prompt for sign-in only when needed.",
    ],
  ],
} satisfies Story;

export const posts: Story[] = [
  {
    slug: "protm-home-screen",
    title: "From 15–20 seconds to under two",
    category: "PROTM · API performance",
    image: "stride",
    alt: "A runner in motion",
    summary: "Two changes to the PROTM home screen API cut load time by roughly 90%.",
    sections: [
      [
        "The starting point",
        "The home screen took 15–20 seconds to load. I worked on both the Flutter app and the Node.js backend of a supplements store serving over 100,000 users.",
      ],
      [
        "Independent queries",
        "I ran independent database queries in parallel so they could finish without waiting for one another. I also added MongoDB indexes. Together, these changes brought load time below two seconds.",
      ],
    ],
    links: [["Explore PROTM", "/projects/protm"]],
  },
  {
    slug: "rfid-tag-streams",
    title: "Reading 100+ RFID tags per second",
    category: "BIAL · Flutter",
    image: "airport",
    alt: "Luggage trolleys at an airport",
    summary:
      "How I kept the trolley inventory app responsive while a handheld reader streamed tag data.",
    sections: [
      [
        "From the trigger to Flutter",
        "I connected the physical controls on a Chainway handheld reader to Flutter through a native MethodChannel bridge. Airport teams use the app to count trolleys by zone.",
      ],
      [
        "Separating scans from counts",
        "The reader can pick up the same tag repeatedly. I used HashMaps to deduplicate the stream and moved decoding into Dart isolates to keep the UI responsive while processing more than 100 tags per second.",
      ],
    ],
    links: [["Explore TIMS", "/projects/trolley-inventory"]],
  },
  {
    slug: "bank-reconciliation",
    title: "When two payments look alike",
    category: "Bank reconciliation",
    image: "notes",
    alt: "Documents on a work surface",
    summary: "Two payments can share a date and an amount. How can an accounts team tell them apart?",
    sections: [
      [
        "The same amount, twice",
        "Imagine two employees submit identical travel expenses on the same day. Both payments belong in the books. A second copy of either payment would overstate expenses, but dropping one because the amounts match would understate them.",
      ],
      [
        "A useful question",
        "When I work on reconciliation, I ask what an accountant needs to verify a payment. Can they trace it back to the bank statement, see whether it’s already recorded and spot anything that still needs review?",
      ],
    ],
    links: [["Explore EAMS", "/projects/eams"]],
  },
];
