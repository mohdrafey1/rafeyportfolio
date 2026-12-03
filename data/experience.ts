import { Experience } from "@/types";

// Newest first. Current roles sit at the top.
export const experience: Experience[] = [
    {
        id: "5",
        role: "Software Engineer",
        company: "Ethara AI",
        summary:
            "Evaluation rubrics, Docker test environments, test automation and code review for web and mobile projects.",
        duration: "May 2026 – Present",
        type: "Full-time",
        achievements: [
            "Evaluate software projects across web, mobile and UI/UX domains.",
            "Write technical evaluation rubrics and quality benchmarks.",
            "Verify application behaviour through manual and automated testing.",
            "Build Docker environments, setup scripts and test automation.",
            "Do code reviews, bug validation and technical documentation.",
        ],
    },
    {
        id: "1",
        role: "Founder & Full-Stack Engineer",
        company: "Student Senior",
        summary:
            "Built and scaled the platform to 30K+ users. Migrated React to Next.js and JavaScript to TypeScript; runs on AWS and Google Cloud.",
        duration: "August 2024 – Present",
        type: "Founder",
        achievements: [
            "Built and scaled StudentSenior, an education platform with 30K+ users, 5,000+ notes & PYQs and 3,000+ student signups.",
            "Grew it through SEO: 1.38M+ Google Search impressions, 20K+ organic clicks and 821K+ views.",
            "Migrated production from React to Next.js and from JavaScript to TypeScript without breaking users.",
            "Architected the infrastructure on AWS (S3, CloudFront) and Google Cloud.",
            "Built and published the React Native (Expo) app, with 500+ Play Store downloads, and a role-based admin dashboard.",
        ],
    },
    {
        id: "4",
        role: "Technical Support",
        company: "Grey Bull Technology",
        summary:
            "Handled 50+ customer calls a day on live production systems, working US business hours.",
        duration: "July 2025 – August 2025",
        type: "Internship",
        achievements: [
            "Handled 50+ customer calls a day and resolved issues on live production systems.",
            "Communicated professionally in English with international clients.",
            "Worked US (EST) business hours, hitting daily resolution targets.",
        ],
    },
    {
        id: "2",
        role: "SDE Intern",
        company: "Reactify Labs (formerly StackByte Tech)",
        summary:
            "Shipped MERN features and responsive React + Tailwind interfaces to production.",
        duration: "March 2025 – June 2025",
        type: "Internship",
        achievements: [
            "Contributed to full-stack development using the MERN stack.",
            "Built responsive user interfaces using React and Tailwind CSS.",
            "Worked on real-world production features and bug fixes.",
        ],
    },
    {
        id: "3",
        role: "Full Stack Intern",
        company: "Vegingo",
        summary:
            "Redesigned the dashboard, added frontend validation and integrated the PhonePe payment gateway.",
        duration: "June 2024 – September 2024",
        type: "Internship",
        achievements: [
            "Redesigned dashboard UI using Bootstrap for better usability.",
            "Implemented frontend data validation and fixed bugs across the platform.",
            "Integrated PhonePe payment gateway.",
        ],
    },
];
