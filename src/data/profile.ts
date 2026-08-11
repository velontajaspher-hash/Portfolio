export type Project = {
  title: string;
  summary: string;
  stack: string[];
  impact: string;
  repoUrl: string;
  demoUrl: string;
};

export const profile = {
  name: "Jaspher D. Velonta",
  role: "Frontend Developer",
  location: "Pagadian City, Philippines",
  tagline: "I design and build thoughtful web experiences.",
  about:
    "I am Jaspher D. Velonta, a dedicated Executive Assistant and Computer Engineering student with over five years of administrative experience. My expertise lies in bridging the gap between high-level executive support and technical development, particularly in building full-stack web systems using PHP, MySQL, and Bootstrap. I am passionate about creating efficient, user-centered digital solutions—ranging from biometric attendance systems to professional real estate showcases—that demonstrate my dual commitment to administrative excellence and innovative engineering.",
  email: "velontajaspher@gmail.com",
  github: "https://github.com/velontajaspher-hash",
  linkedin: "#",
  resumeUrl: "/resume.pdf",
};

export const skills = {
  frontend: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  backend: ["Node.js", "Express", "REST APIs"],
  tools: ["Git", "GitHub", "Vercel", "Figma"]
};

export const projects: Project[] = [
  {
    title: "Biometric Event Attendance System",
    summary:
      "Developed a biometric-based attendance tracking system for events, enabling fast and accurate participant check-in and reporting.",
    stack: ["PHP", "MySQL", "Bootstrap", "JavaScript"],
    impact:
      "Reduced manual encoding time and attendance errors by automating the entire check-in and reporting process.",
    repoUrl: "#",
    demoUrl: "#"
  },
  {
    title: "POS VNC Pharmacy",
    summary:
      "Built a point-of-sale system tailored for a pharmacy, handling inventory, sales, and basic reporting in a clean, easy-to-use interface.",
    stack: ["PHP", "MySQL", "Bootstrap", "JavaScript"],
    impact:
      "Improved transaction efficiency and stock visibility, helping staff serve customers faster and keep medicines properly tracked.",
    repoUrl: "#",
    demoUrl: "#"
  },
  {
    title: "Real Estate Listing",
    summary:
      "Created a real estate listing platform for showcasing properties with structured details, images, and clear calls to contact the seller.",
    stack: ["PHP", "MySQL", "Bootstrap", "JavaScript"],
    impact:
      "Made it easier for clients to browse and compare properties online, supporting more professional and transparent presentations.",
    repoUrl: "#",
    demoUrl: "#"
  }
];
