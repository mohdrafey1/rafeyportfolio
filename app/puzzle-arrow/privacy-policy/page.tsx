export const metadata = {
    title: "Privacy Policy | Puzzle Arrow",
    description: "Privacy Policy for Puzzle Arrow - Tap Away Game",
};

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

export default function PrivacyPolicy() {
    return (
        <article className="mx-auto max-w-[760px] px-5 pt-14 pb-24 sm:px-10">
            <header className="mb-14 flex flex-col gap-4 border-b border-line pb-10">
                <p className="eyebrow rise m-0">Puzzle Arrow - Tap Away Game</p>
                <h1
                    className="rise rise-lcp m-0 text-[clamp(40px,6vw,64px)] leading-[1.02] font-light tracking-[-.04em]"
                    style={d(60)}
                >
                    Privacy <strong className="font-semibold">Policy</strong>
                </h1>
                <p className="rise m-0 font-mono text-xs text-muted-foreground" style={d(120)}>
                    Last updated: February 2026
                </p>
            </header>

            <div className="rise flex flex-col gap-14 text-[17px] leading-[1.7] text-soft" style={d(180)}>
                <p className="m-0">
                    Thank you for playing Puzzle Arrow - Tap Away Game (“the Game”, “we”, “our”, or “us”). This
                    Privacy Policy explains how we collect, use, and protect your information.
                </p>

                <Section n={1} title="Information We Collect">
                    <h3 className={h3}>a) Personal Information</h3>
                    <p className="m-0">We do not collect personally identifiable information such as:</p>
                    <List items={["Name", "Email address", "Phone number"]} />
                    <p className="m-0">unless you voluntarily provide it (for example, by contacting support).</p>

                    <h3 className={h3}>b) Non-Personal Information</h3>
                    <p className="m-0">The Game may collect non-personal information automatically, such as:</p>
                    <List items={["Device type", "Operating system version", "App version", "Gameplay statistics", "Crash reports"]} />
                    <p className="m-0">This data helps us improve performance and fix bugs.</p>
                </Section>

                <Section n={2} title="Advertising">
                    <p className="m-0">
                        If the Game uses third-party advertising services (such as Google AdMob), these services may
                        collect certain information to show relevant ads.
                    </p>
                    <p className="m-0">These third parties may collect:</p>
                    <List items={["Advertising ID", "Device information", "Interaction data"]} />
                    <p className="m-0">
                        We do not control how third-party services collect or use data. Please review their privacy
                        policies for more information.
                    </p>
                </Section>

                <Section n={3} title="Analytics">
                    <p className="m-0">We may use third-party analytics tools to understand:</p>
                    <List items={["How users interact with the Game", "Which levels are most played", "Performance issues"]} />
                    <p className="m-0">This helps us improve gameplay and user experience.</p>
                </Section>

                <Section n={4} title="Children’s Privacy">
                    <p className="m-0">
                        Puzzle Arrow – Tap Away Game does not knowingly collect personal information from children
                        under 13.
                    </p>
                    <p className="m-0">
                        If you believe that a child has provided personal information, please contact us and we will
                        remove it promptly.
                    </p>
                </Section>

                <Section n={5} title="Data Security">
                    <p className="m-0">
                        We take reasonable measures to protect your information from unauthorized access or
                        disclosure. However, no method of transmission over the internet is 100% secure.
                    </p>
                </Section>

                <Section n={6} title="Changes to This Policy">
                    <p className="m-0">
                        We may update this Privacy Policy from time to time. Any changes will be posted within the app
                        or on the store listing page.
                    </p>
                </Section>

                <Section n={7} title="Contact Us">
                    <p className="m-0">If you have any questions about this Privacy Policy, you may contact us at:</p>
                    <p className="m-0">
                        <span className="text-foreground">Email:</span>{" "}
                        <a
                            href="mailto:rafeycontact@gmail.com"
                            className="text-primary underline decoration-primary/40 underline-offset-4 transition-colors hover:decoration-primary"
                        >
                            rafeycontact@gmail.com
                        </a>
                    </p>
                </Section>
            </div>
        </article>
    );
}

const h3 = "m-0 mt-3 text-base font-medium text-foreground";

function Section({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
    return (
        <section className="flex flex-col gap-4">
            <h2 className="m-0 flex items-baseline gap-4 text-[22px] font-medium tracking-[-.01em] text-foreground">
                <span className="font-mono text-[13px] font-normal text-muted-foreground">{String(n).padStart(2, "0")}</span>
                {title}
            </h2>
            {children}
        </section>
    );
}

function List({ items }: { items: string[] }) {
    return (
        <ul className="m-0 flex list-none flex-col gap-2 p-0">
            {items.map((item) => (
                <li key={item} className="flex items-baseline gap-3">
                    <span className="size-1.5 flex-none translate-y-[-2px] rounded-[2px] bg-crimson" aria-hidden="true" />
                    {item}
                </li>
            ))}
        </ul>
    );
}
