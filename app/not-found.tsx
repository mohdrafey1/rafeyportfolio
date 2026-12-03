import Link from "next/link";

export default function NotFound() {
    return (
        <section className="mx-auto flex min-h-[70vh] max-w-[1240px] flex-col items-start justify-center gap-6 px-5 py-24 sm:px-10">
            <p className="eyebrow rise m-0">Error 404</p>
            <h1
                className="rise rise-lcp m-0 text-[clamp(48px,7vw,96px)] leading-[.98] font-light tracking-[-.045em]"
                style={{ "--d": "80ms" } as React.CSSProperties}
            >
                This page <strong className="font-semibold">isn&apos;t here</strong>.
            </h1>
            <p className="rise m-0 max-w-[44ch] text-lg leading-relaxed text-muted-foreground" style={{ "--d": "140ms" } as React.CSSProperties}>
                The link may be old, or the page moved. Everything I&apos;ve built is one click away.
            </p>
            <div className="rise flex flex-wrap gap-3" style={{ "--d": "200ms" } as React.CSSProperties}>
                <Link href="/" className="btn btn-primary">
                    Back home
                </Link>
                <Link href="/projects" className="btn btn-ghost">
                    See all projects
                </Link>
            </div>
        </section>
    );
}
