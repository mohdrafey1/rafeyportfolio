import { socials } from "@/data/socials";
import { Reveal } from "@/components/motion/Reveal";

const email = socials.find((s) => s.platform === "Email")?.url ?? "mailto:mohdrafey600@gmail.com";
const whatsapp = socials.find((s) => s.platform === "WhatsApp")?.url;
const address = email.replace("mailto:", "");

export function Contact() {
    return (
        <section id="contact" className="mx-auto max-w-[1240px] px-5 pt-[120px] pb-[120px] sm:px-10">
            <Reveal>
                <div className="wall flex flex-col items-center gap-[22px] rounded-[22px] border border-[#3a1512] px-6 py-[88px] text-center sm:px-10">
                    <h2 className="m-0 text-[clamp(34px,4vw,48px)] leading-[1.08] font-light tracking-[-.03em] text-[#f7f1ee]">
                        Let&apos;s build something <strong className="font-semibold">people use</strong>.
                    </h2>
                    <p className="m-0 max-w-[46ch] text-[17px] leading-relaxed text-[#ead9d5]">
                        Open to freelance projects. Tell me what you&apos;re building and I&apos;ll get back to you.
                    </p>
                    <div className="mt-2.5 flex flex-wrap justify-center gap-3">
                        <a href={`${email}?subject=${encodeURIComponent("Project enquiry from rafey.space")}`} className="group btn btn-primary">
                            Email me
                            <svg className="nudge" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="M7 17L17 7M9 7h8v8" />
                            </svg>
                        </a>
                        {whatsapp && (
                            <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-ghost border-[rgba(255,225,220,.4)] hover:border-[rgba(255,225,220,.7)]">
                                Message on WhatsApp
                            </a>
                        )}
                    </div>
                    <p className="m-0 text-sm text-[#ead9d5]">
                        or write to{" "}
                        <a href={email} className="text-[#f7f1ee] underline decoration-[rgba(255,225,220,.4)] underline-offset-4 hover:decoration-[#f7f1ee]">
                            {address}
                        </a>
                    </p>
                </div>
            </Reveal>
        </section>
    );
}
