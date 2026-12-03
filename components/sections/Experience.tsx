import { experience } from "@/data/experience";
import { education } from "@/data/education";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const [degree, cohort] = education;
const cgpa = degree.grade?.match(/[\d.]+/)?.[0];
const honours = degree.grade?.split("·")[1]?.trim();

export function Experience() {
    return (
        <section id="experience" className="mx-auto max-w-[1240px] px-5 pt-[120px] pb-10 sm:px-10">
            <div className="mb-16">
                <SectionHeading eyebrow="Experience" center>
                    Where I&apos;ve worked
                    <br />
                    <strong className="font-semibold">and what I learned</strong>
                </SectionHeading>
            </div>

            <div className="flex flex-wrap items-stretch gap-12">
                <Reveal className="flex min-w-0 flex-[1_1_360px]">
                    <div className="wall flex min-h-[520px] w-full flex-col justify-end gap-7 rounded-[18px] border border-[#3a1512] p-9">
                        <p className="eyebrow m-0 text-[#ead9d5]">Education</p>
                        {cgpa && (
                            <p className="m-0 flex flex-wrap items-baseline gap-3.5">
                                <span className="text-[96px] leading-[.9] font-light tracking-[-.05em] text-[#f7f1ee]">{cgpa}</span>
                                <span className="font-mono text-[13px] text-[#ead9d5]">CGPA</span>
                            </p>
                        )}
                        <div className="flex flex-col gap-1.5">
                            <p className="m-0 text-lg font-medium text-[#f7f1ee]">
                                {degree.degree.replace("Bachelor of Technology — ", "B.Tech, ")}
                            </p>
                            <p className="m-0 text-[15px] leading-relaxed text-[#ead9d5]">
                                {degree.institution} · {degree.year.replace(/[A-Za-z]+ /g, "").replace(" – ", "–")}
                                {honours && (
                                    <>
                                        <br />
                                        {honours}
                                    </>
                                )}
                            </p>
                        </div>
                        {cohort && (
                            <p className="m-0 border-t border-[rgba(255,220,215,.22)] pt-5 text-sm leading-relaxed text-[#ead9d5]">
                                {cohort.institution} · Full-stack + DevOps cohort ·{" "}
                                {cohort.year.replace(/[A-Za-z]+ /g, "").replace(" – ", "–")}
                            </p>
                        )}
                    </div>
                </Reveal>

                <Stagger as="ol" className="m-0 flex min-w-0 flex-[1.5_1_520px] list-none flex-col p-0">
                    {experience.map((job) => (
                        <StaggerItem
                            as="li"
                            key={job.id}
                            className="flex flex-wrap gap-x-7 gap-y-2 border-b border-[#241e1d] py-[26px]"
                        >
                            <span className="flex-[0_0_170px] font-mono text-[13px] leading-[1.9] text-muted-foreground">
                                {shortDate(job.duration)}
                            </span>
                            <div className="flex min-w-0 flex-[1_1_300px] flex-col gap-1.5">
                                <p className="m-0 text-[19px] font-medium">
                                    {job.role}{" "}
                                    <span className="font-normal text-muted-foreground">
                                        · {job.company.replace(/\s*\(.*\)$/, "")}
                                    </span>
                                </p>
                                <p className="m-0 text-[15px] leading-relaxed text-muted-foreground">{job.summary}</p>
                            </div>
                        </StaggerItem>
                    ))}
                </Stagger>
            </div>
        </section>
    );
}

/** "August 2024 – Present" → "Aug 2024 – Present". */
function shortDate(range: string) {
    return range.replace(/\b(January|February|March|April|May|June|July|August|September|October|November|December)\b/g, (m) => m.slice(0, 3));
}
