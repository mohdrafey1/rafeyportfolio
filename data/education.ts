import { Certification, Education } from "@/types";

export const education: Education[] = [
    {
        id: "1",
        degree: "Bachelor of Technology — Computer Science Engineering",
        institution: "Integral University, Lucknow",
        year: "August 2022 – July 2026",
        grade: "CGPA 9.10 · First Division with Honours",
    },
    {
        id: "2",
        degree: "Full Stack Development (Frontend + Backend + DevOps)",
        institution: "100xDevs",
        year: "August 2024 – August 2025",
    },
];

// Newest first.
export const certifications: Certification[] = [
    {
        title: "Google Play Academy: Store Listing Certificate",
        issuer: "Google Play",
        date: "Aug 2026",
    },
    {
        title: "Practical GitHub Project Management and Collaboration",
        issuer: "LinkedIn Learning",
        date: "Apr 2026",
    },
    {
        title: "Runner-up, Innowave: The Pitch Deck Startup Innovation",
        issuer: "Integral University, Lucknow",
        date: "Feb 2026",
        award: true,
    },
    {
        title: "MongoDB Overview: Core Concepts and Architecture",
        issuer: "MongoDB",
        date: "Dec 2025",
    },
    {
        title: "Postman API Fundamentals Student Expert",
        issuer: "Postman",
        date: "Oct 2024",
    },
    {
        title: "Microsoft Certified: Azure Data Fundamentals",
        issuer: "Microsoft",
        date: "Apr 2024",
    },
];
