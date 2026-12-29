"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight, Sparkles, ChevronDown, Globe, Code2, Cpu, Mic } from "lucide-react";
import BlurText from "@/components/BlurText";
import ShinyText from "@/components/ShinyText";
import CountUp from "@/components/CountUp";
import GlareHover from "@/components/GlareHover";
import { MotionFadeUp, ThemedAurora } from "@/components/motion/MotionPrimitives";

const FLOATING_CHIPS = [
    { label: "日本語 · Japanese", icon: Globe, pos: "top-28 left-[5%] xl:left-[8%]", delay: 0.2, yAmp: -8, color: "text-blue-500" },
    { label: "TypeScript ES2025", icon: Code2, pos: "top-40 right-[5%] xl:right-[8%]", delay: 0.35, yAmp: 10, color: "text-indigo-500" },
    { label: "Gemini 2.5 Flash", icon: Cpu, pos: "bottom-44 left-[4%] xl:left-[7%]", delay: 0.5, yAmp: 8, color: "text-cyan-500" },
    { label: "Native Voice Labs", icon: Mic, pos: "bottom-48 right-[4%] xl:right-[7%]", delay: 0.65, yAmp: -10, color: "text-emerald-500" },
];

export default function HeroSection() {
    const heroRef = useRef<HTMLElement>(null);
    const { scrollYProgress } = useScroll({
        target: heroRef,
        offset: ["start start", "end start"],
    });

    // Cinematic scroll-linked depth transforms
    const contentY = useTransform(scrollYProgress, [0, 1], [0, 110]);
    const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.15]);
    const contentScale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);
    const auroraY = useTransform(scrollYProgress, [0, 1], [0, 160]);
    const chipSpread = useTransform(scrollYProgress, [0, 1], [0, -60]);

    return (
        <section
            ref={heroRef}
            className="relative min-h-[96vh] flex flex-col justify-center pt-32 pb-20 px-6 overflow-hidden border-b border-black/[0.05] dark:border-white/[0.06]"
        >
            {/* Layered Architectural Grid + Parallax WebGL Aurora */}
            <motion.div style={{ y: auroraY }} className="absolute inset-0 pointer-events-none">
                <ThemedAurora />
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_70%_65%_at_50%_40%,#000_40%,transparent_100%)]" />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#FAFAFC]/35 to-[#FAFAFC] dark:via-[#050609]/35 dark:to-[#050609]" />
            </motion.div>

            {/* Floating Glass Language/Tech Chips (desktop only) */}
            {FLOATING_CHIPS.map((chip) => {
                const Icon = chip.icon;
                return (
                    <motion.div
                        key={chip.label}
                        style={{ y: chipSpread }}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.7, delay: chip.delay, ease: [0.22, 1, 0.36, 1] }}
                        className={`hidden lg:flex absolute ${chip.pos} z-10 pointer-events-none`}
                    >
                        <motion.div
                            animate={{ y: [0, chip.yAmp, 0] }}
                            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: chip.delay }}
                            className="flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-white/80 dark:bg-[#0D1017]/80 backdrop-blur-xl border border-black/[0.07] dark:border-white/[0.1] shadow-[0_12px_30px_-10px_rgba(0,0,0,0.18)] text-xs font-semibold text-gray-800 dark:text-gray-200"
                        >
                            <Icon className={`h-3.5 w-3.5 ${chip.color}`} />
                            <span>{chip.label}</span>
                        </motion.div>
                    </motion.div>
                );
            })}

            {/* Main Hero Content with Scroll Parallax */}
            <motion.div
                style={{ y: contentY, opacity: contentOpacity, scale: contentScale }}
                className="max-w-5xl mx-auto text-center relative z-10 will-change-transform"
            >
                <MotionFadeUp>
                    <div className="inline-flex items-center gap-2 bg-white/85 dark:bg-white/[0.06] backdrop-blur-xl px-4 py-1.5 rounded-full text-xs font-semibold mb-8 border border-black/[0.08] dark:border-white/[0.12] shadow-sm">
                        <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                        <ShinyText
                            text="UniEd Academy · World & Software Languages"
                            speed={3}
                            color="#6b7280"
                            shineColor="#3b82f6"
                            className="text-xs font-semibold tracking-wide"
                        />
                    </div>
                </MotionFadeUp>

                <div className="flex flex-col items-center justify-center mb-7">
                    <BlurText
                        text="Fluency, engineered."
                        delay={80}
                        animateBy="words"
                        direction="top"
                        trigger="load"
                        className="text-5xl sm:text-7xl md:text-[5.75rem] font-semibold text-gray-950 dark:text-white tracking-[-0.045em] leading-[1.01] justify-center"
                    />
                    <BlurText
                        text="Speak globally. Build anything."
                        delay={100}
                        animateBy="words"
                        direction="bottom"
                        trigger="load"
                        className="text-4xl sm:text-6xl md:text-[4.5rem] font-semibold bg-gradient-to-r from-blue-600 via-indigo-500 to-cyan-400 bg-clip-text text-transparent tracking-[-0.038em] leading-[1.08] justify-center mt-2"
                    />
                </div>

                <MotionFadeUp delay={0.18}>
                    <p className="text-base md:text-xl text-gray-600 dark:text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
                        An interactive academy uniting spoken country languages and modern programming tracks — powered by verified native video, phonetic voice labs, and real-time Gemini AI curriculum synthesis.
                    </p>
                </MotionFadeUp>

                <MotionFadeUp delay={0.28}>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                        <Link href="/browse" className="w-full sm:w-auto">
                            <GlareHover
                                glareColor="#ffffff"
                                glareOpacity={0.35}
                                borderRadius="9999px"
                                width="auto"
                                height="auto"
                                background="transparent"
                                borderColor="transparent"
                            >
                                <button className="bg-blue-600 text-white px-8 py-4 rounded-full font-semibold text-sm hover:bg-blue-500 transition-colors shadow-[0_14px_36px_-8px_rgba(37,99,235,0.55)] flex items-center justify-center gap-2 group cursor-pointer w-full sm:w-auto">
                                    Explore All Courses
                                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                                </button>
                            </GlareHover>
                        </Link>

                        <Link href="/admin/create-course" className="w-full sm:w-auto">
                            <button className="bg-white/85 dark:bg-white/[0.06] backdrop-blur-xl text-gray-900 dark:text-white border border-black/[0.08] dark:border-white/[0.12] px-8 py-4 rounded-full font-semibold text-sm hover:bg-white dark:hover:bg-white/[0.12] transition-colors cursor-pointer w-full sm:w-auto flex items-center justify-center gap-2">
                                <Sparkles className="h-4 w-4 text-blue-500" />
                                Generate Course with AI
                            </button>
                        </Link>
                    </div>
                </MotionFadeUp>

                {/* Real Project Metrics Strip */}
                <MotionFadeUp delay={0.38}>
                    <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-3 max-w-4xl mx-auto">
                        {[
                            { val: 12, suffix: "", label: "Seeded Starter Courses", accent: "text-gray-950 dark:text-white" },
                            { val: 7, suffix: "", label: "World Spoken Languages", accent: "text-blue-600 dark:text-blue-400" },
                            { val: 5, suffix: "", label: "Engineering Languages", accent: "text-indigo-600 dark:text-indigo-400" },
                            { val: 100, suffix: "%", label: "Live AI + Video Verified", accent: "text-emerald-600 dark:text-emerald-400" },
                        ].map((stat) => (
                            <div
                                key={stat.label}
                                className="bg-white/80 dark:bg-white/[0.04] backdrop-blur-xl border border-black/[0.06] dark:border-white/[0.09] rounded-2xl p-5 text-left"
                            >
                                <div className={`text-3xl font-semibold tracking-tight ${stat.accent}`}>
                                    <CountUp to={stat.val} suffix={stat.suffix} duration={1.4} />
                                </div>
                                <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mt-1">{stat.label}</p>
                            </div>
                        ))}
                    </div>
                </MotionFadeUp>
            </motion.div>

            {/* Animated Scroll Indicator */}
            <motion.a
                href="#preview"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.0, duration: 0.6 }}
                className="relative z-10 mt-12 mx-auto flex flex-col items-center gap-1.5 text-[11px] font-medium text-gray-400 hover:text-blue-500 transition-colors"
            >
                <span className="tracking-widest uppercase">Scroll to explore</span>
                <motion.span
                    animate={{ y: [0, 5, 0] }}
                    transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                >
                    <ChevronDown className="h-4 w-4" />
                </motion.span>
            </motion.a>
        </section>
    );
}

