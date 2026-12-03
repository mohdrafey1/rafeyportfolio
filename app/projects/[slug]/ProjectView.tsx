import Image from "next/image";
import Link from "next/link";
import { Project } from "@/types";
import { projects } from "@/data/projects";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

export function ProjectView({ project }: { project: Project }) {
    const index = projects.findIndex((p) => p.slug === project.slug);
    const next = projects[(index + 1) % projects.length];
    const words = project.title.split(" ");
    const lastWord = words.length > 1 ? words.pop() : null;
    const host = project.liveLink ? new URL(project.liveLink).host.replace(/^www\./, "") : null;
    const story = project.storybehindproject
        ?.split(/\n\s*\n/)
        .map((s) => s.trim())
        .filter(Boolean);

    return (
        <article>
            <div className="mx-auto max-w-[1240px] px-5 sm:px-10">
                <header className="flex flex-col gap-7 pt-12 pb-14">
                    <Link
                        href="/projects"
                        className="rise group inline-flex min-h-11 items-center gap-2 self-start text-sm text-soft transition-colors hover:text-foreground"
                    >
                        <svg className="transition-transform duration-300 group-hover:-translate-x-0.5" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M19 12H5M11 6l-6 6 6 6" />
                        </svg>
                        All work
                    </Link>
                    <p className="eyebrow rise m-0" style={d(40)}>
                        {project.projectType === "Client" ? "Client project" : "Personal project"}
                    </p>
                    <h1 className="rise rise-lcp m-0 text-[clamp(48px,7vw,96px)] leading-[.98] font-light tracking-[-.045em]" style={d(80)}>
                        {words.join(" ")}
                        {lastWord && (
                            <>
                                {" "}
                                <strong className="font-semibold">{lastWord}</strong>
                            </>
                        )}
                    </h1>
                    <p className="rise m-0 max-w-[40ch] text-[22px] leading-normal font-light text-soft" style={d(140)}>
                        {project.description}
                    </p>
                    {(project.liveLink || project.githubLink) && (
                        <div className="rise flex flex-wrap gap-3" style={d(200)}>
                            {project.liveLink && (
                                <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className="group btn btn-primary">
                                    Visit the site
                                    <ArrowIcon />
                                </a>
                            )}
                            {project.githubLink && (
                                <a href={project.githubLink} target="_blank" rel="noopener noreferrer" className="group btn btn-ghost">
                                    Source on GitHub
                                    <ArrowIcon />
                                </a>
                            )}
                        </div>
                    )}
                </header>

                <dl className="rise m-0 mb-14 grid gap-x-6 border-y border-line sm:grid-cols-3" style={d(260)}>
                    <Meta label="Type" value={project.projectType === "Client" ? "Client work" : "Personal project"} />
                    <Meta label="Built with" value={project.techStack.slice(0, 4).join(" · ")} />
                    <Meta label="Live at" value={host ?? "Not public"} />
                </dl>
            </div>

            {project.image && (
                <div className="mx-auto max-w-[1320px] px-5 sm:px-10">
                    <div className="rise rise-lcp wall overflow-hidden rounded-[22px] border border-[#3a1512] px-5 pt-5 sm:px-[72px] sm:pt-[72px]" style={d(320)}>
                        <div className="relative aspect-[1920/870] overflow-hidden rounded-t-xl shadow-[0_30px_80px_rgba(0,0,0,.6)]">
                            <Image src={project.image} alt={`${project.title} screenshot`} fill preload sizes="(max-width: 1320px) 92vw, 1176px" className="object-cover object-top" />
                        </div>
                    </div>
                </div>
            )}

            <div className="mx-auto max-w-[1240px] px-5 sm:px-10">
                <section className="flex flex-wrap gap-16 pt-[120px]">
                    <Reveal className="flex min-w-0 flex-[1.3_1_480px] flex-col gap-5">
                        <p className="eyebrow m-0">{story ? "The story" : "Overview"}</p>
                        {story ? (
                            story.map((para, i) => (
                                <p key={i} className="m-0 text-[17px] leading-[1.7] whitespace-pre-line text-soft">
                                    {para}
                                </p>
                            ))
                        ) : (
                            <p className="m-0 text-[17px] leading-[1.7] text-soft">{project.longDescription ?? project.description}</p>
                        )}
                    </Reveal>
                    <Reveal className="flex min-w-0 flex-[1_1_320px] flex-col gap-4" delay={0.1}>
                        <p className="eyebrow m-0">Tech stack</p>
                        <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                            {project.techStack.map((t) => (
                                <li key={t} className="chip">
                                    {t}
                                </li>
                            ))}
                        </ul>
                        {story && project.longDescription && (
                            <p className="m-0 mt-4 text-[15px] leading-relaxed text-muted-foreground">{project.longDescription}</p>
                        )}
                    </Reveal>
                </section>

                {project.features && project.features.length > 0 && (
                    <section className="pt-[100px]">
                        <Reveal>
                            <h2 className="eyebrow m-0 mb-8 font-normal">What it does</h2>
                        </Reveal>
                        <Stagger as="ol" className="m-0 grid list-none gap-x-12 p-0 md:grid-cols-2">
                            {project.features.map((f, i) => (
                                <StaggerItem as="li" key={f} className="flex gap-5 border-b border-[#241e1d] py-5">
                                    <span className="w-7 flex-none font-mono text-[13px] leading-[1.8] text-muted-foreground">
                                        {String(i + 1).padStart(2, "0")}
                                    </span>
                                    <span className="text-[17px] leading-relaxed">{f}</span>
                                </StaggerItem>
                            ))}
                        </Stagger>
                    </section>
                )}

                {next && next.slug !== project.slug && (
                    <section className="pt-[100px] pb-[120px]">
                        <Reveal>
                            <Link
                                href={`/projects/${next.slug}`}
                                className="group wall-sm flex flex-wrap items-center gap-10 rounded-[22px] border border-[#3a1512] p-8 sm:p-12"
                            >
                                <div className="flex flex-[1_1_320px] flex-col gap-3.5">
                                    <p className="eyebrow m-0 text-[#ead9d5]">Next project</p>
                                    <p className="m-0 text-[clamp(40px,5vw,56px)] leading-none font-light tracking-[-.04em] text-[#f7f1ee]">
                                        {next.title} <span className="nudge inline-block" aria-hidden="true">→</span>
                                    </p>
                                    <p className="m-0 max-w-[40ch] text-base leading-relaxed text-[#ead9d5]">{next.description}</p>
                                </div>
                                {next.image && (
                                    <div className="relative aspect-[1920/870] min-w-0 flex-[1_1_420px] overflow-hidden rounded-xl shadow-[0_24px_60px_rgba(0,0,0,.55)] transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:-translate-y-1.5 sm:max-w-[560px]">
                                        <Image src={next.image} alt="" fill sizes="(max-width: 900px) 90vw, 560px" className="object-cover object-top" />
                                    </div>
                                )}
                            </Link>
                        </Reveal>
                    </section>
                )}
            </div>
        </article>
    );
}

function Meta({ label, value }: { label: string; value: string }) {
    return (
        <div className="flex flex-col gap-2 py-6 pr-6">
            <dt className="font-mono text-xs text-muted-foreground">{label}</dt>
            <dd className="m-0 text-base">{value}</dd>
        </div>
    );
}

function ArrowIcon() {
    return (
        <svg className="nudge" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M7 17L17 7M9 7h8v8" />
        </svg>
    );
}
