import Link from "next/link";
import { socials } from "@/data/socials";

const elsewhere = socials.filter((s) => s.platform !== "WhatsApp");

export function Footer() {
    return (
        <footer className="overflow-hidden border-t border-line">
            <div className="mx-auto flex max-w-[1240px] flex-col gap-10 px-5 pt-16 pb-10 sm:px-10">
                <div className="flex flex-wrap justify-between gap-8">
                    <div className="flex flex-col gap-2">
                        <p className="text-[32px] tracking-[-.02em]">Mohd Rafey</p>
                        <p className="text-[15px] text-muted-foreground">
                            Software Engineer at Ethara AI · Founder, StudentSenior
                        </p>
                    </div>
                    <nav aria-label="Elsewhere" className="flex flex-wrap items-center gap-x-7 gap-y-2 text-[15px]">
                        {elsewhere.map((s) => (
                            <a
                                key={s.platform}
                                href={s.url}
                                target={s.url.startsWith("http") ? "_blank" : undefined}
                                rel={s.url.startsWith("http") ? "noopener noreferrer" : undefined}
                                className="group inline-flex items-center gap-1 transition-colors hover:text-primary"
                            >
                                {s.platform === "Email" ? "Email" : s.platform}
                                {s.url.startsWith("http") && <span className="nudge" aria-hidden="true">↗</span>}
                            </a>
                        ))}
                        <a
                            href="https://x.com/MohdRafey72"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group inline-flex items-center gap-1 transition-colors hover:text-primary"
                        >
                            X <span className="nudge" aria-hidden="true">↗</span>
                        </a>
                    </nav>
                </div>
                <div className="flex flex-wrap justify-between gap-3 font-mono text-xs text-muted-foreground">
                    <span>© {new Date().getFullYear()} Mohd Rafey</span>
                    <Link href="/coding-activity" className="transition-colors hover:text-foreground">
                        Coding activity
                    </Link>
                    <span>rafey.space</span>
                </div>
            </div>
            <p
                aria-hidden="true"
                className="m-0 whitespace-nowrap pl-[1vw] font-mono text-[17.4vw] font-medium leading-[.78] tracking-[-.06em] text-foreground select-none"
            >
                MOHD RAFEY
            </p>
        </footer>
    );
}
