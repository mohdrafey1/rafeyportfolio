import { Project } from "@/types";

export const projects: Project[] = [
    {
        id: "1",
        title: "StudentSenior",
        slug: "studentsenior",
        description:
            "An education platform for college students with 30K+ users, 1.38M+ Google impressions and 821K+ views in two years, plus a mobile app on the Play Store.",
        longDescription:
            "StudentSenior is an education platform for college students that has grown to 30,000+ users and 3,000+ signups in two years. It hosts 5,000+ notes and PYQs, senior–junior mentorship, a student marketplace and college-specific resources, and its SEO-driven content has earned 1.38M+ Google Search impressions, 20K+ organic clicks and 821K+ views. It runs on AWS and Google Cloud, and ships a React Native (Expo) mobile app on the Play Store with 500+ downloads.",
        techStack: [
            "Next.js",
            "React Native",
            "Expo",
            "Node.js",
            "Express",
            "AWS",
            "Google Cloud",
            "MongoDB",
            "cloudinary",
            "S3",
            "CDN",
            "React",
            "Redux",
        ],
        features: [
            "30K+ users & 3,000+ student signups in two years",
            "5,000+ notes & previous-year question papers (PYQs)",
            "1.38M+ Google Search impressions & 20K+ organic clicks",
            "821K+ total views across the platform",
            "SEO-optimized long-form exam blogs & guides",
            "Scalable backend on AWS & Google Cloud",
            "React Native (Expo) mobile app — 500+ Play Store downloads",
        ],
        liveLink: "https://studentsenior.com",
        githubLink:
            "https://github.com/mohdrafey1/studentsenior-frontend-nextjs",
        image: "/projectimages/studentsenior.png",
        featured: true,
        projectType: "Personal",
        storybehindproject: `When I entered college, I struggled with things that almost every student faces but no one really solves properly —
finding PYQs, joining the right student groups, getting reliable guidance, and connecting with seniors who had already figured things out.

That frustration sparked an idea.

At the start of my 3rd year, I decided to build StudentSenior — not just as a project, but as a solution I personally needed.

I initially built it using React.js, focusing on core functionality. As the platform grew, I realized that discoverability was crucial, so I migrated the entire frontend to Next.js to take advantage of SEO and server-side rendering.

On the backend side, the project evolved just as much:

Started with JavaScript

Migrated to TypeScript for scalability, safety, and long-term maintainability

Deployed first on Vercel

Then moved to AWS

And currently running on Google Cloud for better infrastructure control

For media handling:

Initially used Cloudinary for PDFs and images

Later migrated to AWS S3 + CloudFront for better performance, cost efficiency, and scalability

Over time, StudentSenior expanded far beyond its original scope. Today, it includes:

Course-based projects

Blog systems

Certificate-based content

Academic calendars and structured student resources

This project became my biggest learning experience.
The hardest parts weren't features — they were migrations:

React → Next.js

JavaScript → TypeScript

Those transitions taught me how real-world systems evolve and how to refactor, scale, and improve production code without breaking users.

And then I took it one step further — I built and published a React Native (Expo) mobile app for StudentSenior on the Play Store. It crossed 500+ downloads and gave me hands-on experience shipping a production mobile app: handling native builds, app store submissions, push notifications, and mobile-specific UX considerations.

StudentSenior isn't just a project I built —
it's the ecosystem where I learned how to think like an engineer.`,
    },
    {
        id: "2",
        title: "Puzzle Arrow",
        slug: "puzzle-arrow",
        description:
            "An open-source puzzle game with 1,500 levels, a level editor and community sharing, built with React Native & Expo. 5,000+ organic downloads on Google Play.",
        longDescription:
            "Puzzle Arrow is a fun, addictive open-source puzzle game where players guide arrows to the right spots. It combines a built-in campaign of 1,500 levels with an endless stream of community-created puzzles. Players can design and publish their own brain teasers using the built-in Level Editor, unlock cosmetic rewards like arrow colors, themes, and confetti, and enjoy fully offline gameplay. The app has passed 5,000 organic downloads on Google Play.",
        techStack: [
            "React Native",
            "Expo",
            "NativeWind",
            "Reanimated",
            "Firebase",
        ],
        features: [
            "1,500 built-in levels + endless community levels",
            "Level Editor — design & publish your own brain teasers",
            "Customizations — unlock arrow colors, themes, and confetti",
            "Offline Mode — play seamlessly without internet",
            "5,000+ organic Play Store downloads",
        ],
        liveLink: "https://puzzlearrow.rafey.space",
        githubLink: "https://github.com/mohdrafey1/puzzle-arrow",
        image: "/projectimages/puzzlearrow.png",
        featured: true,
        projectType: "Personal",
        storybehindproject: `I wanted to build something purely fun — not another utility app, not a SaaS, just a game that people could pick up and enjoy.

Puzzle Arrow started as a weekend experiment. The core mechanic is deceptively simple: guide arrows to the right spots. But as I layered in more puzzle types, the game started getting genuinely mind-bending in ways I didn't expect.

What really made this project exciting was building the Level Editor. I wanted players to not just consume content but create it. Designing a drag-and-drop puzzle builder inside a mobile app — with real-time validation and community publishing — was the most technically challenging part of the whole experience.

I also built an offline-first architecture so the game works without internet, which was crucial for a casual game that people play during commutes or dead zones.

The response was unexpected. 5,000+ organic downloads after publishing to the Play Store. Seeing people actually playing levels they discovered from other players was genuinely exciting.

It reminded me why I got into building things in the first place — not for metrics, but for the moment someone says "okay one more level."`,
    },

    {
        id: "11",
        title: "Waqt",
        slug: "waqt",
        description:
            "A free, open-source, self-hosted coding time tracker that works with every WakaTime editor plugin and runs on Cloudflare's free plan, with full history, AI coding insights and README cards.",
        longDescription:
            "Waqt (\"time\" in Urdu/Hindi) is a self-hosted alternative to WakaTime. The official WakaTime plugins for 70+ editors send activity to your own Cloudflare Worker instead, so you keep your full history for free. It includes a private dashboard, AI coding insights (agent time, share of lines written by AI, tokens and models), time-of-day charts, goals with a weekly Discord/Telegram report, timesheets with invoices, one-click import of WakaTime history, SVG cards and a stats block for GitHub READMEs, and an embeddable public profile. Anyone can deploy their own copy with one click, and a GitHub Action keeps each copy up to date.",
        techStack: [
            "TypeScript",
            "Cloudflare Workers",
            "Cloudflare D1",
            "Hono",
            "SVG",
            "Vitest",
            "GitHub Actions",
        ],
        features: [
            "Works with every WakaTime plugin: just change api_url",
            "Full history forever on Cloudflare's free plan (₹0)",
            "AI coding insights: agent time, AI vs. human lines, tokens and models",
            "One-click import of WakaTime history, plus optional forwarding to WakaTime",
            "README cards, badges and an auto-updating profile stats block",
            "Goals, weekly Discord/Telegram reports, timesheets and invoices",
            "One-click Deploy to Cloudflare and automatic updates for every copy",
        ],
        // Waqt's own site is a private dashboard, so link to the page on this
        // site that shows live stats from it.
        liveLink: "https://rafey.space/coding-activity",
        githubLink: "https://github.com/mohdrafey1/Waqt",
        image: "/projectimages/waqt.png",
        featured: true,
        projectType: "Personal",
        storybehindproject: `I track my coding time with WakaTime, and I love the data. But the free plan only keeps one week of history, and I wanted all of it.

So I asked myself: what if the same editor plugins sent my data to a server I own?

WakaTime's editor plugins are open source, so they only need a different api_url. That became Waqt: a WakaTime-compatible API running on Cloudflare Workers with a D1 database, small enough to stay inside the free plan forever.

The hardest part was the limits. The free plan gives a Worker only a few milliseconds of CPU per request, so everything had to be cheap. Heartbeats are rolled up into daily totals, public stats are cached, and importing years of WakaTime history happens in the browser, which counts the time with the same code as the server and sends back compact totals.

Then I added what I was missing myself: how much of my code AI writes, which models I use, whether I'm an early bird or a night owl, goals with a weekly report on Telegram, and timesheets for client work.

Waqt is open source. Anyone can deploy their own copy with one click, and the stats on this site come from mine.`,
    },

    {
        id: "12",
        title: "Passcard Store",
        slug: "passcard-store",
        description:
            "A fully offline, open-source password and card vault for Android: AES-256-GCM encryption, Argon2id key derivation and fingerprint unlock. No cloud, no account, no tracking.",
        longDescription:
            "Passcard Store keeps passwords and payment cards encrypted on the phone and nowhere else. A random 256-bit data key encrypts the vault, and that key is wrapped with a key derived from the user's PIN or passphrase using Argon2id, so the PIN is never stored, not even as a hash. Every entry is sealed with AES-256-GCM and bound to its row, fingerprint unlock uses a key held in the Android Keystore, and wrong attempts trigger an escalating lockout that survives restarts. It also imports from Google Password Manager, Bitwarden, 1Password and other managers, and makes encrypted backups. It is on Google Play and open source under the MIT License.",
        techStack: [
            "React Native",
            "Expo",
            "TypeScript",
            "Kotlin",
            "SQLite",
            "Zustand",
            "Android Keystore",
        ],
        features: [
            "Argon2id key slot: the PIN is never stored, not even as a hash",
            "AES-256-GCM encryption for every login and card",
            "Fingerprint unlock through the Android Keystore",
            "Escalating lockout and optional wipe after 10 wrong tries",
            "Sensitive clipboard (custom Kotlin module) that clears itself",
            "Screenshot blocking and auto-lock",
            "Import from Google Password Manager, Bitwarden, 1Password, KeePass and more",
            "Encrypted .pcbackup backups, separate from the PIN",
        ],
        liveLink: "https://passcard.rafey.space",
        githubLink: "https://github.com/mohdrafey1/passcard-store",
        image: "/projectimages/passcard.png",
        featured: true,
        projectType: "Personal",
        storybehindproject: `Most password managers keep your vault on someone else's server. I wanted one that never leaves the phone: no account, no sync, no tracking.

The interesting part was making "offline" actually mean "safe". If the phone is lost, the vault has to hold up on its own. So the PIN never gets stored anywhere. Instead, a random data key encrypts everything, and that key is locked with a key derived from the PIN using Argon2id. Fingerprint unlock uses a separate copy of the data key that only the Android Keystore can open after a strong biometric check, and enrolling a new fingerprint invalidates it.

Then came all the small leaks most apps ignore. Copied passwords show up in Android's clipboard preview, so I wrote a small native Kotlin module that marks them as sensitive and clears the clipboard afterwards. Screenshots and the recent-apps preview are blocked. Wrong PINs lock the app for longer each time, and that lockout survives a restart.

Passcard Store is on Google Play and fully open source, so anyone can check that it does what it says.`,
    },

    {
        id: "3",
        title: "Quiz Arena",
        slug: "quiz-arena",
        description:
            "A Real-Time Quiz Platform with Earnings, AI & Competition.",
        longDescription:
            "Quiz Arena is a platform where learning meets competition and real earning opportunities. Users can host paid or free quizzes, and participants can win real money. It features a War Room for real-time battles with friends, AI-powered quiz generation on any topic, and a scalable architecture.",
        techStack: [
            "React.js",
            "Next.js",
            "Node.js",
            "Express.js",
            "MongoDB",
            "Mongoose",
            "Socket.io",
            "Node Cron",
            "OpenAI API",
            "Nodemailer",
            "GCP",
            "Vercel",
        ],
        features: [
            "Earn While You Learn — Host paid or free quizzes with automated prize distribution",
            "War Room (Real-Time Battles) — Create public/private rooms and battle live",
            "AI-Powered Quiz Generation — Instantly generate quizzes on any topic",
            "Scalable Architecture — 3-layer scalable architecture deployed on GCP & Vercel",
        ],
        liveLink: "https://quizarena.in",
        githubLink: "https://github.com/quizarenastar/quiz-arena-frontend",
        image: "/projectimages/quizarena.png",
        featured: true,
        projectType: "Personal",
        storybehindproject: `This started as a simple idea: What if quizzes were not just for practice, but also competitive, real-time, and rewarding?

After weeks of development, Quiz Arena was born — a platform where learning meets competition and real earning opportunities.

I wanted to create a platform where any user can host paid or free quizzes, and participants can earn real money and withdraw it. We implemented a fully automated prize distribution system: 50% to winners, 30% to the quiz creator, and 20% to the platform.

To make it even more engaging, I built a 'War Room' feature where users can create public or private rooms, invite friends, and battle live.

And for those who want to host but don't have questions ready, we integrated AI-powered quiz generation that instantly generates quizzes on any topic.

The platform is built with scalability in mind, using a 3-layer architecture deployed on GCP and Vercel.`,
    },

    {
        id: "4",
        title: "Roomio",
        slug: "roomio",
        description:
            "A smart shared expense manager for flatmates and friend groups — with real-time sync, PDF exports, 1-to-1 ledgers, and personal finance tracking.",
        longDescription:
            "Roomio is a full-featured expense management app built for people who share spaces and costs. It lets groups create shared rooms and split bills equally or with custom amounts, tracks personal expenses across 30+ categories with monthly spending insights, maintains 1-to-1 ledgers for running tabs with friends, and delivers real-time updates via Firebase. Users receive instant notifications for new expenses and balance changes. All data can be exported as beautifully formatted PDFs.",
        techStack: [
            "React Native",
            "Expo",
            "Firebase",
            "NativeWind",
            "Reanimated",
        ],
        features: [
            "Shared Rooms — create rooms for flats, trips, or friend groups",
            "Smart Splitting — equal or custom splits with automatic balance calculation",
            "Personal Tracker — 30+ categories, monthly summaries & spending insights",
            "Real-time Sync — Firebase-powered, offline-ready & auto-syncing",
            "Instant Notifications — alerts for new expenses, invites & balance changes",
            "1-to-1 Ledgers — running tab with a friend, net balance always visible",
            "Export to PDF — download room, personal, or ledger summaries",
        ],
        liveLink: "https://roomio.rafey.space/",
        githubLink: "https://github.com/mohdrafey1/roomio-app",
        image: "/projectimages/roomio.png",
        featured: true,
        projectType: "Personal",
        storybehindproject: `Living with flatmates means constantly running into the same awkward question: "Who owes who, and how much?"

Spreadsheets break down. WhatsApp messages get buried. Mental math causes arguments. I'd been the unofficial "finance guy" in my friend group for a while, and I realized the tools out there were either too simple or too complex for real daily use.

So I built Roomio.

The first version was just a basic expense splitter. But as I used it myself, I kept finding gaps. What about trips? What about a running tab with just one friend? What about my personal spending across the month?

Each question became a feature.

The hardest technical challenge was the real-time architecture. Expense apps are inherently collaborative — if someone adds a split, everyone needs to see it immediately. I built the entire sync layer on Firebase with offline-first support, so the app stays usable even in areas with spotty connectivity and reconciles everything when connectivity returns.

The PDF export feature came from a real need — people wanted a record they could share with a landlord or keep for their own bookkeeping. Building dynamic, well-formatted PDF generation on mobile was surprisingly tricky but worth it.

Roomio is the kind of app I wished existed before I built it. That's usually the best reason to build something.`,
    },

    {
        id: "5",
        title: "Letsettle",
        slug: "letsettle",
        description:
            "A public debate & voting platform where opinions are settled by transparent public voting.",
        longDescription:
            "Letsettle is a public debate & voting platform designed to settle opinions through transparent, public voting rather than comments or influencer bias. It empowers users to create debates, add options, and vote anonymously, providing a clear, data-driven consensus on various topics.",
        techStack: ["Next.js", "TypeScript", "Tailwind CSS", "MongoDB"],
        features: [
            "Create debates with categories & subcategories",
            "AI-assisted debate generation",
            "AI review approves or holds new debates, cutting admin work by ~90%",
            "Multiple options per debate (users can add options)",
            "Anonymous voting with IP-based anti-abuse system",
            "Browser fingerprinting & Client-side vote memory",
            "Live vote count & ranking",
            "SEO-focused debate pages",
        ],
        liveLink: "https://letsettle.rafey.space",
        githubLink: "https://github.com/mohdrafey1/Letsettle",
        image: "/projectimages/letsettle.png",
        featured: false,
        projectType: "Personal",
        storybehindproject: `I've always been curious about one simple question:

Who is actually the best — and who decides that?

Everywhere I looked, I saw the same pattern:

"Best cricketer"

"Best programming language"

"Best creator"

"Best decision"

But these conversations always turned into noise —
biased comments, loud opinions, influencer dominance, and no real conclusion.

That's where Letsettle was born.

I wanted to build a platform where debates are settled by clear numbers, not arguments.

So I created Letsettle — a public debate voting platform where:

Anyone can create a debate

Anyone can add options

Anyone can vote anonymously

Results update live and transparently

No comments.
No algorithms.
No influencer bias.
Just public consensus.

The hardest part wasn't building voting —
it was building fairness without login.

I wanted zero friction for users, but I also needed to prevent fake or repeated votes. So I designed a system that balances anonymity with abuse prevention using:

IP-based vote limits

Browser fingerprinting

Client-side vote memory

Letsettle reflects how I think about products:

Simple UI

Strong logic

Transparency over engagement tricks

Curiosity-driven content that people actually want to explore

At its core, Letsettle is about one thing:

Turning endless arguments into clear outcomes.`,
    },

    {
        id: "6",
        title: "StudentSenior Blog",
        slug: "studentsenior-blog",
        description:
            "A centralized, SEO-optimized blog for the StudentSenior ecosystem.",
        longDescription:
            "A dedicated blogging platform for StudentSenior, built with Next.js to maximize SEO performance. It features AI-generated post summaries and a custom, AI-assisted admin dashboard for writing and managing content.",
        techStack: ["Next.js", "AI Integration", "SEO", "Tailwind CSS"],
        features: [
            "SEO-first architecture: server-rendered pages, metadata and sitemaps",
            "AI-generated summaries for every post",
            "AI-assisted admin dashboard for writing and managing content",
        ],
        liveLink: "https://blog.studentsenior.com/",
        githubLink: "https://github.com/mohdrafey1/studentsenior-blog",
        image: "/projectimages/blog.png",
        featured: false,
        projectType: "Personal",
    },

    {
        id: "13",
        title: "System Design: The Complete Guide",
        slug: "system-design-guide",
        description:
            "An open-source system design book written from first principles: 62 of 118 planned chapters so far, each one opening with a real production failure.",
        longDescription:
            "A full-length system design book for engineers who can build a service but were never taught how to design one. It is not a summary or an interview cheat sheet: every chapter opens with a real production failure, explains why the failure was structural rather than accidental, and builds the concept from there. It runs from requirements, latency and availability through caching, replication, sharding and consistent hashing to messaging, sagas and circuit breakers.",
        techStack: ["System Design", "Distributed Systems", "Java", "Markdown"],
        features: [
            "62 chapters written of 118 planned",
            "Every chapter starts from a real production failure",
            "Covers scaling, caching, databases, messaging and resilience",
            "Terms defined once in Chapter 1 and reused consistently",
            "Free and open source on GitHub",
        ],
        githubLink: "https://github.com/mohdrafey1/system_design_full_guide",
        image: "/projectimages/systemdesign.png",
        featured: false,
        projectType: "Personal",
    },

    {
        id: "14",
        title: "Java OOPs + DSA",
        slug: "java-dsa",
        description:
            "A free, beginner-to-advanced Java and DSA course on GitHub: 20 chapters of notes and 321 practice questions, each with a hint, a linked concept and a full solution.",
        longDescription:
            "A complete Java and data structures course organised as a simple loop: read the notes for a chapter, solve its question paper, and when stuck, follow the link from the question back to the exact section of the notes it tests. It covers Java fundamentals, object-oriented programming, collections and generics, then DSA from recursion and complexity to trees, heaps, hashing and graphs.",
        techStack: ["Java", "Data Structures", "Algorithms", "OOP"],
        features: [
            "20 chapters · 321 practice questions",
            "Every question has a hint, a related concept link and a solution",
            "Java fundamentals, OOP, collections, exceptions and generics",
            "DSA from recursion to graphs",
        ],
        githubLink: "https://github.com/mohdrafey1/Java-DSA",
        image: "/projectimages/javadsa.png",
        featured: false,
        projectType: "Personal",
    },

    // Client projects: link the live site only. No repo links, client names
    // or other client details.
    {
        id: "15",
        title: "Urban Arena",
        slug: "urban-arena",
        description:
            "A turf booking and sports competition platform: players find and book cricket, football, badminton and pickleball venues, pay online, and join teams and tournaments.",
        longDescription:
            "Urban Arena brings different sports venues under one name. Players browse turfs by sport, area and date, pick a slot, see the full price, pay online and get a booking reference. Beyond bookings, they can find players, join teams and follow tournaments with live scores and leaderboards. Venue owners run their turfs from a separate partner portal, and the platform team works from an admin panel. It is five apps in one codebase: the player website, an Android app, the partner portal, the admin panel, and an API with a background job worker.",
        techStack: [
            "Next.js",
            "Expo",
            "React",
            "TypeScript",
            "Express",
            "MongoDB",
            "Redis",
            "BullMQ",
            "TanStack Query",
            "Tailwind CSS",
        ],
        features: [
            "Turf booking: filter by sport, area and date, pick a slot, pay online",
            "Teams, player search, tournaments, live scores and leaderboards",
            "Partner portal for turf owners to manage their venues",
            "Admin and super-admin panel",
            "Android app (Expo) alongside the website",
            "Background worker (BullMQ + Redis) for notifications and scheduled jobs",
        ],
        liveLink: "https://urbanarena.in",
        image: "/projectimages/urbanarena.png",
        featured: true,
        projectType: "Client",
    },

    {
        id: "16",
        title: "ChitraRealm",
        slug: "chitrarealm",
        description:
            "An AI storytelling app for kids aged 4–12: the child picks the characters and the plot, and the app writes, illustrates and narrates the story. On the web, Google Play and the App Store.",
        longDescription:
            "ChitraRealm turns children into authors. Each story is generated from the child's profile (name, age, reading level and interests), then illustrated and read aloud with the current sentence highlighted. Children can also turn a drawing into a story, follow a daily series that keeps continuity between episodes, make comics, and tap any word for its meaning. Stories come in ten Indian and English languages, with no ads and no open chat. Behind it, a FastAPI backend runs LangGraph multi-agent workflows on Gemini for writing and image models for illustration, serving a React web app and an Expo mobile app.",
        techStack: [
            "Python",
            "FastAPI",
            "LangGraph",
            "Gemini",
            "React",
            "React Native",
            "Expo",
            "Firestore",
            "Google Cloud Run",
        ],
        features: [
            "Personalised stories from the child's name, age, reading level and interests",
            "LangGraph multi-agent pipeline for writing, illustration and series continuity",
            "Read-aloud narration with the current sentence highlighted",
            "Drawing-to-story, daily series episodes and comic mode",
            "Ten Indian and English languages",
            "Web app plus Android and iOS apps",
        ],
        liveLink: "https://www.chitrarealm.in",
        image: "/projectimages/chitrarealm.png",
        featured: true,
        projectType: "Client",
    },

    {
        id: "17",
        title: "Imo Recharge",
        slug: "imo-recharge",
        description:
            "A mobile-first store for buying imo diamonds: customers enter their imo Profile ID, pick a pack and pay by UPI, and every paid order alerts staff on Telegram.",
        longDescription:
            "A mobile-first storefront for selling imo diamonds. Customers enter their imo Profile ID, pick a pack, apply a coupon and pay by UPI with no account needed. Each paid order is posted to a Telegram group with buttons to mark it delivered, and customers can track their order by its ID. An admin panel controls orders, packs, coupons, sales and site settings. The React front end and the Express API run together as a single Cloudflare Worker on one domain, backed by MongoDB Atlas, with payment-gateway webhooks and a scheduled job that re-checks pending payments.",
        techStack: [
            "React",
            "Vite",
            "Tailwind CSS",
            "Express",
            "Mongoose",
            "Zod",
            "Cloudflare Workers",
            "MongoDB Atlas",
            "Telegram Bot API",
            "Vitest",
        ],
        features: [
            "Guest checkout: imo ID → pack → UPI payment, no account needed",
            "Payment-gateway webhooks plus a scheduled re-check of pending payments",
            "Telegram order alerts with inline buttons to mark orders delivered",
            "Order tracking by order ID or imo Profile ID",
            "Admin panel: orders, packs, coupons, sales, settings and CSV export",
            "Site and API served from one Cloudflare Worker",
        ],
        liveLink: "https://imo.recharges.workers.dev/",
        // The live site shows the client's name, photo and phone number, so
        // the detail page shows the cover image instead of embedding it.
        embedLive: false,
        image: "/projectimages/imorecharge.png",
        featured: false,
        projectType: "Client",
    },

    {
        id: "7",
        title: "Kulaswamini",
        slug: "kulaswamini",
        description:
            "A comprehensive educational platform featuring course management, PYQs, secure payments, and live class integration.",
        longDescription:
            "A robust full-stack e-learning platform developed to facilitate seamless education delivery. It features dedicated student and admin dashboards, integrated live class access via a secure Zoom gateway, automated email OTP verification for secure signups, and international payment processing through PayPal for courses, PYQs, and notes.",
        techStack: [
            "Next.js",
            "Node.js",
            "Express.js",
            "PostgreSQL",
            "Prisma",
            "Tailwind CSS",
            "Redis",
        ],
        features: [
            "Secure Zoom Gateway Integration",
            "International Payments via PayPal",
            "Automated Email OTP & Purchase Receipts",
            "Admin & Student Dashboards",
            "Course, Notes & PYQ Management",
            "Dynamic Coupon Management System",
        ],
        liveLink: "https://kulaswamini.com",
        image: "/projectimages/kulaswamini.png",
        featured: true,
        projectType: "Client",
    },

    {
        id: "8",
        title: "Farhan Shoe Center",
        slug: "fsc",
        description:
            "A modern e-commerce platform and PWA for a premium footwear collection.",
        longDescription:
            "Farhan Shoe Center (FSC) is a comprehensive e-commerce solution featuring a Next.js Progressive Web App (PWA) for a seamless, app-like mobile experience. It includes a dedicated React/Vite admin dashboard for efficiently managing products, categories, and viewing store statistics. The backend is powered by Node.js, Express, and MongoDB, utilizing Cloudinary for optimized image hosting and JWT for secure authentication.",
        techStack: [
            "Next.js",
            "React",
            "Tailwind CSS",
            "Zustand",
            "Node.js",
            "Express",
            "MongoDB",
        ],
        features: [
            "Progressive Web App (PWA) support for mobile",
            "Dynamic product catalog and category filtering",
            "Shopping cart and state management with Zustand",
            "Secure admin dashboard for inventory and stats",
            "Cloudinary integration for image uploads",
            "JWT-based secure authentication",
        ],
        liveLink: "https://farhanshoecenter.vercel.app/",
        image: "/projectimages/farhanshoecenter.png",
        featured: true,
        projectType: "Client",
    },

    {
        id: "9",
        title: "TravChat",
        slug: "travchat",
        description:
            "A WhatsApp-like chat application (Web + Mobile) built with Expo and MERN stack.",
        longDescription:
            "TravChat is a robust chat application available on both Web and Mobile platforms. It mimics WhatsApp's core functionality, enabling 1-to-1 messaging, admin broadcasts, and secure login. It explores advanced concepts like the Signal Protocol and ephemeral status updates.",
        techStack: ["React Native (Expo)", "Express", "MongoDB", "Socket.io"],
        features: [
            "1-to-1 real-time messaging",
            "Admin broadcast to 1000+ users in one click",
            "OTP-based phone login",
            "Push notifications",
            "Admin with extra privileges",
        ],
        // No live link provided for app
        image: "/projectimages/travchat.png",
        featured: false,
        projectType: "Client",
    },

    {
        id: "10",
        title: "Alresala Tailoring",
        slug: "alresala",
        description:
            "A shop management system automating bookings, delivery, and expenses.",
        longDescription:
            "A highly efficient Tailoring Shop Management System developed for a UAE-based client. It automates key business processes like booking, delivery tracking, and expense management, reducing manual managerial effort by approximately 70%.",
        techStack: [
            "React.js",
            "Node.js",
            "Express.js",
            "MongoDB",
            "Redux",
            "Tailwind CSS",
        ],
        features: [
            "Booking Management & Tracking",
            "Automated Delivery Status based on payment",
            "Service Listing Management",
            "Expense Tracking & Analysis",
            "Advanced Filters for rapid data access",
            "Dynamic total calculations",
        ],
        // Client project, may not have public link
        image: "/projectimages/alresala.png",
        featured: false,
        projectType: "Client",
    },
];
