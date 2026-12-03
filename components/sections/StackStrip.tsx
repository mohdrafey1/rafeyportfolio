import { Reveal } from "@/components/motion/Reveal";

const stack = ["Next.js", "Node.js", "TypeScript", "React Native", "MongoDB", "AWS", "Cloudflare", "Docker"];

export function StackStrip() {
    return (
        <div className="mx-auto max-w-[1240px] px-5 sm:px-10">
            <Reveal y={8}>
                <ul
                    aria-label="Main tools"
                    className="flex flex-wrap justify-between gap-x-8 gap-y-5 border-b border-line py-9 font-mono text-[13px] tracking-[.18em] text-[#948b88] uppercase"
                >
                    {stack.map((s) => (
                        <li key={s}>{s}</li>
                    ))}
                </ul>
            </Reveal>
        </div>
    );
}
