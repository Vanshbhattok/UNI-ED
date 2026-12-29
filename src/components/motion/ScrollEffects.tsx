"use client";

import React, { useEffect, useRef } from "react";
import Lenis from "lenis";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { Globe, Code2, Sparkles, Mic, Award, PlayCircle } from "lucide-react";

/**
 * Smooth momentum scrolling powered by Lenis (respects prefers-reduced-motion).
 */
export function SmoothScroll() {
    useEffect(() => {
        if (typeof window === "undefined") return;
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (reduced) return;

        const lenis = new Lenis({
            duration: 1.15,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            smoothWheel: true,
        });

        let rafId = 0;
        const raf = (time: number) => {
            lenis.raf(time);
            rafId = requestAnimationFrame(raf);
        };
        rafId = requestAnimationFrame(raf);

        return () => {
            cancelAnimationFrame(rafId);
            lenis.destroy();
        };
    }, []);

    return null;
}

/**
 * Razor-thin glowing scroll progress bar pinned to the top edge of the viewport.
 */
export function ScrollProgressBar() {
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 240,
        damping: 32,
        restDelta: 0.001,
    });

    return (
        <motion.div
            style={{ scaleX }}
            className="fixed top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500 origin-left z-[60] pointer-events-none"
        />
    );
}

const WORLD_TRACKS = [
    { flag: "🇪🇸", name: "Spanish", detail: "Pronunciation & Cafés" },
    { flag: "🇯🇵", name: "Japanese", detail: "Hiragana & Daily Speech" },
    { flag: "🇫🇷", name: "French", detail: "Parisian Essentials" },
    { flag: "🇩🇪", name: "German", detail: "A1 Grammar & Cases" },
    { flag: "🇨🇳", name: "Mandarin", detail: "4 Tones & Pinyin" },
    { flag: "🇮🇹", name: "Italian", detail: "Dialogues & Culture" },
    { flag: "🇰🇷", name: "Korean", detail: "Hangul & Honorifics" },
];

const CODE_TRACKS = [
    { tag: "TS", name: "JavaScript & TypeScript", detail: "ES2025+ & Generics" },
    { tag: "JV", name: "Java Enterprise", detail: "JVM, OOP & Streams" },
    { tag: "C++", name: "C & C++ Systems", detail: "Pointers, RAII & STL" },
    { tag: ".NET", name: "C# & .NET Core", detail: "LINQ & Web APIs" },
    { tag: "PY", name: "Python Mastery", detail: "Automation & Data" },
    { tag: "AI", name: "Any Custom Topic", detail: "Gemini 2.5 Builder" },
];

/**
 * Dual-row horizontal scroll-linked parallax track strip showcasing UniEd's real courses.
 */
export function ParallaxCourseRibbon() {
    const ref = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"],
    });

    const xLeft = useTransform(scrollYProgress, [0, 1], [60, -140]);
    const xRight = useTransform(scrollYProgress, [0, 1], [-120, 80]);

    return (
        <div ref={ref} className="overflow-hidden py-16 space-y-4 select-none">
            <motion.div style={{ x: xLeft }} className="flex gap-4 w-max px-6">
                {[...WORLD_TRACKS, ...WORLD_TRACKS].map((item, idx) => (
                    <div
                        key={`w-${idx}`}
                        className="flex items-center gap-3.5 px-5 py-3.5 rounded-2xl bg-white/85 dark:bg-[#0D1017]/90 border border-black/[0.06] dark:border-white/[0.08] shadow-xs backdrop-blur-md"
                    >
                        <span className="text-2xl">{item.flag}</span>
                        <div>
                            <p className="text-sm font-semibold text-gray-950 dark:text-white leading-tight">{item.name}</p>
                            <p className="text-[11px] text-gray-500 dark:text-gray-400">{item.detail}</p>
                        </div>
                        <Globe className="h-3.5 w-3.5 text-blue-500/60 ml-2" />
                    </div>
                ))}
            </motion.div>

            <motion.div style={{ x: xRight }} className="flex gap-4 w-max px-6">
                {[...CODE_TRACKS, ...CODE_TRACKS].map((item, idx) => (
                    <div
                        key={`c-${idx}`}
                        className="flex items-center gap-3.5 px-5 py-3.5 rounded-2xl bg-white/85 dark:bg-[#0D1017]/90 border border-black/[0.06] dark:border-white/[0.08] shadow-xs backdrop-blur-md"
                    >
                        <span className="h-8 w-8 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-mono text-[11px] font-bold flex items-center justify-center">
                            {item.tag}
                        </span>
                        <div>
                            <p className="text-sm font-semibold text-gray-950 dark:text-white leading-tight">{item.name}</p>
                            <p className="text-[11px] text-gray-500 dark:text-gray-400">{item.detail}</p>
                        </div>
                        <Code2 className="h-3.5 w-3.5 text-indigo-500/60 ml-2" />
                    </div>
                ))}
            </motion.div>
        </div>
    );
}

const WORKFLOW_STEPS = [
    {
        step: "01",
        title: "Explore 12 Verified Starter Tracks",
        description:
            "Browse curated World Spoken Languages and Programming Languages — every default lesson is pre-verified with YouTube oEmbed so videos play reliably.",
        icon: PlayCircle,
        accent: "from-blue-600 to-cyan-500",
    },
    {
        step: "02",
        title: "Practice Voice, Syntax & Personal Notes",
        description:
            "Switch from video straight into Web Speech pronunciation, copyable code snippets, instant-graded AI quizzes, and private per-lesson notes saved to Postgres.",
        icon: Mic,
        accent: "from-emerald-600 to-teal-500",
    },
    {
        step: "03",
        title: "Generate Any Topic with Gemini 2.5 Flash",
        description:
            "Type DevOps, Rust, Blockchain, or Conversational Italian. Our real-time AI builder writes the syllabus, verifies live YouTube tutorials, and keeps your course private.",
        icon: Sparkles,
        accent: "from-indigo-600 to-purple-500",
    },
    {
        step: "04",
        title: "Track Daily Streaks & Earn Certificates",
        description:
            "Every completed lesson builds your 7-day learning streak on the dashboard and unlocks a clean, printable certificate issued by UniED Learning Academy.",
        icon: Award,
        accent: "from-amber-500 to-orange-500",
    },
];

/**
 * Skiper UI-inspired sticky scroll card stack for UniEd's learning workflow.
 */
export function StickyWorkflowStack() {
    return (
        <div className="relative max-w-4xl mx-auto px-6 py-10 space-y-6">
            {WORKFLOW_STEPS.map((item, idx) => {
                const Icon = item.icon;
                return (
                    <div
                        key={item.step}
                        style={{ top: `${96 + idx * 24}px` }}
                        className="sticky"
                    >
                        <motion.div
                            initial={{ opacity: 0, y: 24, scale: 0.97 }}
                            whileInView={{ opacity: 1, y: 0, scale: 1 }}
                            viewport={{ once: true, amount: 0.25 }}
                            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                            className="rounded-3xl border border-black/[0.08] dark:border-white/[0.1] bg-white/95 dark:bg-[#0B0D14]/95 backdrop-blur-2xl p-7 md:p-10 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.18)] flex flex-col sm:flex-row items-start gap-6"
                        >
                            <div className={`h-14 w-14 rounded-2xl bg-gradient-to-br ${item.accent} text-white flex items-center justify-center flex-shrink-0 shadow-lg`}>
                                <Icon className="h-7 w-7" />
                            </div>
                            <div className="flex-1">
                                <span className="font-mono text-xs font-bold text-blue-600 dark:text-blue-400 tracking-widest">
                                    STEP {item.step}
                                </span>
                                <h3 className="text-xl md:text-2xl font-semibold tracking-tight text-gray-950 dark:text-white mt-1 mb-2">
                                    {item.title}
                                </h3>
                                <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 leading-relaxed">
                                    {item.description}
                                </p>
                            </div>
                        </motion.div>
                    </div>
                );
            })}
        </div>
    );
}

