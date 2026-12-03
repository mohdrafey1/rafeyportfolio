import Image from "next/image";
import Link from "next/link";

export interface ProjectCardProps {
    title: string;
    href: string;
    summary: string;
    badge: string;
    tags: string[];
    image?: string;
    /** Passed to next/image: which viewport widths the card spans. */
    sizes?: string;
}

/**
 * One project: its screenshot in a crimson tile frame, then title, summary,
 * tags and an arrow link. The whole card reacts on hover, gently.
 */
export function ProjectCard({ title, href, summary, badge, tags, image, sizes = "(max-width: 900px) 92vw, 580px" }: ProjectCardProps) {
    const external = href.startsWith("http");
    const linkProps = external ? { target: "_blank", rel: "noopener noreferrer" } : {};

    return (
        <article className="group/card flex flex-col gap-6">
            <Link
                href={href}
                {...linkProps}
                tabIndex={-1}
                aria-hidden="true"
                className="wall-sm block overflow-hidden rounded-2xl border border-[#3a1512] px-7 pt-7 sm:px-9 sm:pt-9"
            >
                {image ? (
                    <div className="relative aspect-[1920/870] overflow-hidden rounded-t-[10px] shadow-[0_24px_60px_rgba(0,0,0,.55)] transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover/card:-translate-y-1.5">
                        <Image src={image} alt="" fill sizes={sizes} className="object-cover object-top" />
                    </div>
                ) : (
                    <div className="flex aspect-[1920/870] items-center justify-center rounded-t-[10px] bg-[#1a1515] text-6xl font-light text-muted-foreground">
                        {title[0]}
                    </div>
                )}
            </Link>
            <div className="flex items-start justify-between gap-5">
                <div className="flex min-w-0 flex-col gap-2.5">
                    <h3 className="m-0 text-[22px] font-medium tracking-[-.01em]">
                        <Link href={href} {...linkProps} className="transition-colors hover:text-primary">
                            {title}
                        </Link>
                    </h3>
                    <p className="m-0 max-w-[46ch] text-[15px] leading-relaxed text-muted-foreground">{summary}</p>
                    <ul className="mt-1 flex flex-wrap gap-2" aria-label="Tags">
                        <li className="chip chip-accent">{badge}</li>
                        {tags.map((t) => (
                            <li key={t} className="chip">
                                {t}
                            </li>
                        ))}
                    </ul>
                </div>
                <Link
                    href={href}
                    {...linkProps}
                    aria-label={`Open ${title}`}
                    className="flex size-12 flex-none items-center justify-center rounded-full border border-[#3a3331] text-foreground transition-[background-color,color,border-color] duration-300 group-hover/card:border-[#f4efec] group-hover/card:bg-[#f4efec] group-hover/card:text-ink"
                >
                    <svg
                        className="transition-transform duration-300 ease-[cubic-bezier(.22,1,.36,1)] group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5"
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                    >
                        <path d="M7 17L17 7M9 7h8v8" />
                    </svg>
                </Link>
            </div>
        </article>
    );
}
