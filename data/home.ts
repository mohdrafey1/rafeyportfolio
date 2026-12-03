import { HomeProject } from "@/types";

/**
 * The six projects in the home page's "Work" grid, in reading order:
 * the first three fill the left column, the last three the right one.
 * Full details for each live in data/projects.ts (matched by slug).
 */
export const homeProjects: HomeProject[] = [
    {
        slug: "studentsenior",
        badge: "Founder",
        summary:
            "Notes, PYQs, mentorship and a marketplace for college students. 30K+ users and 1.38M+ Google impressions in two years.",
        tags: ["Next.js", "Node.js", "AWS · GCP"],
        href: "/projects/studentsenior",
    },
    {
        slug: "passcard-store",
        badge: "Open source",
        summary:
            "Offline password and card vault for Android. Argon2id key slot, AES-256-GCM records and Keystore-backed fingerprint unlock.",
        tags: ["React Native", "Kotlin"],
        href: "/projects/passcard-store",
    },
    {
        slug: "urban-arena",
        badge: "Client",
        summary:
            "Turf booking and tournaments. Five apps in one codebase: player site, Android app, partner portal, admin panel and an API with a job worker.",
        tags: ["Next.js", "Expo", "BullMQ"],
        href: "/projects/urban-arena",
    },
    {
        slug: "waqt",
        badge: "Open source",
        summary:
            "Self-hosted WakaTime alternative on Cloudflare's free plan. Full history, AI coding insights and README cards.",
        tags: ["Workers", "D1", "Hono"],
        href: "/projects/waqt",
    },
    {
        slug: "puzzle-arrow",
        badge: "5K+ downloads",
        summary:
            "Puzzle game with 1,500 levels and a built-in level editor. 5,000+ organic downloads on Google Play.",
        tags: ["React Native", "Expo"],
        href: "/projects/puzzle-arrow",
    },
    {
        slug: "chitrarealm",
        badge: "Client",
        summary:
            "AI storytelling app for kids aged 4–12. A LangGraph multi-agent pipeline on Gemini writes, illustrates and narrates each story.",
        tags: ["FastAPI", "LangGraph", "Expo"],
        href: "/projects/chitrarealm",
    },
];

/** Headline numbers, used in the hero and the "Why work with me" grid. */
export const stats = {
    users: "30K+",
    impressions: "1.38M+",
    views: "821K+",
    downloads: "7K+",
};
