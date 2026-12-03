"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { resumeUrl } from "@/data/socials";

const SECTIONS = [
    { id: "work", label: "Work" },
    { id: "why", label: "Why me" },
    { id: "experience", label: "Experience" },
    { id: "open-source", label: "Open source" },
] as const;
type SectionId = (typeof SECTIONS)[number]["id"];

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

export function Header() {
    const pathname = usePathname();
    const onHome = pathname === "/";
    const [seenSection, setSeenSection] = useState<SectionId | null>(null);
    // On the home page, the section being read; on project pages, "Work".
    const active: SectionId | null = onHome ? seenSection : pathname.startsWith("/projects") ? "work" : null;
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    // Which section is being read: the one crossing the middle band of the screen.
    useEffect(() => {
        if (!onHome) return;
        const seen = new Map<string, boolean>();
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((e) => seen.set(e.target.id, e.isIntersecting));
                const current = SECTIONS.find((s) => seen.get(s.id));
                setSeenSection(current ? current.id : null);
            },
            { rootMargin: "-45% 0px -50% 0px" }
        );
        SECTIONS.forEach((s) => {
            const el = document.getElementById(s.id);
            if (el) observer.observe(el);
        });
        return () => observer.disconnect();
    }, [onHome]);

    // A firmer background once the page has moved.
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 8);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    // Close the phone menu on Escape (links close it themselves).
    useEffect(() => {
        if (!menuOpen) return;
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [menuOpen]);

    // Sliding highlight behind the active link.
    const groupRef = useRef<HTMLDivElement>(null);
    const linkRefs = useRef(new Map<string, HTMLAnchorElement>());
    const [pill, setPill] = useState<{ x: number; w: number } | null>(null);
    const measure = useCallback(() => {
        const link = active ? linkRefs.current.get(active) : null;
        const group = groupRef.current;
        if (!link || !group) return setPill(null);
        setPill({ x: link.offsetLeft, w: link.offsetWidth });
    }, [active]);
    useIsoLayoutEffect(measure, [measure]);
    useEffect(() => {
        window.addEventListener("resize", measure);
        return () => window.removeEventListener("resize", measure);
    }, [measure]);

    const href = (id: string) => (onHome ? `#${id}` : `/#${id}`);

    return (
        <header className="sticky top-0 z-50 bg-[linear-gradient(to_bottom,rgba(14,12,12,.9)_0%,rgba(14,12,12,.6)_60%,rgba(14,12,12,0)_100%)] px-3 pt-3.5 pb-2 sm:px-6">
            <nav
                aria-label="Main"
                className={`relative mx-auto flex h-[66px] max-w-[1240px] items-center justify-between gap-4 rounded-[18px] border pl-3 pr-2.5 backdrop-blur-[14px] transition-[background-color,box-shadow,border-color] duration-300 ${
                    scrolled
                        ? "border-white/[.12] bg-[rgba(22,18,18,.9)] shadow-[inset_0_1px_0_rgba(255,255,255,.05),0_18px_40px_rgba(0,0,0,.45)]"
                        : "border-white/[.09] bg-[rgba(22,18,18,.8)] shadow-[inset_0_1px_0_rgba(255,255,255,.05),0_10px_28px_rgba(0,0,0,.3)]"
                }`}
            >
                <Link href="/" onClick={() => setMenuOpen(false)} className="flex items-center gap-3" aria-label="Mohd Rafey, home">
                    <span className="wall-sm flex size-10 items-center justify-center rounded-[11px] border border-[rgba(255,200,190,.28)] font-mono text-[13px] font-medium text-[#f7f1ee]">
                        MR
                    </span>
                    <span className="flex flex-col gap-0.5">
                        <span className="text-[15px] font-medium leading-tight">Mohd Rafey</span>
                        <span className="hidden font-mono text-[11px] leading-tight text-muted-foreground sm:block">
                            Software Engineer
                        </span>
                    </span>
                </Link>

                <div
                    ref={groupRef}
                    className="relative hidden gap-0.5 rounded-[13px] border border-white/[.07] bg-white/[.035] p-[3px] lg:flex"
                >
                    <span
                        aria-hidden="true"
                        className="absolute top-[3px] left-0 h-11 rounded-[10px] bg-white/[.09] transition-[transform,width,opacity] duration-500 ease-[cubic-bezier(.22,1,.36,1)]"
                        style={{
                            width: pill?.w ?? 0,
                            transform: `translateX(${pill?.x ?? 0}px)`,
                            opacity: pill ? 1 : 0,
                        }}
                    />
                    {SECTIONS.map((s) => (
                        <Link
                            key={s.id}
                            href={href(s.id)}
                            ref={(el) => {
                                if (el) linkRefs.current.set(s.id, el);
                            }}
                            aria-current={active === s.id ? "true" : undefined}
                            className={`relative inline-flex h-11 items-center rounded-[10px] px-4 text-sm transition-colors duration-200 ${
                                active === s.id ? "text-[#f7f1ee]" : "text-soft hover:text-[#f7f1ee]"
                            }`}
                        >
                            {s.label}
                        </Link>
                    ))}
                </div>

                <div className="flex items-center gap-1">
                    <a
                        href={resumeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group hidden h-11 items-center gap-2 rounded-[10px] px-3.5 text-sm text-soft transition-colors hover:text-[#f7f1ee] sm:inline-flex"
                    >
                        Résumé
                        <DownloadIcon />
                    </a>
                    <Link href={href("contact")} onClick={() => setMenuOpen(false)} className="group btn btn-primary btn-sm h-[46px] rounded-xl max-[380px]:px-3.5">
                        Let&apos;s talk
                        <ArrowIcon />
                    </Link>
                    <button
                        type="button"
                        className="inline-flex size-11 items-center justify-center rounded-xl border border-white/10 text-foreground lg:hidden"
                        aria-expanded={menuOpen}
                        aria-controls="site-menu"
                        aria-label={menuOpen ? "Close menu" : "Open menu"}
                        onClick={() => setMenuOpen((o) => !o)}
                    >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                            <path
                                className="origin-center transition-transform duration-300"
                                style={{ transform: menuOpen ? "translateY(4px) rotate(45deg)" : "none" }}
                                d="M4 8h16"
                            />
                            <path
                                className="origin-center transition-transform duration-300"
                                style={{ transform: menuOpen ? "translateY(-4px) rotate(-45deg)" : "none" }}
                                d="M4 16h16"
                            />
                        </svg>
                    </button>
                </div>

                {/* Phone and tablet menu */}
                <div
                    id="site-menu"
                    hidden={!menuOpen}
                    className="menu-in absolute inset-x-0 top-[calc(100%+8px)] rounded-[18px] border border-white/10 bg-[#161212] p-2 shadow-[0_18px_40px_rgba(0,0,0,.5)] lg:hidden"
                >
                    <ul className="flex flex-col">
                        {SECTIONS.map((s) => (
                            <li key={s.id}>
                                <Link
                                    href={href(s.id)}
                                    onClick={() => setMenuOpen(false)}
                                    className="flex h-12 items-center rounded-xl px-4 text-[15px] text-soft hover:bg-white/5 hover:text-foreground"
                                >
                                    {s.label}
                                </Link>
                            </li>
                        ))}
                        <li>
                            <Link
                                href="/coding-activity"
                                onClick={() => setMenuOpen(false)}
                                className="flex h-12 items-center rounded-xl px-4 text-[15px] text-soft hover:bg-white/5 hover:text-foreground"
                            >
                                Coding activity
                            </Link>
                        </li>
                        <li className="mt-1 flex gap-2 border-t border-white/[.07] p-2 pt-3">
                            <a href={resumeUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-sm flex-1">
                                Résumé
                            </a>
                            <Link href={href("contact")} onClick={() => setMenuOpen(false)} className="btn btn-primary btn-sm flex-1">
                                Let&apos;s talk
                            </Link>
                        </li>
                    </ul>
                </div>
            </nav>
        </header>
    );
}

function ArrowIcon() {
    return (
        <svg className="nudge" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M7 17L17 7M9 7h8v8" />
        </svg>
    );
}

function DownloadIcon() {
    return (
        <svg className="transition-transform duration-300 group-hover:translate-y-0.5" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 4v12M6 10l6 6 6-6M5 20h14" />
        </svg>
    );
}
