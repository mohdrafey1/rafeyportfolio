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
    featured: boolean;
    projectType: "Personal" | "Client";
    storybehindproject?: string;
}

/** A project as shown in the home page's "Work" grid, with shorter card copy. */
export interface HomeProject {
    slug: string;
    /** Highlighted first tag, e.g. "Founder", "Open source", "Client". */
    badge: string;
    /** One or two sentences; the full description is on the project page. */
    summary: string;
    /** Short tech tags shown after the badge. */
    tags: string[];
    /** Where the arrow button goes: the project page, or an outside URL. */
    href: string;
}

export interface Experience {
    id: string;
    role: string;
    company: string;
    duration: string;
    type?: string;
    /** One line for the home page timeline. */
    summary: string;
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
