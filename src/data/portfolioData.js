import heroBgImg from "../Assests/main-bg.jpeg";
import profilePhotoImg from "../Assests/profile.jpg";
import gradiantImg from "../Assests/gradiant-logo.jpeg";
import freshmartImg from "../Assests/WhatsApp Image 2026-08-12 at 3.22.30 PM.jpeg";
import inventoryImg from "../Assests/inventry.jpg";
import attendanceImg from "../Assests/attendence.png";
import trafficImg from "../Assests/Screenshot 2026-08-12 161159.png";
import knnImg from "../Assests/backend1.jpg";
import fallbackImg from "../Assests/backend3.jpg";

export const PROJECT_IMAGES = {
  gradiant: gradiantImg,
  freshmart: freshmartImg,
  inventory: inventoryImg,
  attendance: attendanceImg,
  traffic: trafficImg,
  knn: knnImg,
  fallback: fallbackImg,
};

export const PROFILE = {
  name: "Muhammad Siddiqui",
  shortName: "Muhammad",
  role: "MERN Stack Developer",
  level: "Associate · AHST Visions",
  location: "Karachi, Pakistan",
  university: "PAF-KIET University",
  graduation: "2027",
  email: "muhammadsiddiqui1410@gmail.com",
  phone: "+92 336 3293562",
  whatsappUrl: "https://wa.me/923363293562",
  cvPath: `${process.env.PUBLIC_URL}/Muhammad_Siddiqui_CV_Updated.pdf`,
  cvDownloadName: "Muhammad_Siddiqui_CV_Updated.pdf",
  heroImage: heroBgImg,
  profileImage: profilePhotoImg,
  featuredProject: gradiantImg,
  taglines: [
    "I build scalable full-stack apps.",
    "I engineer fast MERN & Next.js products.",
    "I craft clean, accessible React interfaces.",
    "I ship AI-powered web experiences.",
  ],
  socials: {
    github: "https://github.com/Muhammadsiddiqui07",
    linkedin: "https://www.linkedin.com/in/muhammad-siddiqui-b39a581b4",
    instagram: "https://www.instagram.com/muhammadsiddiqui07",
    facebook: "https://www.facebook.com/muhammad.siddiqui.7773",
  },
};

export const ABOUT_STATS = [
  { label: "Hands-On Experience", value: "1.5+ Yrs", detail: "Production MERN & Frontend" },
  { label: "Projects Shipped", value: "10+", detail: "Full-Stack, Systems & AI" },
  { label: "Certifications & Core CS", value: "5+", detail: "DSA, Web, Python & Networks" },
];

export const SKILL_GROUPS = [
  {
    id: "frontend",
    title: "Frontend Engineering",
    subtitle: "Responsive, accessible interfaces with crisp motion",
    span: "lg:col-span-2",
    items: [
      { name: "React.js", iconKey: "react" },
      { name: "Next.js", iconKey: "nextjs" },
      { name: "React Native", iconKey: "react" },
      { name: "Tailwind CSS", iconKey: "tailwind" },
      { name: "Redux Toolkit", iconKey: "redux" },
      { name: "JavaScript (ES6+)", iconKey: "js" },
      { name: "HTML5 & CSS3", iconKey: "html" },
    ],
  },
  {
    id: "backend",
    title: "Backend & APIs",
    subtitle: "Secure, low-latency REST services & authentication",
    span: "lg:col-span-1",
    items: [
      { name: "Node.js", iconKey: "node" },
      { name: "Express.js", iconKey: "express" },
      { name: "Python", iconKey: "python" },
      { name: "C# / .NET", iconKey: "dotnet" },
      { name: "JWT-Auth", iconKey: "lock" },
      { name: "System Design", iconKey: "systemdesign" },
    ],
  },
  {
    id: "database",
    title: "Databases & Cloud",
    subtitle: "Schema design, indexing & real-time sync",
    span: "lg:col-span-1",
    items: [
      { name: "MongoDB", iconKey: "mongodb" },
      { name: "Firebase", iconKey: "firebase" },
      { name: "MySQL", iconKey: "mysql" },
    ],
  },
  {
    id: "devops",
    title: "DevOps & Deployment",
    subtitle: "Containerization, CI/CD pipelines & Linux servers",
    span: "lg:col-span-1",
    items: [
      { name: "Docker", iconKey: "docker" },
      { name: "GitHub Actions", iconKey: "githubactions" },
      { name: "Linux", iconKey: "linux" },
      // { name: "Nginx", iconKey: "nginx" },
      { name: "Vercel", iconKey: "vercel" },
    ],
  },
  {
    id: "tools",
    title: "Tools, ML & Core CS",
    subtitle: "Workflow automation, testing & ML fundamentals",
    span: "lg:col-span-1",
    items: [
      { name: "Git", iconKey: "git" },
      { name: "GitHub", iconKey: "github" },
      { name: "Postman", iconKey: "postman" },
      { name: "Vite", iconKey: "vite" },
      { name: "Figma", iconKey: "figma" },
      { name: "Scikit-Learn", iconKey: "python" },
    ],
  },
];

export const EXPERIENCES = [
  {
    id: "ahst",
    role: "MERN Stack Developer (Associate)",
    company: "AHST Visions",
    location: "Karachi · Hybrid",
    period: "Dec 2025 – Present",
    current: true,
    monogram: "A",
    summary:
      "Owning full-stack feature delivery across React frontends and Express/MongoDB services in an agile product team.",
    achievements: [
      "Reduced average API response times by ~25% by refactoring Express.js endpoints and optimizing MongoDB aggregation queries.",
      "Cut UI defects by ~30% through structured debugging sessions and peer code reviews with clean Git rebase workflows.",
      "Built reusable Tailwind CSS & React component primitives integrated with backend microservices, saving ~2 days per sprint.",
    ],
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "Git"],
  },
  {
    id: "nexus",
    role: "Frontend Developer Intern",
    company: "Nexus",
    location: "Karachi",
    period: "Sep 2025 – Nov 2025",
    current: false,
    monogram: "N",
    summary:
      "Converted design systems into high-fidelity React interfaces with a focus on cross-browser consistency and render speed.",
    achievements: [
      "Translated 10+ Figma mockups into responsive React pages, cutting cross-browser layout issues by ~40%.",
      "Eliminated redundant component re-renders via custom React hooks, improving perceived page load speed by ~20%.",
    ],
    stack: ["React.js", "Tailwind CSS", "JavaScript", "Figma", "Custom Hooks"],
  },
];

export const EMAILJS_CONFIG = {
  serviceId: "service_5hod9qf",
  templateId: "template_u1bvc4g",
  publicKey: "kw_L9UKSDc9ZQPISs",
};
