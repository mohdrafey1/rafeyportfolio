import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { StackStrip } from "@/components/sections/StackStrip";
import { Work } from "@/components/sections/Work";
import { WhyMe } from "@/components/sections/WhyMe";
import { Experience } from "@/components/sections/Experience";
import { OpenSource } from "@/components/sections/OpenSource";
import { Certifications } from "@/components/sections/Certifications";
import { Contact } from "@/components/sections/Contact";

export const metadata: Metadata = {
    alternates: {
        canonical: "https://rafey.space",
    },
};

export default function Home() {
    return (
        <>
            <Hero />
            <StackStrip />
            <Work />
            <WhyMe />
            <Experience />
            <OpenSource />
            <Certifications />
            <Contact />
        </>
    );
}
