"use client";

import { m, type Variants } from "framer-motion";

/** Ease-out (quint): quick start, long gentle landing. */
export const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const VIEWPORT = { once: true, amount: 0.15, margin: "0px 0px -8% 0px" } as const;

type Tag = "div" | "li" | "article" | "section" | "ol" | "ul";
const tags = { div: m.div, li: m.li, article: m.article, section: m.section, ol: m.ol, ul: m.ul };

interface RevealProps {
    children: React.ReactNode;
    className?: string;
    /** Seconds before this block starts, once it is on screen. */
    delay?: number;
    /** Distance it travels up, in px. Keep it 8-16. */
    y?: number;
    as?: Tag;
    id?: string;
}

/**
 * Fades a block in and up by a few pixels the first time it scrolls into
 * view. Server-rendered children stay server-rendered; only this wrapper
 * runs on the client. Without JS, a <noscript> rule in the layout shows it.
 */
export function Reveal({ children, className, delay = 0, y = 12, as = "div", id }: RevealProps) {
    const Component = tags[as];
    return (
        <Component
            id={id}
            className={className}
            data-reveal=""
            initial={{ opacity: 0, y }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.45, ease: EASE_OUT, delay }}
        >
            {children}
        </Component>
    );
}

const group: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.05 } },
};
const item: Variants = {
    hidden: { opacity: 0, y: 12 },
    show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: EASE_OUT } },
};

/** A list whose items arrive one after another (50 ms apart). */
export function Stagger({ children, className, as = "div" }: Omit<RevealProps, "delay" | "y">) {
    const Component = tags[as];
    return (
        <Component
            className={className}
            data-reveal=""
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT}
            variants={group}
        >
            {children}
        </Component>
    );
}

export function StaggerItem({ children, className, as = "div" }: Omit<RevealProps, "delay" | "y">) {
    const Component = tags[as];
    return (
        <Component className={className} data-reveal="" variants={item}>
            {children}
        </Component>
    );
}
