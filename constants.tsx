
import React from 'react';
import { Shield, Code, Smartphone, Database, Terminal, Cpu, Layout, Lock } from 'lucide-react';
import { Project, Experience, SkillCategory, Certification } from './types';

export const PERSONAL_INFO = {
  name: "Nesrellah Adem",
  title: "Software Engineer",
  specialization: "Cybersecurity & Full-Stack Development",
  email: "neseadem211@gmail.com",
  phone: "+251902468704",
  location: "6 kilo, Addis Ababa",
  github: "https://github.com/Nesrellah",
  linkedin: "https://www.linkedin.com/in/nesrellah-adem-8b047233a/",
  tryhackme: "https://tryhackme.com/p/thenasrijr",
  telegram: "thenasrijr",
  telegramLink: "https://t.me/thenasrijr",
  cvLink: "https://drive.google.com/file/d/1lM8vtGjZUrMb35bW2Xm1q7MUx43ijAv-/view",
  summary: "Fourth-year Software Engineering student specializing in Cybersecurity with hands-on experience in full-stack web development, mobile application development, data structures and algorithms, machine learning model training, and cloud computing. Strong interest in building secure, scalable applications and applying security best practices across software systems."
};

export const FULL_CV_TEXT = `
NESRELLAH ADEM - SOFTWARE ENGINEER (CYBERSECURITY)
Email: ${PERSONAL_INFO.email} | Phone: ${PERSONAL_INFO.phone}
Location: ${PERSONAL_INFO.location}
GitHub: ${PERSONAL_INFO.github} | LinkedIn: ${PERSONAL_INFO.linkedin}

PROFESSIONAL SUMMARY
Fourth-year Software Engineering student specializing in Cybersecurity with hands-on experience in full-stack web development, mobile application development, data structures and algorithms, machine learning model training, and cloud computing. Strong interest in building secure, scalable applications and applying security best practices across software systems.

TECHNICAL SKILLS
- Languages: Python (Advanced), Java (Intermediate), JavaScript (Intermediate), Kotlin, Dart
- Web Development: HTML, CSS, JavaScript, React, Next.js, PHP, Flask, RESTful APIs
- Mobile Development: Android (Kotlin), Flutter (Dart)
- Cybersecurity: Web application security fundamentals, Authentication and authorization, OWASP Top 10, Secure coding practices, Wireshark, Burp Suite
- Machine Learning: Data preprocessing, Model training, Evaluation
- Cloud & Virtualization: Virtualization concepts, VM deployment
- Databases: MySQL, MongoDB
- Tools: Git & GitHub, Linux, Docker (basic)

PROJECTS
1. Task Management System
Technologies: Next.js, MySQL, REST APIs
Developed a full-stack task management web application for creating, assigning, and tracking tasks. Implemented role-based functionality for managers and users.

2. Mini Shop Website
Technologies: Flask, HTML, CSS, Python
Built a fully functional full-stack mini e-commerce website using Flask. Implemented product listing and basic user interaction features.

3. Gym Management Application
Technologies: Kotlin, Flutter, MySQL, Next.js
Developed an application to manage workout plans and track progress. Supported both mobile and web platforms.

TECHNICAL EXPERIENCE
1. Web Security Practice & Laboratory
Hands-on security labs identifying weaknesses in authentication, access control, and input handling. Applied secure coding principles to reduce security risks.

2. Cybersecurity Intern — Futer Inters
Conducted vulnerability research and assessment for applications and APIs. Studied API security risks and mitigation techniques. Contributed to security education.

EDUCATION
Bachelor of Science (BSc) in Software Engineering (Cybersecurity)
Addis Ababa University — Expected Graduation: 2026

CERTIFICATIONS
- Programming Fundamentals — Ethiopian 5 Million Coders
- Security Tester — GeezSecurity
- Web Security Specialist — GeezSecurity
`;

export const SKILL_CATEGORIES: (SkillCategory & { icon: React.ReactNode })[] = [
  {
    category: "Languages",
    skills: ["Python (Advanced)", "Java (Intermediate)", "JavaScript (Intermediate)", "Kotlin", "Dart"],
    icon: <Terminal className="w-5 h-5" />
  },
  {
    category: "Web & Full-Stack",
    skills: ["React", "Next.js", "Flask", "PHP", "HTML/CSS", "RESTful APIs"],
    icon: <Layout className="w-5 h-5" />
  },
  {
    category: "Cybersecurity",
    skills: ["Web App Security", "OWASP Top 10", "Authentication/AuthZ", "Wireshark", "Burp Suite"],
    icon: <Shield className="w-5 h-5" />
  },
  {
    category: "Mobile Dev",
    skills: ["Android (Kotlin)", "Flutter"],
    icon: <Smartphone className="w-5 h-5" />
  },
  {
    category: "Data & ML",
    skills: ["MySQL", "MongoDB", "ML Training", "Model Evaluation"],
    icon: <Database className="w-5 h-5" />
  },
  {
    category: "Tools & Infrastructure",
    skills: ["Git/GitHub", "Linux", "Docker (Basic)", "Virtualization"],
    icon: <Cpu className="w-5 h-5" />
  }
];

export const PROJECTS: Project[] = [
  {
    title: "Task Management System",
    description: "A full-stack web application for creating, assigning, and tracking tasks. Implemented role-based functionality allowing managers to assign tasks and users to manage their assigned work.",
    technologies: ["Next.js", "MySQL", "REST APIs", "Tailwind CSS"],
    role: "Full-stack Developer",
    githubUrl: "https://github.com/melllow2/Task_management_system_2024_25"
  },
  {
    title: "Mini Shop Website",
    description: "A functional full-stack mini e-commerce website with product listing and user interaction features.",
    technologies: ["Python", "Flask", "HTML", "CSS"],
    role: "Backend & Frontend Developer",
    githubUrl: "https://github.com/Nesrellah/mini-shop-app"
  },
  {
    title: "Gym Management Application",
    description: "A comprehensive system for managing workout plans and tracking user progress, supporting both mobile and web platforms.",
    technologies: ["Kotlin", "Flutter", "MySQL", "Next.js"],
    role: "Mobile Developer",
    githubUrl: "https://github.com/Habtewold-D/Gym_management_system_flutter_2024_25"
  }
];

export const EXPERIENCES: Experience[] = [
  {
    title: "Cybersecurity Intern",
    company: "Futer Inters",
    period: "Internship",
    description: [
      "Conducted vulnerability research and assessment to identify security weaknesses in applications and APIs.",
      "Performed basic vulnerability assessments and security analysis on web and API endpoints.",
      "Studied and analyzed API security risks and mitigation techniques.",
      "Contributed to phishing awareness and security education activities."
    ],
    type: 'internship'
  },
  {
    title: "Web Security Practice & Laboratory",
    company: "Academic Practice",
    period: "2023 - Present",
    description: [
      "Performed hands-on web-based security labs analyzing business impacts of vulnerabilities.",
      "Analyzed common web application security issues (XSS, Auth failures, Data exposure).",
      "Applied secure coding principles to reduce risks during development.",
      "Developed a security-focused mindset for software design."
    ],
    type: 'academic'
  }
];

export const CERTIFICATIONS: Certification[] = [
  { 
    name: "Programming Fundamentals", 
    issuer: "Ethiopian 5 Million Coders", 
    status: "Certified",
    url: "https://drive.google.com/file/d/17N7b40k2CB5SEmPl_ul8a6Ba9a3URjah/view"
  },
  { 
    name: "Security Tester", 
    issuer: "GeezSecurity", 
    status: "Certified",
    url: "https://drive.google.com/file/d/1b_XwYWIvVOfC34j2AaJa8eh3Cc0wThH2/view"
  },
  { 
    name: "Web Security Specialist", 
    issuer: "GeezSecurity", 
    status: "Certified",
    url: "https://drive.google.com/file/d/1nubS3vo7T0cYedlwz-i6NXF8_9KJnVgi/view"
  }
];
