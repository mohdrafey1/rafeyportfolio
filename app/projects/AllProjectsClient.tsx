"use client";

import { useMemo, useState } from "react";
import { m } from "framer-motion";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { EASE_OUT } from "@/components/motion/Reveal";
import { Project } from "@/types";

const FILTERS = ["All", "Personal", "Client"] as const;
type FilterType = (typeof FILTERS)[number];

export default function AllProjectsClient({ projects }: { projects: Project[] }) {
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState<FilterType>("All");

    const filtered = useMemo(() => {
        const q = search.trim().toLowerCase();
        return projects.filter((p) => {
            const matchesFilter = filter === "All" || p.projectType === filter;
            const matchesSearch =
                q === "" ||
                p.title.toLowerCase().includes(q) ||
                p.description.toLowerCase().includes(q) ||
                p.techStack.some((t) => t.toLowerCase().includes(q));
            return matchesFilter && matchesSearch;
        });
    }, [projects, search, filter]);

    const count = (f: FilterType) => (f === "All" ? projects.length : projects.filter((p) => p.projectType === f).length);

    return (
        <div className="mx-auto max-w-[1240px] px-5 pt-14 pb-24 sm:px-10">
            <header className="rise rise-lcp mb-12 flex flex-col gap-4">
                <p className="eyebrow m-0">All work</p>
                <h1 className="m-0 text-[clamp(40px,5vw,64px)] leading-[1.04] font-light tracking-[-.035em]">
                    Every project I&apos;ve <strong className="font-semibold">built</strong>
                </h1>
                <p className="m-0 max-w-[52ch] text-lg leading-relaxed text-muted-foreground">
                    Products I run, open-source tools, games and client platforms, across web and mobile.
                </p>
            </header>

            <div className="rise mb-12 flex flex-wrap items-center justify-between gap-4" style={{ "--d": "100ms" } as React.CSSProperties}>
                <label className="relative w-full sm:max-w-sm">
                    <span className="sr-only">Search projects</span>
                    <svg className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-muted-foreground" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                        <circle cx="11" cy="11" r="7" />
                        <path d="M20 20l-3.5-3.5" />
                    </svg>
                    <input
                        type="search"
                        placeholder="Search by name or tech"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="h-12 w-full rounded-xl border border-border bg-card pr-4 pl-11 text-[15px] text-foreground transition-colors placeholder:text-muted-foreground focus:border-[#5a4a47] focus:outline-none"
                    />
                </label>
                <div role="group" aria-label="Filter by type" className="flex gap-0.5 rounded-[13px] border border-white/[.07] bg-white/[.035] p-[3px]">
                    {FILTERS.map((f) => (
                        <button
                            key={f}
                            type="button"
                            aria-pressed={filter === f}
                            onClick={() => setFilter(f)}
                            className={`inline-flex h-11 items-center gap-1.5 rounded-[10px] px-4 text-sm transition-colors duration-200 ${
                                filter === f ? "bg-white/[.09] text-[#f7f1ee]" : "text-soft hover:text-[#f7f1ee]"
                            }`}
                        >
                            {f}
                            <span className="font-mono text-xs text-muted-foreground">{count(f)}</span>
                        </button>
                    ))}
                </div>
            </div>

            <p className="sr-only" aria-live="polite">
                {filtered.length} {filtered.length === 1 ? "project" : "projects"} shown
            </p>

            {filtered.length > 0 ? (
                <m.div
                    key={filter}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, ease: EASE_OUT }}
                    className="grid gap-x-12 gap-y-[72px] md:grid-cols-2"
                >
                    {filtered.map((p) => (
                        <ProjectCard
                            key={p.slug}
                            title={p.title}
                            href={`/projects/${p.slug}`}
                            summary={p.description}
                            badge={p.projectType}
                            tags={p.techStack.slice(0, 3)}
                            image={p.image}
                        />
                    ))}
                </m.div>
            ) : (
                <div className="rounded-[18px] border border-border bg-card px-6 py-16 text-center">
                    <p className="m-0 text-lg">No projects match “{search}”.</p>
                    <p className="m-0 mt-2 text-muted-foreground">Try another name or technology, or clear the filter.</p>
                </div>
            )}
        </div>
    );
}
