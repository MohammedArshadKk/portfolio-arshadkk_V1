export const profile = {
  name: "Mohammed Arshad KK",
  title: "Software Development Engineer",
  email: "arshadkk8590@gmail.com",
  phone: "+91 8590203732",
  github: "https://github.com/MohammedArshadKk",
  linkedin: "https://www.linkedin.com/in/arshad-kk1",
  leetcode: "https://leetcode.com/u/arshad_kk/",
  intro: "I work backward from your goal, pinpoint the problem, then design and build the system end to end.",
  bio: "I’m Arshad, a software engineer driven by curiosity. I like to understand how people work, why they do things a certain way, and what could be simpler.",
  stack: "For the past two years, I’ve built software products end to end, from Flutter interfaces to Node.js APIs. I use PostgreSQL and MongoDB for data, WebSockets for real-time updates, and Docker to deploy on AWS.",
};

export const job = {
  title: "Software Developer",
  company: "Liquidlab Infosystems",
  period: "Jan 2025 – Present",
  focus: "Full-stack, backend and mobile development",
  clients: "BIAL (Bengaluru International Airport), Lulu Group, Designa, Schneider Electric and PROTM",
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

export const skills = [
  [
    "Languages & runtimes",
    "JavaScript, Node.js, Dart and SQL. I also have working knowledge of Go, TypeScript and Python.",
  ],
  [
    "Frameworks & platforms",
    "Express.js, Flutter for Android and iOS, and React Native. I also have working knowledge of React.",
  ],
  [
    "Computer science & architecture",
    "Data structures and algorithms, object-oriented programming, Clean Architecture, MVVM, MVC, microservices, REST APIs and server-driven interfaces.",
  ],
  [
    "Databases & caching",
    "MongoDB with Mongoose, PostgreSQL, Redis, BullMQ, indexing and query optimization, Firebase and Firestore.",
  ],
  [
    "Real-time systems",
    "MQTT, WebSockets, WebRTC signaling, Firebase Cloud Messaging, Dart isolates, Bluetooth Low Energy and RFID.",
  ],
  [
    "Cloud, DevOps & releases",
    "Docker, AWS EC2 and S3, Nginx, CI/CD, Git, Linux, Google Play and the Apple App Store.",
  ],
  [
    "Authentication & integrations",
    "JWT, OAuth 2.0 for Zoho Books, Azure AD with MSAL, Google Auth, Razorpay and Cashfree.",
  ],
  ["AI tools", "Claude Code, Codex, Antigravity and Cursor."],
];

export type Story = {
  slug: string;
  title: string;
  category: string;
  image: string;
  alt: string;
  summary: string;
  sections: [string, string][];
  tools?: string[];
  links?: [string, string][];
};

export const projects: Story[] = [
  {
    slug: "protm",
    title: "PROTM",
    category: "Supplements e-commerce",
    image: "stride",
    alt: "A sprinter against an orange background",
    summary:
      "I cut home screen load time from 15–20 seconds to under two seconds for a supplements platform with 100,000+ users.",
    tools: ["Node.js", "Express", "MongoDB", "Redis", "BullMQ", "Cashfree", "Razorpay", "Flutter"],
    links: [
      ["Google Play", "https://play.google.com/store/apps/details?id=com.liquidlab.tmnutrition"],
      ["App Store", "https://apps.apple.com/in/app/protm/id1634352805"],
    ],
    sections: [
      [
        "A faster home screen",
        "I worked on the backend and Flutter app for PROTM, covering catalog delivery, payments and order processing. I ran independent database queries in parallel and added MongoDB indexes, reducing home screen load time by about 90%.",
      ],
      [
        "Handling payment retries",
        "I set up Redis and BullMQ queues to process orders and payment webhooks from Cashfree and Razorpay asynchronously. This prevented gateway retries from creating duplicate orders.",
      ],
      [
        "Storefront controls",
        "I built a server-driven home screen and theme system across the backend, admin panel and Flutter app. I also managed releases on Google Play and the Apple App Store.",
      ],
    ],
  },
  {
    slug: "eams",
    title: "Employee management",
    category: "EAMS · Payroll & attendance",
    image: "forma",
    alt: "Light and shadow across a concrete building",
    summary:
      "I built the Employee Management & Attendance System and automated about 60% of manual accounts and payroll work.",
    tools: [
      "Node.js",
      "Express",
      "MongoDB",
      "Flutter",
      "React",
      "AWS S3",
      "Zoho Books",
      "OAuth 2.0",
      "MQTT",
      "WebSockets",
      "REST APIs",
    ],
    sections: [
      [
        "Access by role",
        "I designed the EAMS backend and mobile platform with JWT-based access for employees, managers, HR and accounts teams. I organized the API into modular Express routers and used compound indexes in Mongoose.",
      ],
      [
        "Payroll and reconciliation",
        "I automated PF, ESI and professional tax calculations, salary processing, bill and invoice payment tracking, advances, loan instalments and monthly deduction reports. The system parses bank statements, matches reference numbers and creates journal entries in Zoho Books through OAuth 2.0 without duplicating transactions.",
      ],
      [
        "Attendance and documents",
        "I added GPS geofencing for attendance and used MQTT and WebSockets for live task timers and presence. Employees can scan receipts across multiple pages and combine PDFs. I used presigned S3 URLs for direct uploads and integrated Azure AD single sign-on and Slack bots.",
      ],
    ],
  },
  {
    slug: "trolley-inventory",
    title: "Airport trolley tracking",
    category: "TIMS · Bengaluru International Airport",
    image: "airport",
    alt: "Trolleys lined up inside an airport terminal",
    summary:
      "I built a handheld RFID app for BIAL that decodes 100+ tags per second while tracking trolleys across terminals and zones.",
    tools: ["Flutter", "Dart", "BLoC/Cubit", "Dart isolates", "HashMaps", "MethodChannel"],
    sections: [
      [
        "Trolley Inventory Management System",
        "I developed the app for Chainway handheld RFID readers at Bengaluru International Airport. A native MethodChannel bridge connects the physical trigger controls to the Flutter app.",
      ],
      [
        "Decoding tag streams",
        "I moved high-frequency tag decoding into Dart isolates and used HashMaps to filter out repeated reads. This kept the interface responsive at more than 100 tags per second.",
      ],
      [
        "Finding equipment",
        "The app supports bulk counts by zone, searches for missing trolleys, movement alerts and maintenance logs.",
      ],
    ],
  },
  {
    slug: "smart-parking",
    title: "Parking management",
    category: "PMS · Lulu Chennai Hypermarket",
    image: "parking",
    alt: "A car in a red-lit parking garage",
    summary:
      "I built the real-time backend and operator apps for a multi-lane parking system running at Lulu Chennai Hypermarket.",
    tools: ["Node.js", "Express", "MongoDB", "Flutter", "WebRTC", "MQTT", "NFC", "Bluetooth Serial"],
    sections: [
      [
        "From kiosk to tablet",
        "I built a WebRTC signaling service for two-way voice calls between gate kiosks and operator tablets.",
      ],
      [
        "Checking number plates",
        "When the license plate reader reports low confidence, an MQTT event pipeline routes the reading for verification.",
      ],
      [
        "Payments and barriers",
        "I implemented multi-tier tariffs, lost-ticket handling, iMin POS and NFC cashier workflows, and thermal receipt printing. The app triggers barriers through Bluetooth Serial and relay controllers.",
      ],
    ],
  },
  {
    slug: "mattermost",
    title: "Team collaboration",
    category: "Customized Mattermost",
    image: "wave",
    alt: "Headphones under blue studio lighting",
    summary:
      "I customized and self-hosted Mattermost for internal teams and clients, extending the Go backend, React web client and React Native app.",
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
        "Hosting the platform",
        "I deployed chat, calling and notification services in Docker containers with PostgreSQL, automated CI/CD and restricted guest access for clients.",
      ],
      [
        "Workflows and documentation",
        "I built a PostgreSQL-backed workflow engine that responds to schedules and keywords. I added a documentation canvas and folder-based file and image uploads on web and mobile.",
      ],
      [
        "Voice and video",
        "I connected the React Native app to the self-hosted backend and added WebRTC voice and video calling.",
      ],
    ],
  },
  {
    slug: "rfid-parking",
    title: "Vehicle direction detection",
    category: "RFID parking",
    image: "motion",
    alt: "An abstract sequence of overlapping waves",
    summary:
      "I used changes in UHF RFID signal strength to distinguish vehicles entering a lane from those reversing away.",
    tools: ["Node.js", "Express", "MongoDB", "UHF RFID", "RSSI", "Sliding window algorithm"],
    sections: [
      [
        "Detecting direction",
        "I built a Node.js and Express backend that analyzes live signal strength readings over a sliding window. The direction check prevents the barrier from opening when a vehicle reverses.",
      ],
      [
        "Repeated reads",
        "A vehicle idling near the antenna can trigger repeated tag reads. I handled stream timeouts and tag-read edge cases to avoid duplicate records in MongoDB.",
      ],
    ],
  },
  {
    slug: "valet-parking",
    title: "Valet parking",
    category: "VPMS · Mobile apps",
    image: "parking",
    alt: "A vehicle moving through a parking garage",
    summary:
      "I built a valet platform with customer and valet apps on Android and iOS, connected through a single REST API.",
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
        "One API, two roles",
        "Customers sign in with Google and valets authenticate with JWT. Each customer account can hold multiple vehicles.",
      ],
      [
        "Verifying a handover",
        "I generated a unique QR code for each vehicle and verified it on the server. The vehicle record links to photos of all four sides and the keys at drop-off and handover.",
      ],
      [
        "Requesting a return",
        "I modeled each step from verification to handover. The first valet to accept a broadcast return request takes the job, with ETA tracking and Firebase push notifications.",
      ],
    ],
  },
  {
    slug: "hub-and-spoke",
    title: "Hub & Spoke",
    category: "Schneider Electric · Supply chain",
    image: "notes",
    alt: "Technical drawings spread across a work surface",
    summary:
      "I worked on two QR tracking apps for Schneider Electric, connecting central warehouse dispatch with assembly at remote sites.",
    tools: ["Flutter", "Dart", "Provider", "REST APIs", "Zebra ZSDK", "ZPL over TCP/IP", "Sunmi"],
    sections: [
      [
        "Packing and assembly",
        "Hub handles warehouse packing, QR label generation and dispatch. Spoke tracks assembly at remote sites across switchboards, enclosures and Circuit References (CRs).",
      ],
      [
        "Hardware integration",
        "I improved QR scanning and thermal printing with Zebra ZPL over TCP/IP and Sunmi printers and scanners. I also improved session handling, part and CR lookup screens, and reliability across phones and tablets.",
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
    title: "Matching payments by reference",
    category: "EAMS · Automation",
    image: "notes",
    alt: "Documents on a work surface",
    summary: "How EAMS turns uploaded bank statements into Zoho Books journal entries.",
    sections: [
      [
        "Reconciling transactions",
        "I built a reconciliation workflow that parses uploaded bank statements and matches transactions by reference number. The system creates journal entries automatically without duplicating payments.",
      ],
      [
        "Connecting to Zoho Books",
        "I integrated Zoho Books through OAuth 2.0. Together with salary processing, deductions and other accounting workflows, EAMS automated about 60% of manual accounts and payroll work.",
      ],
    ],
    links: [["Explore EAMS", "/projects/eams"]],
  },
];
