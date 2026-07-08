/**
 * Centralized portfolio data for Kazi Nafis Nawaz
 * Targeting: NOC Engineer · Network Support · Network Engineer (core)
 * Secondary: Cloud Infrastructure · Cybersecurity · IT Support
 * Consolidated from 3 role-specific CVs (NOC / IT-Support / Cybersecurity)
 */

export const profile = {
  name: "Kazi Nafis Nawaz",
  firstName: "Kazi",
  lastName: "Nafis Nawaz",
  initials: "KN",
  roles: [
    "NOC Engineer",
    "Network Support Engineer",
    "Network Engineer",
    "IT Infrastructure Engineer",
  ],
  tagline:
    "Networking & IT infrastructure specialist — hands-on with TCP/IP, routing & switching, VLANs, VPN, firewalls and network monitoring across 7+ industry internships.",
  headline: "NOC Engineer • Network Support",
  location: "Purba Barddhaman, West Bengal, India",
  phone: "+91-7908673580",
  phoneMasked: "+91-******3580",
  email: "kn2702@srmist.edu.in",
  resumeUrl: "/Kazi-Nafis-Nawaz-Resume.pdf",
  socials: {
    github: "https://github.com/kn2702-sys",
    linkedin: "https://www.linkedin.com/in/kazi-nafis-nawaz-55b670393/",
    email: "mailto:kn2702@srmist.edu.in",
    phone: "tel:+91-******3580",
  },
  summary:
    "MCA (Networking) graduate with hands-on experience through 7+ industry internships in networking, cloud infrastructure, cybersecurity, and technical support. Strong knowledge of TCP/IP, routing & switching, DNS, DHCP, VLANs, VPN, Windows/Linux fundamentals, AWS, Azure, firewall configuration, network monitoring, and troubleshooting. Seeking an entry-level NOC Engineer, Network Support Engineer, or IT Infrastructure role.",
};

export const stats = [
  { label: "Industry Internships", value: 7, suffix: "+" },
  { label: "Certifications", value: 11, suffix: "+" },
  { label: "MCA CGPA", value: 9.59, suffix: "/10", decimals: 2 },
  { label: "Networking Tools", value: 6, suffix: "" },
];

export const skillCategories = [
  {
    id: "networking",
    title: "Networking (Core)",
    icon: "Network",
    accent: "emerald",
    description:
      "The OSI model end-to-end — from subnetting and ARP/ICMP to routing, switching, VLANs and VPN that keep networks reachable and resilient.",
    skills: [
      { name: "TCP/IP & OSI Model", level: 92 },
      { name: "Routing & Switching", level: 88 },
      { name: "IPv4 Subnetting", level: 88 },
      { name: "DNS & DHCP", level: 90 },
      { name: "VLAN & VPN", level: 86 },
      { name: "NAT, ARP, ICMP", level: 84 },
      { name: "LAN / WAN", level: 87 },
    ],
  },
  {
    id: "network-tools",
    title: "Network Tools & Security",
    icon: "ShieldCheck",
    accent: "teal",
    description:
      "Vendor tools for designing, simulating and defending networks — from Cisco Packet Tracer labs to FortiGate, Palo Alto and Junos CLI.",
    skills: [
      { name: "Cisco Packet Tracer", level: 88 },
      { name: "Wireshark", level: 82 },
      { name: "Junos CLI", level: 80 },
      { name: "FortiGate Firewall", level: 85 },
      { name: "Palo Alto NGFW", level: 84 },
      { name: "Cortex XDR", level: 78 },
    ],
  },
  {
    id: "cloud",
    title: "Cloud Infrastructure",
    icon: "Cloud",
    accent: "emerald",
    description:
      "Building and connecting secure cloud topologies across AWS, Azure and the Zscaler Zero Trust Exchange.",
    skills: [
      { name: "AWS (EC2, VPC, IAM)", level: 85 },
      { name: "Microsoft Azure", level: 80 },
      { name: "Zscaler Zero Trust Exchange", level: 82 },
      { name: "Cloud Deployment", level: 80 },
    ],
  },
  {
    id: "os-it-support",
    title: "OS & IT Support",
    icon: "Server",
    accent: "teal",
    description:
      "Day-to-day operations — Windows/Linux administration, incident management, network monitoring and remote troubleshooting.",
    skills: [
      { name: "Windows 10/11 Admin", level: 85 },
      { name: "Linux Fundamentals (Ubuntu)", level: 80 },
      { name: "Incident Management", level: 82 },
      { name: "Network Monitoring", level: 84 },
      { name: "Remote Support & Troubleshooting", level: 86 },
      { name: "Jira / Ticketing", level: 80 },
    ],
  },
  {
    id: "programming",
    title: "Programming",
    icon: "Code2",
    accent: "emerald",
    description:
      "Scripting automation, integrations and tooling with Python, SQL and Git.",
    skills: [
      { name: "Python", level: 88 },
      { name: "SQL", level: 82 },
      { name: "Java", level: 74 },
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
      "Configured firewall security policies using Palo Alto NGFW for granular traffic control.",
      "Observed and analyzed security events through Cortex XDR for endpoint detection.",
      "Learned Zero Trust and SASE concepts while supporting network security tasks.",
    ],
    tags: ["NGFW", "Cortex XDR", "Firewall Policies"],
  },
  {
    role: "Zero Trust Cloud Security Intern",
    company: "Zscaler",
    partner: "AICTE-EduSkills",
    period: "Jan – Mar 2026",
    location: "Remote",
    type: "Internship",
    logo: "ZS",
    color: "teal",
    points: [
      "Worked with Zero Trust access policies and secure remote connectivity.",
      "Learned Zero Trust access principles using the Zscaler Zero Trust Exchange.",
      "Supported secure connection routing across distributed endpoints.",
    ],
    tags: ["Zero Trust", "Secure Connectivity", "Access Policies"],
  },
  {
    role: "Azure Intern",
    company: "Microsoft",
    partner: "Microsoft Elevate / AICTE",
    period: "Jan – Feb 2026",
    location: "Remote",
    type: "Internship",
    logo: "MSFT",
    color: "emerald",
    points: [
      "Built and deployed a cloud-hosted web application using Microsoft Azure services.",
      "Worked with Azure cloud deployment and resource management.",
      "Configured backend connectivity for reliable remote access.",
    ],
    tags: ["Azure", "Cloud Deployment", "Resource Mgmt"],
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
      "Launched and configured EC2 instances and VPC networking on AWS.",
      "Configured IAM users following least-privilege principles.",
      "Worked with core AWS services and cloud networking concepts.",
    ],
    tags: ["AWS EC2", "VPC", "IAM"],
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
      "Configured VPN connectivity and basic routing tasks across sites.",
      "Performed firewall policy configuration using FortiGate concepts.",
      "Executed Junos CLI routing tasks on Juniper devices.",
    ],
    tags: ["FortiGate", "VPN", "Junos CLI", "Routing"],
  },
];

export const projects = [
  {
    name: "Enterprise Network Design Lab",
    year: "2026",
    category: "Networking Project",
    type: "Network Design / Simulation",
    icon: "Network",
    color: "emerald",
    description:
      "Designed an enterprise network in Cisco Packet Tracer using VLANs, DHCP, DNS, static routing, subnetting, and network segmentation — then validated it with connectivity testing and troubleshooting.",
    highlights: [
      "VLAN segmentation with DHCP, DNS & static routing",
      "IPv4 subnetting and network address planning",
      "Connectivity testing & troubleshooting via simulation",
    ],
    stack: ["Cisco Packet Tracer", "VLAN", "Routing", "Subnetting", "DNS/DHCP"],
    link: "https://github.com/kn2702-sys",
  },
  {
    name: "AI-Driven Fresher Job Portal",
    year: "2026",
    category: "Academic Project",
    type: "Full-Stack / AI",
    icon: "Briefcase",
    color: "teal",
    description:
      "Built an AI-powered web application for resume analysis, job matching, and candidate recommendation — with backend connectivity and database routing for seamless remote access.",
    highlights: [
      "AI-powered resume analysis & candidate matching",
      "Backend connectivity & database routing",
      "Reliable remote access and data retrieval",
    ],
    stack: ["Python", "Node.js", "React", "SQL"],
    link: "https://github.com/kn2702-sys",
  },
  {
    name: "Cloud-Hosted AI Learning Platform",
    year: "2026",
    category: "Academic Project",
    type: "Cloud / Education",
    icon: "GraduationCap",
    color: "emerald",
    description:
      "Engineered an educational hub deployed on cloud infrastructure, featuring secure queries and interactive analytics — focused on system configuration, database management, and stable cloud-hosted performance.",
    highlights: [
      "Cloud-hosted deployment with stable performance",
      "System configuration & database management",
      "Secure query interface with analytics dashboards",
    ],
    stack: ["Python", "SQL", "Streamlit", "Cloud"],
    link: "https://github.com/kn2702-sys",
  },
];

export const certifications = [
  {
    group: "Security",
    icon: "ShieldCheck",
    color: "emerald",
    items: [
      { name: "Cybersecurity Fundamentals", issuer: "Palo Alto Networks" },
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
      { name: "Cloud Foundations", issuer: "AWS Academy" },
      { name: "EDU-102", issuer: "Zscaler" },
      { name: "JNCIA-Junos", issuer: "HPE Juniper" },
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
    degree: "Master of Computer Applications (Networking)",
    institution: "SRM Institute of Science & Technology",
    location: "Chennai, India",
    score: "CGPA 9.59 / 10",
    status: "Completed",
    coursework: [
      "Computer Networks",
      "Network Security",
      "Cloud Computing",
      "Operating Systems",
      "Distributed Systems",
    ],
    icon: "Network",
    color: "emerald",
  },
  {
    degree: "Bachelor of Computer Applications",
    institution: "The University of Burdwan",
    location: "West Bengal, India",
    score: "Aggregate 82%",
    status: "Completed",
    icon: "GraduationCap",
    color: "teal",
  },
];

export const languages = [
  { name: "Bengali", level: "Native", proficiency: 100 },
  { name: "English", level: "Professional Working", proficiency: 88 },
  { name: "Hindi", level: "Professional Working", proficiency: 82 },
];

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "noc", label: "NOC" },
  { id: "experience", label: "Experience" },
  { id: "topology", label: "Topology" },
  { id: "projects", label: "Projects" },
  { id: "certifications", label: "Certs" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export type Profile = typeof profile;
