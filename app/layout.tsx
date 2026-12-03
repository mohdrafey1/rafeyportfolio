import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { IntroLoader, introScript } from "@/components/layout/IntroLoader";
import { MotionProvider } from "@/components/motion/MotionProvider";
import {
    generatePersonSchema,
    generateWebsiteSchema,
    createJsonLd,
} from "@/lib/structured-data";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });

export const viewport: Viewport = {
    themeColor: "#0e0c0c",
    colorScheme: "dark",
};

const siteUrl = "https://rafey.space";
const siteName = "Mohd Rafey - Full Stack Developer Portfolio";
const siteDescription =
    "Mohd Rafey, Software Engineer at Ethara AI and founder of StudentSenior (30K+ users). Full-stack web and mobile apps with Next.js, Node.js and React Native.";

export const metadata: Metadata = {
    metadataBase: new URL(siteUrl),
    title: {
        default: siteName,
        template: `%s | Rafey Portfolio`,
    },
    description: siteDescription,
    keywords: [
        "Full Stack Developer",
        "Software Engineer",
        "React Developer",
        "Next.js Developer",
        "Node.js Developer",
        "TypeScript",
        "MongoDB",
        "Web Development",
        "Frontend Developer",
        "Backend Developer",
        "Mohd Rafey",
        "Portfolio",
        "JavaScript",
        "MERN Stack",
        "Rafey Developer",
        "Rafey Shaikh",
        "Mohd Rafey Shaikh",
        "Mohammad Rafey",
        "rafey.space",
        "Rafey",
        "Rafeyspace",
    ],
    authors: [{ name: "Mohd Rafey", url: siteUrl }],
    creator: "Mohd Rafey",
    publisher: "Mohd Rafey",
    formatDetection: {
        email: false,
        address: false,
        telephone: false,
    },
    openGraph: {
        type: "website",
        locale: "en_US",
        url: siteUrl,
        siteName,
        title: siteName,
        description: siteDescription,
        images: [
            {
                url: `${siteUrl}/og-image.jpg`,
                width: 1200,
                height: 630,
                alt: "Mohd Rafey, Software Engineer at Ethara AI and founder of StudentSenior",
                type: "image/jpeg",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: siteName,
        description: siteDescription,
        images: [`${siteUrl}/og-image.jpg`],
        creator: "@MohdRafey72",
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
        },
    },
    icons: {
        icon: [
            { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
            { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
        ],
        apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
        other: [
            {
                rel: "android-chrome-192x192",
                url: "/android-chrome-192x192.png",
            },
            {
                rel: "android-chrome-512x512",
                url: "/android-chrome-512x512.png",
            },
        ],
    },
    manifest: "/manifest.webmanifest",
};

// Structured Data
const personSchema = generatePersonSchema({
    name: "Mohd Rafey",
    jobTitle: "Software Engineer",
    url: siteUrl,
    email: "mohdrafey600@gmail.com",
    image: `${siteUrl}/pic.jpg`,
    description:
        "Software Engineer at Ethara AI and founder of StudentSenior, building full-stack web and mobile apps.",
    sameAs: [
        "https://github.com/mohdrafey1",
        "https://www.linkedin.com/in/mohdrafey1",
        "https://x.com/MohdRafey72",
    ],
    worksFor: "Ethara AI",
    alumniOf: "Integral University, Lucknow",
});

const websiteSchema = generateWebsiteSchema(siteUrl, siteName, siteDescription);

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        // The intro script adds a class to <html> before React hydrates.
        <html lang="en" className={`${geist.variable} ${geistMono.variable}`} suppressHydrationWarning>
            <head>
                <script dangerouslySetInnerHTML={{ __html: introScript }} />
                {/* Without JS, scroll reveals never run: show everything. */}
                <noscript>
                    <style>{"[data-reveal]{opacity:1!important;transform:none!important}"}</style>
                </noscript>
                <script type="application/ld+json" dangerouslySetInnerHTML={createJsonLd(personSchema)} />
                <script type="application/ld+json" dangerouslySetInnerHTML={createJsonLd(websiteSchema)} />
            </head>
            <body className="bg-background font-sans text-foreground antialiased">
                <a
                    href="#main"
                    className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:rounded-lg focus:bg-foreground focus:px-4 focus:py-2 focus:text-ink"
                >
                    Skip to content
                </a>
                <IntroLoader />
                <MotionProvider>
                    <Header />
                    <main id="main" className="min-h-[60vh]">
                        {children}
                    </main>
                    <Footer />
                </MotionProvider>
            </body>
        </html>
    );
}
