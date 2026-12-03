import Link from "next/link";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const BOOK = { written: 62, planned: 118 };

const card =
    "group flex h-full flex-col gap-[18px] rounded-[18px] border border-border bg-card p-8 transition-[border-color,translate] duration-300 ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-y-1 hover:border-[#3a3331]";

export function OpenSource() {
    return (
        <section id="open-source" className="mx-auto max-w-[1240px] px-5 pt-[120px] pb-10 sm:px-10">
            <div className="mb-14">
                <SectionHeading eyebrow="Open source & writing">
                    Things I give <strong className="font-semibold">away</strong>
                </SectionHeading>
            </div>
            <Stagger className="grid gap-5 md:grid-cols-3">
                <StaggerItem>
                    <a href="https://github.com/mohdrafey1/system_design_full_guide" target="_blank" rel="noopener noreferrer" className={card}>
                        <p className="m-0 font-mono text-xs text-muted-foreground">Book</p>
                        <h3 className="m-0 text-[22px] font-medium">System Design: The Complete Guide</h3>
                        <p className="m-0 text-[15px] leading-relaxed text-muted-foreground">
                            Written from first principles. Every chapter opens with a real production failure.
                        </p>
                        <div className="mt-auto flex flex-col gap-2">
                            <div
                                className="h-1.5 overflow-hidden rounded-full bg-[#2a2322]"
                                role="progressbar"
                                aria-label="Chapters written"
                                aria-valuemin={0}
                                aria-valuemax={BOOK.planned}
                                aria-valuenow={BOOK.written}
                            >
                                <div className="h-full bg-primary" style={{ width: `${(BOOK.written / BOOK.planned) * 100}%` }} />
                            </div>
                            <span className="font-mono text-xs text-soft">
                                {BOOK.written} of {BOOK.planned} chapters
                            </span>
                        </div>
                    </a>
                </StaggerItem>
                <StaggerItem>
                    <a href="https://github.com/mohdrafey1/Java-DSA" target="_blank" rel="noopener noreferrer" className={card}>
                        <p className="m-0 font-mono text-xs text-muted-foreground">Course</p>
                        <h3 className="m-0 text-[22px] font-medium">Java OOPs + DSA</h3>
                        <p className="m-0 text-[15px] leading-relaxed text-muted-foreground">
                            Beginner to advanced. Every question has a hint, a linked concept and a full solution.
                        </p>
                        <span className="mt-auto font-mono text-xs text-soft">20 chapters · 321 questions</span>
                    </a>
                </StaggerItem>
                <StaggerItem>
                    <Link href="/coding-activity" className={card}>
                        <p className="m-0 font-mono text-xs text-muted-foreground">Live data</p>
                        <h3 className="m-0 text-[22px] font-medium">Coding activity</h3>
                        <p className="m-0 text-[15px] leading-relaxed text-muted-foreground">
                            Every hour I code is tracked by Waqt, my own WakaTime alternative, and shown live on this
                            site.
                        </p>
                        <span className="mt-auto font-mono text-xs text-primary">
                            See this week <span className="nudge inline-block" aria-hidden="true">→</span>
                        </span>
                    </Link>
                </StaggerItem>
            </Stagger>
        </section>
    );
}
