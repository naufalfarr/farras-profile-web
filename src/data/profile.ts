import type { Profile } from "./types";

export const profile: Profile = {
  name: "Naufal Farras",
  title: "Backend and Identity Engineer",
  introduction:
    "I build backend services and customer identity platforms at Deloitte Consulting in Jakarta, supporting authentication for 70M+ users across 10+ digital channels. Here I write about distributed systems, software engineering, and occasional essays on politics.",
  email: "naufalfarr@gmail.com",
  location: "Jakarta, Indonesia",
  avatar: "/images/profile.jpg",

  expertise: [
    {
      title: "Identity and Access Management",
      description:
        "Building authentication and authorization workflows for large-scale digital identity systems.",
      icon: "KeyRound",
    },
    {
      title: "Backend Engineering",
      description:
        "Designing and operating server-side applications, APIs, and microservices architectures.",
      icon: "Server",
    },
    {
      title: "System Design",
      description:
        "Architecting distributed systems focused on reliability, scalability, and clear operational behavior.",
      icon: "Network",
    },
  ],

  ctaButtons: [
    { label: "Read articles", href: "/blog", variant: "primary" },
    { label: "About me", href: "/about", variant: "secondary" },
  ],

  socialLinks: [
    {
      name: "GitHub",
      href: "https://github.com/naufalfarr",
      icon: "Github",
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/naufalfarr/",
      icon: "Linkedin",
    },
    {
      name: "Email",
      href: "mailto:naufalfarr@gmail.com",
      icon: "Mail",
    },
  ],
};
