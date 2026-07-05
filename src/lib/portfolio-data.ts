/**
 * Centralized portfolio data for Kazi Nafis Nawaz
 * Sourced from resume PDF + LinkedIn headline research
 */

export const profile = {
  name: "Kazi Nafis Nawaz",
  firstName: "Kazi",
  lastName: "Nafis Nawaz",
  initials: "KN",
  roles: [
    "Cloud Security Engineer",
    "Network Automation Engineer",
    "Zero Trust Architect",
    "Cybersecurity Specialist",
  ],
  tagline:
    "Securing cloud & network infrastructure with hands-on experience across Palo Alto, Zscaler, AWS, Azure, Fortinet & Juniper.",
  headline: "Cloud Security & Network Automation Engineer",
  location: "Purba Barddhaman, West Bengal, India",
  phone: "+91 7908673580",
  email: "kn2702@srmist.edu.in",
  resumeUrl: "/Kazi-Nafis-Nawaz-Resume.pdf",
  socials: {
    github: "https://github.com/kn2702-sys",
    linkedin: "https://www.linkedin.com/in/kazi-nafis-nawaz/",
    email: "mailto:kn2702@srmist.edu.in",
    phone: "tel:+917908673580",
  },
  summary:
    "Result-driven MCA (Networking) student with hands-on exposure to cloud infrastructure and network security through industry-backed internships across Palo Alto, AWS, Zscaler, Fortinet, Azure, and Juniper. Certified in Zero Trust Architecture (ZTA), NGFW, and Cloud foundations. Practical experience configuring secure network topologies, access policies, and building custom solutions using Python and modern cloud services.",
};

export const stats = [
  { label: "Industry Internships", value: 5, suffix: "+" },
  { label: "Certifications", value: 11, suffix: "+" },
  { label: "MCA CGPA", value: 9.0, suffix: "/10", decimals: 1 },
  { label: "Enterprise Vendors", value: 6, suffix: "" },
];

export const skillCategories = [
  {
    id: "network-security",
    title: "Network Security",
    icon: "ShieldCheck",
    accent: "emerald",
    skills: [
      { name: "Palo Alto NGFW", level: 85 },
      { name: "FortiGate Firewalls", level: 82 },
      { name: "Zero Trust Architecture (ZTA)", level: 88 },
      { name: "SASE", level: 80 },
      { name: "Cortex XDR", level: 78 },
      { name: "VPN & Secure Tunnels", level: 84 },
      { name: "Junos CLI", level: 76 },
      { name: "Threat Detection", level: 82 },
    ],
  },
  {
    id: "cloud",
    title: "Cloud Infrastructure",
    icon: "Cloud",
    accent: "teal",
    skills: [
      { name: "AWS (VPC, IAM, EC2)", level: 85 },
      { name: "AWS CloudFormation", level: 78 },
      { name: "Microsoft Azure", level: 80 },
      { name: "Zscaler Zero Trust Exchange", level: 83 },
      { name: "Cisco Packet Tracer", level: 75 },
    ],
  },
  {
    id: "programming",
    title: "Programming",
    icon: "Code2",
    accent: "emerald",
    skills: [
      { name: "Python", level: 88 },
      { name: "JavaScript", level: 82 },
      { name: "SQL", level: 80 },
      { name: "Java", level: 74 },
      { name: "C / C++", level: 76 },
    ],
  },
  {
    id: "ai-tools",
    title: "AI & Dev Tools",
    icon: "Cpu",
    accent: "teal",
    skills: [
      { name: "React", level: 80 },
      { name: "Node.js", level: 78 },
      { name: "Streamlit", level: 82 },
      { name: "Firebase", level: 76 },
      { name: "Supabase", level: 78 },
      { name: "Gemini API", level: 80 },
      { name: "Hugging Face", level: 75 },
      { name: "Git / GitHub", level: 86 },
    ],
  },
];

export const experiences = [
  {
    role: "Cybersecurity Intern",
    company: "Palo Alto Networks",
    partner: "AICTE-EduSkills",
    period: "Apr – Jun 2026",
    location: "Remote",
    type: "Internship",
    logo: "PANW",
    color: "emerald",
    points: [
      "Worked with Cortex XDR workflows for endpoint detection & response.",
      "Configured NGFW (Next-Generation Firewall) policies for granular traffic control.",
      "Implemented SASE solutions to secure distributed cloud-edge traffic.",
    ],
    tags: ["Cortex XDR", "NGFW", "SASE"],
  },
  {
    role: "Zero Trust Cloud Intern",
    company: "Zscaler",
    partner: "AICTE-EduSkills",
    period: "Jan – Mar 2026",
    location: "Remote",
    type: "Internship",
    logo: "ZS",
    color: "teal",
    points: [
      "Implemented granular Zero Trust Architecture (ZTA) access policies.",
      "Secured connection routes utilizing the Zscaler Zero Trust Exchange.",
      "Reduced lateral-movement risk through identity-aware micro-segmentation.",
    ],
    tags: ["Zero Trust", "Zscaler ZTX", "Access Policies"],
  },
  {
    role: "Microsoft Azure Intern",
    company: "Microsoft",
    partner: "Microsoft Elevate / AICTE",
    period: "Jan – Feb 2026",
    location: "Remote",
    type: "Internship",
    logo: "MSFT",
    color: "emerald",
    points: [
      "Assisted in building, securing, and deploying a web application on Azure Cloud Services.",
      "Applied Azure-native security controls & identity management best practices.",
    ],
    tags: ["Azure", "Cloud Security", "Web Apps"],
  },
  {
    role: "Cloud Computing Intern",
    company: "AWS Academy",
    partner: "AICTE-EduSkills",
    period: "Oct – Dec 2025",
    location: "Remote",
    type: "Internship",
    logo: "AWS",
    color: "teal",
    points: [
      "Configured cloud infrastructure topologies using VPCs and EC2 clusters.",
      "Designed IAM structures following least-privilege principles.",
      "Provisioned resources declaratively with AWS CloudFormation.",
    ],
    tags: ["AWS VPC", "EC2", "IAM", "CloudFormation"],
  },
  {
    role: "Network Security Intern",
    company: "Fortinet & Juniper Networks",
    partner: "AICTE",
    period: "Apr – Sep 2025",
    location: "Remote",
    type: "Internship",
    logo: "FTNT",
    color: "emerald",
    points: [
      "Configured FortiGate firewall rules for perimeter & segment defense.",
      "Established secure VPN tunnels between distributed sites.",
      "Executed Junos CLI routing tasks on Juniper devices.",
    ],
    tags: ["FortiGate", "VPN", "Junos CLI"],
  },
];

export const projects = [
  {
    name: "IntelliTutor",
    year: "2026",
    category: "Academic Project",
    type: "AI / Education",
    icon: "GraduationCap",
    color: "emerald",
    description:
      "An educational hub built with Streamlit and Python featuring automated PDF parsing, secure query handling, and progress analytics dashboards for learners.",
    highlights: [
      "Automated PDF parsing pipeline for study material ingestion",
      "Secure query interface with authenticated access",
      "Progress analytics dashboards with visual insights",
    ],
    stack: ["Python", "Streamlit", "PDF Parsing", "Analytics"],
    link: "https://github.com/kn2702-sys",
  },
  {
    name: "Mental Health Support Agent",
    year: "2026",
    category: "Academic Project",
    type: "AI / NLP",
    icon: "HeartPulse",
    color: "teal",
    description:
      "A support agent leveraging NLP-based sentiment analysis to triage user messages, with secure Firebase session tracking to protect user privacy.",
    highlights: [
      "NLP sentiment analysis for empathetic response routing",
      "Secure Firebase user session tracking",
      "Privacy-first architecture for sensitive conversations",
    ],
    stack: ["NLP", "Python", "Firebase", "Sentiment Analysis"],
    link: "https://github.com/kn2702-sys",
  },
  {
    name: "Job Portal",
    year: "2026",
    category: "Academic Project",
    type: "Full-Stack / AI",
    icon: "Briefcase",
    color: "emerald",
    description:
      "A full-stack job portal built with React, Node.js & Supabase, integrating the Gemini API for intelligent resume analysis and candidate-to-role matching.",
    highlights: [
      "Gemini API-powered resume analysis & matching",
      "Full-stack architecture with React + Node.js + Supabase",
      "Role-aware matching with semantic scoring",
    ],
    stack: ["React", "Node.js", "Supabase", "Gemini API"],
    link: "https://github.com/kn2702-sys",
  },
];

export const certifications = [
  {
    group: "Security",
    icon: "ShieldCheck",
    color: "emerald",
    items: [
      { name: "Cybersecurity", issuer: "Palo Alto Networks" },
      { name: "Network Security", issuer: "Palo Alto Networks" },
      { name: "Cloud Security", issuer: "Palo Alto Networks" },
      { name: "SecOps", issuer: "Palo Alto Networks" },
    ],
  },
  {
    group: "Cloud & Network",
    icon: "Cloud",
    color: "teal",
    items: [
      { name: "Cloud Architecting", issuer: "AWS Academy" },
      { name: "EDU-102", issuer: "Zscaler" },
      { name: "JNCIA", issuer: "HPE Juniper" },
      { name: "FCA", issuer: "Fortinet" },
      { name: "FCF", issuer: "Fortinet" },
    ],
  },
  {
    group: "General / AI",
    icon: "Cpu",
    color: "emerald",
    items: [{ name: "AI Fundamentals", issuer: "IBM SkillsBuild" }],
  },
];

export const education = [
  {
    degree: "MCA — Networking Specialization",
    institution: "SRM Institute of Science & Technology",
    location: "Chennai, India",
    score: "CGPA 9.0 / 10",
    period: "2024 – 2026",
    icon: "Network",
    color: "emerald",
  },
  {
    degree: "BCA — Bachelor of Computer Applications",
    institution: "The University of Burdwan",
    location: "West Bengal, India",
    score: "Aggregate 82%",
    period: "2021 – 2024",
    icon: "GraduationCap",
    color: "teal",
  },
];

export const languages = [
  { name: "Bengali", level: "Native", proficiency: 100 },
  { name: "English", level: "Professional Proficiency", proficiency: 85 },
  { name: "Hindi", level: "Conversational", proficiency: 65 },
];

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "certifications", label: "Certs" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export type Profile = typeof profile;
