import { certifications } from "@/data/education";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";

// Awards first, then newest certificates.
const list = [...certifications].sort((a, b) => Number(!!b.award) - Number(!!a.award));

export function Certifications() {
    return (
        <section className="mx-auto max-w-[1240px] px-5 pt-[120px] pb-10 sm:px-10">
            <Reveal>
                <h2 className="eyebrow m-0 mb-10 font-normal">Certifications &amp; awards</h2>
            </Reveal>
            <Stagger as="ul" className="m-0 grid list-none gap-x-12 p-0 md:grid-cols-2">
                {list.map((c) => (
                    <StaggerItem
                        as="li"
                        key={c.title}
                        className="flex items-baseline justify-between gap-5 border-b border-[#241e1d] py-5"
                    >
                        <span className="text-base leading-normal">
                            {c.title} <span className="text-muted-foreground">· {c.issuer}</span>
                        </span>
                        <span className="flex-none font-mono text-xs text-muted-foreground">{c.date}</span>
                    </StaggerItem>
                ))}
            </Stagger>
        </section>
    );
}
