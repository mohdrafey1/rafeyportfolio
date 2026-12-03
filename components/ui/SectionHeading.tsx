import { Reveal } from "@/components/motion/Reveal";

/** Mono eyebrow over a light headline with bold accents. */
export function SectionHeading({
    eyebrow,
    children,
    center = false,
    as: Tag = "h2",
}: {
    eyebrow: string;
    children: React.ReactNode;
    center?: boolean;
    as?: "h1" | "h2";
}) {
    return (
        <Reveal className={`flex flex-col gap-3.5 ${center ? "items-center text-center" : ""}`}>
            <p className="eyebrow m-0">{eyebrow}</p>
            <Tag className="m-0 text-[clamp(32px,3.4vw,44px)] leading-[1.1] font-light tracking-[-.03em]">{children}</Tag>
        </Reveal>
    );
}
