import Image from "next/image";
import Link from "next/link";
import { Project } from "@/types";
import { projects } from "@/data/projects";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;
// Phones: two equal buttons on one row. Tablets: as before. Large screens: fill the card.
const btnFit = "max-sm:h-11 max-sm:flex-1 max-sm:gap-2 max-sm:px-4 max-sm:text-sm max-sm:whitespace-nowrap lg:flex-1 lg:px-5 lg:whitespace-nowrap";

export function ProjectView({ project }: { project: Project }) {
    const index = projects.findIndex((p) => p.slug === project.slug);
    const next = projects[(index + 1) % projects.length];
    const words = project.title.split(" ");
    const lastWord = words.length > 1 ? words.pop() : null;
    const host = project.liveLink ? new URL(project.liveLink).host.replace(/^www\./, "") : null;
    const hasLinks = Boolean(project.liveLink || project.githubLink);
    const story = project.storybehindproject
        ?.split(/\n\s*\n/)
        .map((s) => s.trim())
        .filter(Boolean);

    return (
        <article>
            <div className="mx-auto max-w-[1240px] px-5 sm:px-10">
                {/* Phones: compact, with the buttons in the first screen. Tablets: unchanged.
                    Large screens: the details and buttons fill the right side. */}
                <header className="pt-6 pb-8 sm:pt-12 sm:pb-14 lg:grid lg:grid-cols-[minmax(0,1fr)_420px] lg:items-end lg:gap-x-16">
                    <div className="flex min-w-0 flex-col gap-3 sm:gap-7">
                        <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-start sm:gap-7">
                            <Link
                                href="/projects"
                                className="rise group inline-flex min-h-11 items-center gap-2 text-sm text-soft transition-colors hover:text-foreground"
                            >
                                <svg className="transition-transform duration-300 group-hover:-translate-x-0.5" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                    <path d="M19 12H5M11 6l-6 6 6 6" />
                                </svg>
                                All work
                            </Link>
                            <p className="eyebrow rise m-0" style={d(40)}>
                                {project.projectType === "Client" ? "Client project" : "Personal project"}
                            </p>
                        </div>
                        <h1 className="rise rise-lcp m-0 text-[36px] leading-[1.04] font-light tracking-[-.04em] sm:text-[clamp(48px,7vw,96px)] sm:leading-[.98] sm:tracking-[-.045em]" style={d(80)}>
                            {words.join(" ")}
                            {lastWord && (
                                <>
                                    {" "}
                                    <strong className="font-semibold">{lastWord}</strong>
                                </>
                            )}
                        </h1>
                        <p className="rise m-0 max-w-[40ch] text-[17px] leading-relaxed font-light text-soft sm:text-[22px] sm:leading-normal" style={d(140)}>
                            {project.description}
                        </p>
                    </div>

                    <div
                        className={`rise flex flex-col gap-6 ${hasLinks ? "mt-5 sm:mt-7" : "mt-6 sm:mt-14"} sm:gap-14 lg:mt-0 lg:flex-col-reverse lg:gap-6 lg:rounded-[18px] lg:border lg:border-border lg:bg-card lg:p-7`}
                        style={d(200)}
                    >
                        {hasLinks && (
                            <div className="flex flex-wrap gap-2.5 sm:gap-3">
                                {project.liveLink && (
                                    <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className={`group btn btn-primary ${btnFit}`}>
                                        Visit the site
                                        <ArrowIcon />
                                    </a>
                                )}
                                {project.githubLink && (
                                    <a href={project.githubLink} target="_blank" rel="noopener noreferrer" className={`group btn btn-ghost ${btnFit}`}>
                                        Source on GitHub
                                        <ArrowIcon />
                                    </a>
                                )}
                            </div>
                        )}
                        <dl className="m-0 grid divide-y divide-line border-y border-line sm:max-lg:grid-cols-3 sm:max-lg:gap-x-6 sm:max-lg:divide-y-0 lg:border-0">
                            <Meta label="Type" value={project.projectType === "Client" ? "Client work" : "Personal project"} />
                            <Meta label="Built with" value={project.techStack.slice(0, 4).join(" · ")} />
                            <Meta label="Live at" value={host ?? "Not public"} />
                        </dl>
                    </div>
                </header>
            </div>

            {project.image && (
                <div className="mx-auto max-w-[1320px] px-5 sm:px-10">
                    <div className="rise rise-lcp wall overflow-hidden rounded-[18px] border border-[#3a1512] px-4 pt-4 sm:rounded-[22px] sm:px-[72px] sm:pt-[72px]" style={d(320)}>
                        <div className="relative aspect-[1920/870] overflow-hidden rounded-t-xl shadow-[0_30px_80px_rgba(0,0,0,.6)]">
                            <Image src={project.image} alt={`${project.title} screenshot`} fill preload sizes="(max-width: 1320px) 92vw, 1176px" className="object-cover object-top" />
                        </div>
                    </div>
                </div>
            )}

            <div className="mx-auto max-w-[1240px] px-5 sm:px-10">
                <section className="flex flex-wrap gap-10 pt-14 sm:gap-16 sm:pt-[120px]">
                    <Reveal className="flex min-w-0 flex-[1.3_1_480px] flex-col gap-4 sm:gap-5">
                        <p className="eyebrow m-0">{story ? "The story" : "Overview"}</p>
                        {story ? (
                            story.map((para, i) => (
                                <p key={i} className="m-0 text-base leading-[1.7] whitespace-pre-line text-soft sm:text-[17px]">
                                    {para}
                                </p>
                            ))
                        ) : (
                            <p className="m-0 text-base leading-[1.7] text-soft sm:text-[17px]">{project.longDescription ?? project.description}</p>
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
                    <section className="pt-14 sm:pt-[100px]">
                        <Reveal>
                            <h2 className="eyebrow m-0 mb-4 font-normal sm:mb-8">What it does</h2>
                        </Reveal>
                        <Stagger as="ol" className="m-0 grid list-none gap-x-12 p-0 md:grid-cols-2">
                            {project.features.map((f, i) => (
                                <StaggerItem as="li" key={f} className="flex gap-4 border-b border-[#241e1d] py-4 sm:gap-5 sm:py-5">
                                    <span className="w-7 flex-none font-mono text-[13px] leading-[1.8] text-muted-foreground">
                                        {String(i + 1).padStart(2, "0")}
                                    </span>
                                    <span className="text-base leading-relaxed sm:text-[17px]">{f}</span>
                                </StaggerItem>
                            ))}
                        </Stagger>
                    </section>
                )}

                {next && next.slug !== project.slug && (
                    <section className="pt-14 pb-16 sm:pt-[100px] sm:pb-[120px]">
                        <Reveal>
                            <Link
                                href={`/projects/${next.slug}`}
                                className="group wall-sm flex flex-wrap items-center gap-6 rounded-[18px] border border-[#3a1512] p-6 sm:gap-10 sm:rounded-[22px] sm:p-12"
                            >
                                <div className="flex flex-[1_1_320px] flex-col gap-2.5 sm:gap-3.5">
                                    <p className="eyebrow m-0 text-[#ead9d5]">Next project</p>
                                    <p className="m-0 text-[32px] leading-none font-light tracking-[-.04em] text-[#f7f1ee] sm:text-[clamp(40px,5vw,56px)]">
                                        {next.title} <span className="nudge inline-block" aria-hidden="true">→</span>
                                    </p>
                                    <p className="m-0 max-w-[40ch] text-[15px] leading-relaxed text-[#ead9d5] sm:text-base">{next.description}</p>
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
        <div className="flex items-baseline justify-between gap-6 py-3 sm:max-lg:flex-col sm:max-lg:justify-start sm:max-lg:gap-2 sm:max-lg:py-6 sm:max-lg:pr-6 lg:py-3.5 lg:first:pt-0">
            <dt className="flex-none font-mono text-xs text-muted-foreground">{label}</dt>
            <dd className="m-0 text-right text-[15px] sm:max-lg:text-left sm:max-lg:text-base">{value}</dd>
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
