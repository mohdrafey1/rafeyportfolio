import Link from "next/link";
import { homeProjects } from "@/data/home";
import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const cards = homeProjects.map((h) => {
    const p = projects.find((x) => x.slug === h.slug);
    if (!p) throw new Error(`homeProjects: no project with slug "${h.slug}"`);
    return { ...h, title: p.title, image: p.image };
});
const left = cards.slice(0, 3);
const right = cards.slice(3);

export function Work() {
    return (
        <section id="work" className="mx-auto max-w-[1240px] px-5 pt-[120px] pb-10 sm:px-10">
            <div className="mb-16 flex flex-wrap items-end justify-between gap-6">
                <SectionHeading eyebrow="Work">
                    Products, tools &amp; <strong className="font-semibold">client work</strong>
                </SectionHeading>
                <Reveal>
                    <Link href="/projects" className="group btn btn-ghost btn-sm">
                        All {projects.length} projects
                        <svg className="nudge" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M7 17L17 7M9 7h8v8" />
                        </svg>
                    </Link>
                </Reveal>
            </div>

            <div className="flex flex-wrap gap-x-12 gap-y-[72px]">
                {[left, right].map((column, c) => (
                    <div key={c} className={`flex min-w-0 flex-[1_1_440px] flex-col gap-[88px] ${c === 1 ? "lg:pt-40" : ""}`}>
                        {column.map((card) => (
                            <Reveal key={card.slug}>
                                <ProjectCard {...card} />
                            </Reveal>
                        ))}
                    </div>
                ))}
            </div>
        </section>
    );
}
