export interface Project {
    id: string;
    title: string;
    slug: string;
    description: string;
    longDescription?: string;
    techStack: string[];
    features?: string[];
    liveLink?: string;
    githubLink?: string;
    image?: string; // Main distinctive image
    screenshots?: string[]; // Array of screenshots for the detail page
    featured: boolean;
    demoUrl?: string; // For iframe embed if different from liveLink
    // Set false to show `image` on the detail page instead of embedding the
    // live site, e.g. when the live site shows a client's personal details.
    embedLive?: boolean;
    projectType: "Personal" | "Client"; // New field
    storybehindproject?: string;
}

export interface Experience {
    id: string;
    role: string;
    company: string;
    duration: string;
    type?: string;
    achievements: string[];
}

export interface Skill {
    name: string;
    category:
        | "Languages"
        | "Frontend"
        | "Backend"
        | "Databases"
        | "State Management"
        | "ORM/ODM"
        | "DevOps"
        | "Tools";
    level?: number; // Optional visual indicator
}

export interface Education {
    id: string;
    degree: string;
    institution: string;
    year: string;
    location?: string;
    grade?: string;
}

export interface Certification {
    title: string;
    issuer: string;
    date: string;
    award?: boolean; // A competition result rather than a course certificate
}

export interface Social {
    platform: string;
    url: string;
    icon: string;
}
