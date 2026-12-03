import Image from "next/image";
import Link from "next/link";
import { resumeUrl } from "@/data/socials";
import { stats } from "@/data/home";
import { projects } from "@/data/projects";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

export function Hero() {
    return (
        <div className="wall relative overflow-hidden">
            {/* Dark from the left on wide screens, from the top on narrow ones, so text never sits on red. */}
            <div
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(180deg,#0e0c0c_0%,rgba(14,12,12,.9)_45%,rgba(14,12,12,.55)_65%,rgba(14,12,12,.15)_100%)] lg:bg-[linear-gradient(90deg,#0e0c0c_0%,rgba(14,12,12,.88)_34%,rgba(14,12,12,.2)_62%,rgba(14,12,12,0)_80%)]"
            />
            <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[120px] bg-gradient-to-b from-background to-transparent" />
            <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent" />

            <section
                id="top"
                className="relative z-[1] mx-auto flex max-w-[1240px] flex-wrap items-center gap-14 px-5 pt-12 pb-[88px] sm:px-10 sm:pt-14"
            >
                <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-7">
                    <p className="eyebrow rise flex items-center gap-2.5" style={d(0)}>
                        <span className="size-2 rounded-full bg-primary" />
                        Software Engineer · Ethara AI
                    </p>
                    <h1
                        className="rise rise-lcp max-w-[14ch] text-[clamp(40px,4.6vw,66px)] leading-[1.04] font-light tracking-[-.035em]"
                        style={d(80)}
                    >
                        Shipping <strong className="font-semibold">full-stack</strong> products to{" "}
                        <strong className="font-semibold">real users</strong>, on the web and{" "}
                        <strong className="font-semibold">Play Store</strong>.
                    </h1>
                    <p className="rise max-w-[48ch] text-lg leading-relaxed text-muted-foreground" style={d(160)}>
                        I&apos;m Mohd Rafey. I founded StudentSenior and grew it to {stats.users} users, ship React
                        Native apps with {stats.downloads} downloads, and build open-source tools like Waqt.
                    </p>
                    <div className="rise flex flex-wrap items-center gap-3" style={d(240)}>
                        <Link href="#contact" className="btn btn-primary">
                            Let&apos;s talk
                        </Link>
                        <a href={resumeUrl} target="_blank" rel="noopener noreferrer" className="group btn btn-ghost">
                            Download résumé
                            <svg
                                className="transition-transform duration-300 group-hover:translate-y-0.5"
                                width="16"
                                height="16"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.8"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                            >
                                <path d="M12 4v12M6 10l6 6 6-6M5 20h14" />
                            </svg>
                        </a>
                    </div>
                    <dl className="rise flex flex-wrap gap-9 border-t border-line pt-7" style={d(320)}>
                        <Stat value={stats.users} label="StudentSenior users" />
                        <Stat value={stats.downloads} label="Play Store downloads" />
                        <Stat value={String(projects.length)} label="projects shipped" />
                    </dl>
                </div>

                <div className="relative h-[620px] min-w-[300px] flex-[0_1_480px] overflow-hidden rounded-3xl border border-white/[.14] bg-[#1a1515] shadow-[0_30px_80px_rgba(0,0,0,.5)] max-sm:h-[520px]">
                    <div className="settle absolute inset-0">
                        <Image
                            src="/rafey-graduation.jpg"
                            alt="Mohd Rafey throwing his graduation cap in the air"
                            fill
                            preload
                            sizes="(max-width: 640px) 92vw, 480px"
                            className="origin-[25%_30%] scale-[1.33] object-cover"
                        />
                    </div>
                    <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[140px] bg-gradient-to-b from-transparent to-[rgba(20,8,8,.75)]" />
                    <p className="absolute bottom-[22px] left-6 m-0 flex items-center gap-2.5 font-mono text-xs text-foreground">
                        <span className="size-2 rounded-full bg-primary" />
                        Class of 2026 · open to freelance
                    </p>
                </div>
            </section>
        </div>
    );
}

function Stat({ value, label }: { value: string; label: string }) {
    return (
        <div className="flex flex-col-reverse gap-1">
            <dt className="font-mono text-xs text-muted-foreground">{label}</dt>
            <dd className="m-0 text-[30px] font-light tracking-[-.03em]">{value}</dd>
        </div>
    );
}
