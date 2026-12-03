import { stats } from "@/data/home";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const card = "relative flex h-full min-h-[280px] flex-col justify-between gap-6 overflow-hidden rounded-[18px] border border-border bg-card p-9";
const body = "m-0 text-[15px] leading-relaxed text-muted-foreground";
const big = "text-[72px] leading-none font-light tracking-[-.04em]";

export function WhyMe() {
    return (
        <section id="why" className="mx-auto max-w-[1240px] px-5 pt-[120px] pb-10 sm:px-10">
            <div className="mb-14">
                <SectionHeading eyebrow="Why work with me">
                    Built, shipped, and <strong className="font-semibold">still running</strong>.
                </SectionHeading>
            </div>

            <Stagger className="grid gap-5 md:grid-cols-3">
                <StaggerItem className="md:col-span-2">
                    <div className={card}>
                        <div
                            aria-hidden="true"
                            className="wall-sm absolute inset-y-0 right-0 w-[42%] [mask-image:linear-gradient(to_left,#000_20%,transparent)]"
                        />
                        <div className="relative flex max-w-[46ch] flex-col gap-2.5">
                            <h3 className="m-0 text-xl font-medium">Products with real users</h3>
                            <p className={body}>
                                StudentSenior grew through SEO-driven content. I built every layer, from the Next.js
                                frontend to the AWS and Google Cloud infrastructure.
                            </p>
                        </div>
                        <dl className="relative m-0 flex flex-wrap gap-10">
                            <Figure value={stats.users} label="users" />
                            <Figure value={stats.impressions} label="Google impressions" />
                            <Figure value={stats.views} label="views" />
                        </dl>
                    </div>
                </StaggerItem>

                <StaggerItem>
                    <div className={card}>
                        <p className={`m-0 ${big}`}>{stats.downloads}</p>
                        <div className="flex flex-col gap-2.5">
                            <h3 className="m-0 text-xl font-medium">Mobile, end to end</h3>
                            <p className={body}>
                                Play Store downloads across four apps: Puzzle Arrow, Passcard Store, Roomio and the
                                StudentSenior app.
                            </p>
                        </div>
                    </div>
                </StaggerItem>

                <StaggerItem>
                    <div className={card}>
                        <pre className="m-0 font-mono text-[13px] leading-[1.9] whitespace-pre-wrap text-soft">
                            {"PIN  → Argon2id    → wrap key\nkey  → AES-256-GCM → each record\ntouch → Keystore    → unlock"}
                        </pre>
                        <div className="flex flex-col gap-2.5">
                            <h3 className="m-0 text-xl font-medium">Security that holds offline</h3>
                            <p className={body}>
                                Passcard Store never stores the PIN, not even as a hash, and locks harder after every
                                wrong guess.
                            </p>
                        </div>
                    </div>
                </StaggerItem>

                <StaggerItem>
                    <div className={card}>
                        <p className={`m-0 ${big}`}>20×</p>
                        <div className="flex flex-col gap-2.5">
                            <h3 className="m-0 text-xl font-medium">Fast on free tiers</h3>
                            <p className={body}>
                                On day one Waqt used all 5M of Cloudflare&apos;s free daily database reads. A query
                                rewrite and a small cache cut reads by about 20×.
                            </p>
                        </div>
                    </div>
                </StaggerItem>

                <StaggerItem>
                    <div className={card}>
                        <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className="text-primary" aria-hidden="true">
                            <path d="M9 11l3 3 8-8" />
                            <path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9" />
                        </svg>
                        <div className="flex flex-col gap-2.5">
                            <h3 className="m-0 text-xl font-medium">Quality you can measure</h3>
                            <p className={body}>
                                At Ethara AI I write evaluation rubrics and build the Docker environments and test
                                automation behind them.
                            </p>
                        </div>
                    </div>
                </StaggerItem>
            </Stagger>
        </section>
    );
}

function Figure({ value, label }: { value: string; label: string }) {
    return (
        <div className="flex flex-col-reverse gap-1">
            <dt className="font-mono text-xs text-muted-foreground">{label}</dt>
            <dd className="m-0 text-[clamp(40px,4.5vw,56px)] leading-none font-light tracking-[-.04em]">{value}</dd>
        </div>
    );
}
