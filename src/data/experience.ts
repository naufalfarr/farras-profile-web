import type { Education, Experience } from "./types";

export const experience: Experience[] = [
  {
    company: "Deloitte Consulting",
    role: "Analyst, Software Engineer",
    startDate: "Feb 2025",
    endDate: "Present",
    details: [
      "Delivered Customer Identity and Access Management (CIAM) solutions using Ping Identity products and Node.js microservices.",
      "Supported identity services for 70M+ users.",
      "Built identity APIs and backend integrations across 10+ digital channels.",
      "Designed authentication and authorization workflows.",
      "Worked on testing, deployment, troubleshooting, and production support.",
    ],
  },
  {
    company: "Timedoor Academy",
    role: "Programming Mentor",
    startDate: "Sep 2024",
    endDate: "Jan 2025",
    details: [
      "Taught programming fundamentals.",
      "Guided students with JavaScript, HTML, CSS.",
      "Introduced robotics and programming concepts.",
    ],
  },
  {
    company: "Universitas Brawijaya",
    role: "Computer Networking Teaching Assistant",
    startDate: "Sep 2024",
    endDate: "Dec 2024",
    details: [
      "Mentored students in networking fundamentals.",
      "Worked with OSPF and BGP routing concepts.",
      "Implemented TCP, UDP, and HTTP concepts using Python.",
    ],
  },
  {
    company: "MAP Active",
    role: "IT Infrastructure Intern",
    startDate: "Feb 2024",
    endDate: "Jun 2024",
    details: [
      "Supported migration from on-premise infrastructure to AWS.",
      "Worked with infrastructure operations.",
      "Assisted security, firewall, and system support.",
    ],
  },
];

export const education: Education[] = [
  {
    institution: "Universitas Indonesia",
    degree: "Master's Degree, Information Technology",
    startDate: "2026",
    endDate: "Present",
  },
  {
    institution: "Universitas Brawijaya",
    degree: "Bachelor of Computer Engineering",
    startDate: "2021",
    endDate: "2025"
  },
];
