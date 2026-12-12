export type RobotProject = {
  slug: string;
  title: string;
  role: string;
  year: string;
  blurb: string;
  specs: { label: string; value: string }[];
};

export const projects: RobotProject[] = [
  {
    slug: "edgebot",
    title: "EdgeBot — Team VoltEdge",
    role: "Robotics",
    year: "2025",
    blurb: "Competition robot built for the National Robotics League 2025 at IIT Bombay — mechanical lead role. Community Champions Award (won); nominated for Influenstar, Brand Builder, and Tech Titans.",
    specs: [
      { label: "Stack", value: "Custom Chassis" },
      { label: "Role", value: "Mechanical Lead" },
    ],
  },
  {
    slug: "eyrc-nitivahan",
    title: "eYRC Niti-Vahan",
    role: "Robotics",
    year: "2026",
    blurb: "e-Yantra autonomous vehicle tasks: per-frame lane detection plus a CoppeliaSim autonomous run (halt, speed discipline, parking). All assigned tasks completed; each task scored separately.",
    specs: [
      { label: "Stack", value: "Python + OpenCV" },
      { label: "Sim", value: "CoppeliaSim · PID" },
    ],
  },
  {
    slug: "croc-os",
    title: "Croc OS",
    role: "Embedded",
    year: "2026",
    blurb: "Interactive ESP32 desk companion with an animated OLED personality, live weather dashboard, and persistent usage tracking.",
    specs: [
      { label: "Stack", value: "ESP32 + C++" },
      { label: "Display", value: "SH1106 OLED" },
    ],
  },
  {
    slug: "drone",
    title: "Drone",
    role: "Robotics",
    year: "2023",
    blurb: "Custom multirotor drone built with my team in Class 9–10 — propulsion, flight electronics, and radio control.",
    specs: [
      { label: "Stack", value: "Flight Controller" },
      { label: "Type", value: "Multirotor · Team build" },
    ],
  },
  {
    slug: "moon-rover",
    title: "6-Wheel Moon Rover",
    role: "Robotics",
    year: "2023",
    blurb: "6-wheel drive rover built with my team in Class 9–10 — onboard OLED, controllable via RF, WiFi, and autonomous line-following on shared firmware.",
    specs: [
      { label: "Stack", value: "ESP32 + RF" },
      { label: "Mode", value: "Autonomous" },
    ],
  },
  {
    slug: "soundnav",
    title: "SOUNDnav Smart Helmet",
    role: "Robotics",
    year: "2026",
    blurb: "Audio navigation prototype for motorcycle riders (ESP32 turn beeps + voice prompts) — Phase 1 of the Holo Visor AR concept, scoped for a working build.",
    specs: [
      { label: "Stack", value: "ESP32 Audio" },
      { label: "Status", value: "Prototype in progress" },
    ],
  },
  {
    slug: "field-shutter",
    title: "Automatic Field Shutter",
    role: "Automation",
    year: "Concept",
    blurb: "Proposed R&D concept: an automated crop-protection shutter that responds to field conditions while harvesting rainwater.",
    specs: [
      { label: "Focus", value: "Rain Harvesting" },
      { label: "Status", value: "Proposed concept" },
    ],
  },
  {
    slug: "iot-telemetry",
    title: "IoT Telemetry Dashboard",
    role: "Robotics",
    year: "2026",
    blurb: "Ground control station for real-time robotics — MQTT telemetry ingestion with live charts and PID graphs.",
    specs: [
      { label: "Stack", value: "MQTT + InfluxDB" },
      { label: "Viz", value: "Recharts" },
    ],
  },
  {
    slug: "field-analyzer",
    title: "Field & Sensor Log Analyzer",
    role: "Automation",
    year: "2026",
    blurb: "Agricultural IoT analytics — batched ESP32 sensor logging with Pandas anomaly detection and trend dashboards.",
    specs: [
      { label: "Stack", value: "FastAPI + Pandas" },
      { label: "DB", value: "PostgreSQL" },
    ],
  },
  {
    slug: "projectdirec",
    title: "ProjectDirec",
    role: "Software",
    year: "2026",
    blurb: "Community-driven parts directory + price-comparison for ESP32, drivers, sensors — pinouts and compatibility.",
    specs: [
      { label: "Stack", value: "Next.js + Typesense" },
      { label: "Crawler", value: "Scrapy" },
    ],
  },
  {
    slug: "desko",
    title: "Desko",
    role: "Software",
    year: "2026",
    blurb: "A fully interactive desktop OS portfolio with draggable windows, terminal, and embedded live apps.",
    specs: [
      { label: "Stack", value: "React + Canvas" },
      { label: "UI", value: "Yaru-dark" },
    ],
  },
  {
    slug: "meadow",
    title: "Meadow",
    role: "Software",
    year: "2025",
    blurb: "An agent-based predator-prey ecosystem simulator inspired by Lotka-Volterra population dynamics.",
    specs: [
      { label: "Stack", value: "JS + Canvas" },
      { label: "Math", value: "Lotka-Volterra" },
    ],
  },
  {
    slug: "kharcha",
    title: "Kharcha",
    role: "Software",
    year: "2025",
    blurb: "A zero-friction expense tracker for UPI, cash, and card spending with smart auto-categorization.",
    specs: [
      { label: "Stack", value: "JS + JSON" },
      { label: "Viz", value: "Donut Charts" },
    ],
  },
  {
    slug: "sports-engine",
    title: "AI Sports Tournament Engine",
    role: "Software",
    year: "2026",
    blurb: "A full-stack platform for managing sports tournaments with live scoring and AI-generated insights.",
    specs: [
      { label: "Stack", value: "Next.js + Supabase" },
      { label: "AI", value: "Gemini API" },
    ],
  },
  {
    slug: "wildlife-cards",
    title: "Wildlife Card Game",
    role: "AI",
    year: "2025",
    blurb: "A Pokémon GO-style Android game where you photograph real animals and birds, and AI turns them into collectible cards.",
    specs: [
      { label: "Stack", value: "Flutter + Firebase" },
      { label: "Vision", value: "AI Identification" },
    ],
  },
];
