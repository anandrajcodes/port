// All personal content lives here. Edit freely — every page reads from this file.

export const site = {
  name: "Anand Raj",
  firstName: "Anand",
  location: "Bengaluru, India",
  timezone: "Asia/Kolkata",
  tagline: "Engineering student · Full-stack & AI/ML",
  // EDITABLE PLACEHOLDERS — replace with your real details (left blank on purpose, nothing invented).
  email: "metheanandraj@gmail.com",
  resume: "/files/anand-raj-resume.pdf",
  socials: [
    { label: "GitHub", href: "https://github.com/anandrajcodes" },
    { label: "LeetCode", href: "https://leetcode.com/u/anandrajcodes/" },
    { label: "CodeChef", href: "https://www.codechef.com/users/anandrajcodes" },
    { label: "LinkedIn", href: "https://linkedin.com/in/anandrajworks" },
  ],
  photo: "/images/anand.webp",
};

export const coding = { leetcode: "anandrajcodes", github: "anandrajcodes", codechef: "anandrajcodes" };

export const roles = [
  "Full-stack Developer",
  "Software Developer",
  "AI/ML Enthusiast",
  "Problem Solver",
  "Engineering Student",
  "Sometimes Cook",
  "Sometimes Poet",
];

export const education = {
  college: "Dayananda Sagar College of Engineering (DSCE)",
  short: "DSCE, Bengaluru",
  degree: "B.E. Information Science and Engineering",
  years: "2024 – 2028",
  level: "Third year",
  cgpa: "9.78",
};

export type MockKind =
  | "verifai"
  | "soil"
  | "resume"
  | "attendance"
  | "telegram"
  | "athletica"
  | "pdf"
  | "placeholder";

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  eyebrow: string;
  description: string;
  points?: string[];
  tags: string[];
  stack: string[];
  mock: MockKind;
  device: "monitor" | "phone" | "laptop";
  placeholder?: boolean;
  live?: string; // link to the deployed project
  github?: string; // source repository
};

export const projects: Record<string, Project> = {
  verifai: {
    slug: "verifai",
    title: "VerifAI",
    subtitle: "AI-powered product verification",
    eyebrow: "AI · Full-stack",
    description:
      "A product-scanning website that reads product labels and helps verify what they claim. OCR pulls the text off the label, NLP and fuzzy matching structure it, and the result is checked against stored product records.",
    points: [
      "OCR with Tesseract / Google Vision on uploaded label images",
      "spaCy, regex and fuzzy matching to extract brand, batch, dates and ingredients",
      "PostgreSQL with pg_trgm for similarity search; Celery + Redis for background jobs",
    ],
    tags: ["OCR", "NLP", "Fuzzy matching"],
    stack: ["React.js", "Tailwind CSS", "FastAPI", "Tesseract", "spaCy", "PostgreSQL", "Celery", "Redis"],
    mock: "verifai",
    github: "https://github.com/anandrajcodes/verifai",
    device: "monitor",
  },
  soilhealth: {
    slug: "soilhealth",
    title: "SoilHealthAI",
    subtitle: "Crop recommendation with machine learning",
    eyebrow: "Machine learning · Agriculture",
    description:
      "Predicts suitable crops from soil and environmental conditions using a Random Forest classifier trained on Crop_recommendation.csv — 2,200 records across 22 crop classes, using N, P, K, temperature, humidity, pH and rainfall.",
    points: [
      "Random Forest classifier, persisted with Joblib and served through FastAPI",
      "Streamlit interface for entering soil readings",
      "Fertilizer module deliberately avoids dosage advice where no regional reference data exists",
    ],
    tags: ["Random Forest", "Classification", "Streamlit"],
    stack: ["Python", "Pandas", "Scikit-learn", "FastAPI", "Streamlit", "Joblib"],
    mock: "soil",
    github: "https://github.com/anandrajcodes/kisaan-sathi",
    device: "laptop",
  },
  onlyresume: {
    slug: "onlyresume",
    title: "OnlyResume",
    subtitle: "Resume hosting platform",
    eyebrow: "Full-stack · MERN",
    description:
      "A resume hosting platform with authentication and resume management: sign up, upload a resume, manage versions and share it from one place.",
    points: ["JWT authentication", "Resume uploads stored on Cloudinary", "MongoDB Atlas with Mongoose models"],
    tags: ["Auth", "File uploads", "REST API"],
    stack: ["React", "Node.js", "Express.js", "MongoDB Atlas", "Mongoose", "Cloudinary", "JWT"],
    mock: "resume",
    github: "https://github.com/anandrajcodes/onlyresume",
    live: "https://onlyresume-mocha.vercel.app/",
    device: "monitor",
  },
  attendance: {
    slug: "attendance",
    title: "Smart Attendance System",
    subtitle: "Face-recognition attendance",
    eyebrow: "Computer vision",
    description:
      "An exploration of automated attendance: detect faces in a camera frame, match them against known encodings and record who was present.",
    points: ["Face detection and encoding with face_recognition", "Frame capture and preprocessing with OpenCV"],
    tags: ["Face recognition", "Image processing"],
    stack: ["Python", "OpenCV", "face_recognition"],
    mock: "attendance",
    device: "laptop",
  },
  pnrbot: {
    slug: "pnrbot",
    title: "PNRDailyBot",
    subtitle: "Telegram bot for railway PNR updates",
    eyebrow: "Automation · Bot",
    description: "A Telegram bot project designed to provide railway PNR-related updates right inside a chat.",
    tags: ["Telegram", "Automation"],
    stack: ["Telegram Bot API"],
    mock: "telegram",
    device: "phone",
  },
  athletica: {
    slug: "athletica",
    title: "Athletica",
    subtitle: "Sports website",
    eyebrow: "Web development",
    description: "A sports-related website project. (Add a short description and screenshots of Athletica here.)",
    tags: ["Website", "Responsive"],
    stack: ["HTML", "CSS", "JavaScript"],
    mock: "athletica",
    device: "monitor",
  },
  autoscroller: {
    slug: "autoscroller",
    title: "Classroom PDF AutoScroller",
    subtitle: "Projector-friendly PDF auto-scroll",
    eyebrow: "Web tool",
    description:
      "A browser-based classroom display tool that scrolls PDF notes on a projector at a teacher-controlled pace.",
    points: [
      "Drag-and-drop PDF upload rendered with PDF.js",
      "Page range selection with automatic loop-back",
      "Smooth delta-time scrolling, pause / resume / stop",
      "Fullscreen projector mode with an overlay HUD",
    ],
    tags: ["PDF.js", "Fullscreen", "HUD"],
    stack: ["HTML", "CSS", "JavaScript", "PDF.js"],
    mock: "pdf",
    github: "https://github.com/anandrajcodes/c-scroll",
    live: "https://anandrajcodes.github.io/c-scroll/",
    device: "monitor",
  },
};

export type Service = {
  slug: string;
  title: string;
  doorLabel: string[];
  color: string;
  dark: string;
  intro: string;
  projects: string[];
  placeholderNote?: string;
};

export const services: Service[] = [
  {
    slug: "web-development",
    title: "Web Development",
    doorLabel: ["WEB", "DEVELOPMENT"],
    color: "#24345a",
    dark: "#18233e",
    intro:
      "Websites and web apps built end to end: React and Next.js front-ends, Node/Express and FastAPI back-ends, and databases underneath.",
    projects: ["verifai", "onlyresume", "autoscroller", "athletica"],
  },
  {
    slug: "app-development",
    title: "App Development",
    doorLabel: ["APP", "DEVELOPMENT"],
    color: "#46303c",
    dark: "#2f1f29",
    intro:
      "Small apps and bots that live where people already are — chat platforms and, next, Android with Android Studio.",
    projects: ["pnrbot"],
    placeholderNote: "Mobile app — placeholder. Add your first Android / React Native app here.",
  },
  {
    slug: "ai-machine-learning",
    title: "AI & Machine Learning",
    doorLabel: ["AI & MACHINE", "LEARNING"],
    color: "#6d8a6c",
    dark: "#4d654c",
    intro:
      "Machine learning, OCR and computer vision experiments that turn into usable tools: Scikit-learn, OpenCV, spaCy and a lot of Pandas.",
    projects: ["soilhealth", "verifai", "attendance"],
  },
  {
    slug: "problem-solving",
    title: "Problem Solving",
    doorLabel: ["PROBLEM", "SOLVING"],
    color: "#b4643a",
    dark: "#8a4826",
    intro:
      "Data structures, algorithms and object-oriented design in C, C++, Java and Python — the foundation under everything else.",
    projects: [],
  },
  {
    slug: "cooking-and-poetry",
    title: "Cooking & Poetry",
    doorLabel: ["COOKING &", "POETRY"],
    color: "#2f2c2a",
    dark: "#1c1a19",
    intro: "Away from the keyboard: recipes I like to cook and poems I like to write.",
    projects: [],
    placeholderNote: "Poetry — placeholder. Add your poems here.",
  },
];

export const skillGroups = [
  { label: "Languages", items: ["C", "C++", "Python", "JavaScript", "TypeScript", "Java"] },
  { label: "Frontend", items: ["HTML", "CSS", "React.js", "Next.js", "Tailwind CSS", "Shadcn UI"] },
  { label: "Backend", items: ["Node.js", "Express.js", "FastAPI", "REST APIs"] },
  { label: "Databases", items: ["MongoDB", "PostgreSQL", "Supabase"] },
  {
    label: "AI / ML",
    items: ["Scikit-learn", "OpenCV", "Tesseract", "EasyOCR", "PaddleOCR", "spaCy", "Pandas", "NumPy", "Matplotlib"],
  },
  { label: "Tools", items: ["VS Code", "Git", "GitHub", "Postman", "Android Studio", "Streamlit", "Docker"] },
];

export const timeline = [
  {
    year: "2028",
    range: "2028 — AHEAD",
    title: "Graduation",
    org: "B.E. Information Science, DSCE",
    points: ["Expected completion of the B.E. degree.", "Goal: move into a software / AI engineering role."],
    future: true,
  },
  {
    year: "2027",
    range: "2027 — AHEAD",
    title: "Next chapter",
    org: "Goals, not yet achieved",
    points: ["Looking for internships and real-world engineering experience.", "Deeper work in AI/ML and production systems."],
    future: true,
  },
  {
    year: "2026",
    range: "2026 — NOW",
    title: "Building across the stack",
    org: "Third year · CGPA 9.78",
    points: [
      "Projects across full-stack development, AI/ML and computer vision: VerifAI, SoilHealthAI, OnlyResume.",
      "OCR pipelines, ML models and REST back-ends wired into real interfaces.",
    ],
  },
  {
    year: "2025",
    range: "2025",
    title: "Exploring and shipping",
    org: "Web development & programming",
    points: [
      "Explored web development, programming fundamentals and practical projects.",
      "Data structures, algorithms and OOP alongside coursework.",
    ],
  },
  {
    year: "2024",
    range: "2024",
    title: "Started engineering",
    org: "Dayananda Sagar College of Engineering",
    points: ["Began B.E. in Information Science and Engineering at DSCE, Bengaluru.", "Where code moved from curiosity to craft."],
  },
];

export const featured = ["verifai", "soilhealth", "onlyresume", "autoscroller"];

// Cooking photos (from the shared Google Photos album). Rename captions to the dish names.
export const cooking = [
  { src: "/images/cooking/c1.jpg", w: 1400, h: 1867, caption: "Dish 01" },
  { src: "/images/cooking/c2.jpg", w: 1400, h: 1867, caption: "Dish 02" },
  { src: "/images/cooking/c3.jpg", w: 1400, h: 1867, caption: "Dish 03" },
  { src: "/images/cooking/c4.jpg", w: 1400, h: 1867, caption: "Dish 04" },
  { src: "/images/cooking/c5.jpg", w: 1400, h: 1867, caption: "Dish 05" },
  { src: "/images/cooking/c6.jpg", w: 1400, h: 1050, caption: "Dish 06" },
  { src: "/images/cooking/c7.jpg", w: 1400, h: 1867, caption: "Dish 07" },
  { src: "/images/cooking/c8.jpg", w: 1400, h: 1867, caption: "Dish 08" },
  { src: "/images/cooking/c9.jpg", w: 1400, h: 1867, caption: "Dish 09" },
  { src: "/images/cooking/c10.jpg", w: 1400, h: 1050, caption: "Dish 10" },
  { src: "/images/cooking/c11.jpg", w: 1400, h: 1867, caption: "Dish 11" },
];

// Poems shown on the "Foodie & Poet" profile (/kitchen). Use "" for a blank line between stanzas.
export const poems: { title: string; lines: string[] }[] = [];
