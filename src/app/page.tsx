import { ArrowRight, Globe, Code2, Sparkles, CheckCircle2, Mic, Award, Bot, Play, StickyNote } from "lucide-react";
import Link from "next/link";
import React from "react";
import ThemeToggle from "@/components/theme/ThemeToggle";
import MobileNav from "@/components/layout/MobileNav";
import UniEdLogo from "@/components/brand/UniEdLogo";
import HeroSection from "@/components/motion/HeroSection";
import { MotionFadeUp, ThemedSpotlightCard } from "@/components/motion/MotionPrimitives";
import {
  SmoothScroll,
  ScrollProgressBar,
  ParallaxCourseRibbon,
  StickyWorkflowStack,
} from "@/components/motion/ScrollEffects";
import { ContainerScroll } from "@/components/ui/container-scroll-animation";
import { TracingBeam } from "@/components/ui/tracing-beam";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#FAFAFC] dark:bg-[#050609] text-gray-900 dark:text-gray-100 transition-colors selection:bg-blue-500/20">
      <SmoothScroll />
      <ScrollProgressBar />

      {/* Floating Glass Pill Navbar */}
      <header className="fixed top-4 inset-x-0 z-50 px-4">
        <nav className="max-w-5xl mx-auto px-5 py-2.5 rounded-full backdrop-blur-2xl bg-white/75 dark:bg-[#0B0D14]/75 border border-black/[0.06] dark:border-white/[0.08] shadow-[0_8px_32px_-8px_rgba(0,0,0,0.12)] flex justify-between items-center">
          <Link href="/">
            <UniEdLogo size="sm" />
          </Link>

          <div className="hidden md:flex items-center gap-7 text-[13px] font-medium text-gray-600 dark:text-gray-300">
            <a href="#preview" className="hover:text-gray-900 dark:hover:text-white transition-colors">
              Platform
            </a>
            <a href="#workflow" className="hover:text-gray-900 dark:hover:text-white transition-colors">
              Workflow
            </a>
            <a href="#coding-languages" className="hover:text-gray-900 dark:hover:text-white transition-colors">
              Engineering
            </a>
            <Link href="/browse" className="hover:text-gray-900 dark:hover:text-white transition-colors">
              Catalog
            </Link>
          </div>

          <div className="flex items-center gap-2.5">
            <ThemeToggle className="!rounded-full" />
            <Link href="/dashboard" className="hidden sm:block">
              <button className="bg-gray-900 dark:bg-white text-white dark:text-gray-950 px-4 py-2 rounded-full font-semibold text-xs hover:bg-blue-600 dark:hover:bg-blue-500 dark:hover:text-white transition-colors cursor-pointer shadow-xs">
                Launch Portal
              </button>
            </Link>
            <MobileNav />
          </div>
        </nav>
      </header>

      {/* 1. Scroll-Parallax WebGL Aurora Hero */}
      <HeroSection />

      {/* 2. Scroll-Linked Parallax Course Ribbon (Skiper / Animmaster style) */}
      <section className="border-b border-black/[0.05] dark:border-white/[0.06] bg-white/40 dark:bg-[#07080D]">
        <ParallaxCourseRibbon />
      </section>

      {/* 3. Aceternity UI 3D Container Scroll Showcase */}
      <section id="preview" className="scroll-mt-16 overflow-hidden">
        <ContainerScroll
          titleComponent={
            <div className="space-y-3 mb-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400">
                Inside the Lesson Player
              </p>
              <h2 className="text-3xl md:text-5xl font-semibold tracking-[-0.03em] text-gray-950 dark:text-white leading-tight">
                Video, AI practice, notes &amp; tutor in one frame.
              </h2>
            </div>
          }
        >
          <div className="h-full w-full bg-[#0A0D14] text-white rounded-xl p-5 md:p-7 flex flex-col justify-between border border-white/10">
            {/* Mock Browser Chrome */}
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-red-500/80" />
                <span className="h-3 w-3 rounded-full bg-amber-500/80" />
                <span className="h-3 w-3 rounded-full bg-emerald-500/80" />
                <span className="ml-3 text-xs font-mono text-gray-400">unied.academy / course / lesson</span>
              </div>
              <span className="text-[10px] font-semibold px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-400/20">
                Gemini 2.5 Flash Live
              </span>
            </div>

            {/* Mock Lesson Workspace Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 flex-1 py-5">
              <div className="md:col-span-2 flex flex-col gap-4">
                <div className="flex-1 min-h-[160px] rounded-2xl bg-gradient-to-br from-slate-900 via-blue-950/60 to-indigo-950/80 border border-white/10 flex flex-col items-center justify-center p-6 text-center relative overflow-hidden">
                  <div className="h-14 w-14 rounded-full bg-blue-600/90 flex items-center justify-center shadow-lg shadow-blue-500/30 mb-3">
                    <Play className="h-6 w-6 fill-white text-white ml-0.5" />
                  </div>
                  <p className="text-sm font-semibold text-white">Verified Native Video Tutorial</p>
                  <p className="text-xs text-blue-200/70 mt-1">oEmbed-verified YouTube &amp; direct MP4 playback</p>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div className="rounded-xl bg-white/[0.04] border border-white/10 p-3 flex items-center gap-2.5">
                    <Mic className="h-4 w-4 text-emerald-400 flex-shrink-0" />
                    <span className="text-xs font-medium text-gray-200 truncate">Voice Practice</span>
                  </div>
                  <div className="rounded-xl bg-white/[0.04] border border-white/10 p-3 flex items-center gap-2.5">
                    <Sparkles className="h-4 w-4 text-blue-400 flex-shrink-0" />
                    <span className="text-xs font-medium text-gray-200 truncate">AI Quiz Lab</span>
                  </div>
                  <div className="rounded-xl bg-white/[0.04] border border-white/10 p-3 flex items-center gap-2.5">
                    <StickyNote className="h-4 w-4 text-amber-400 flex-shrink-0" />
                    <span className="text-xs font-medium text-gray-200 truncate">Private Notes</span>
                  </div>
                </div>
              </div>

              <div className="hidden md:flex flex-col rounded-2xl bg-white/[0.04] border border-white/10 p-4 justify-between">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 pb-2 border-b border-white/10">
                    <Bot className="h-4 w-4 text-blue-400" />
                    <span className="text-xs font-semibold">AI Polyglot Tutor</span>
                  </div>
                  <div className="rounded-xl bg-blue-600 text-xs p-2.5 ml-6">
                    Explain Ser vs. Estar simply.
                  </div>
                  <div className="rounded-xl bg-white/[0.06] text-xs p-2.5 mr-4 text-gray-200 leading-relaxed">
                    <strong>Ser</strong> = permanent traits. <strong>Estar</strong> = temporary states &amp; locations. Tap Listen to hear pronunciation!
                  </div>
                </div>
                <div className="text-[10px] text-gray-500 pt-2 border-t border-white/10">
                  Markdown code blocks · Copy · Read aloud · Mic input
                </div>
              </div>
            </div>
          </div>
        </ContainerScroll>
      </section>

      {/* 4. Skiper UI Sticky Scroll Workflow Stack */}
      <section id="workflow" className="scroll-mt-24 py-20 border-t border-black/[0.05] dark:border-white/[0.06]">
        <div className="max-w-3xl mx-auto text-center px-6 mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400 mb-3">
            How UniEd Works
          </p>
          <h2 className="text-3xl md:text-5xl font-semibold tracking-[-0.03em] text-gray-950 dark:text-white leading-tight">
            From discovery to verified mastery.
          </h2>
        </div>
        <StickyWorkflowStack />
      </section>

      {/* 5. Aceternity Tracing Beam + Two Pillars */}
      <section className="py-24 px-6 border-t border-black/[0.05] dark:border-white/[0.06]">
        <TracingBeam className="max-w-5xl px-2 sm:px-6">
          <div className="space-y-10">
            <ThemedSpotlightCard
              id="world-languages"
              spotlightColor="rgba(37, 99, 235, 0.28)"
              className="scroll-mt-24 flex flex-col justify-between !p-9 !rounded-3xl"
            >
              <div>
                <div className="h-12 w-12 bg-blue-500/10 text-blue-600 dark:text-blue-400 rounded-2xl flex items-center justify-center mb-6">
                  <Globe className="h-6 w-6" />
                </div>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-blue-600 dark:text-blue-400 mb-2">
                  Human Spoken Languages
                </p>
                <h3 className="text-2xl md:text-3xl font-semibold tracking-tight mb-3 text-gray-950 dark:text-white">
                  World Languages
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-6">
                  Authentic video lessons paired with phonetic breakdowns, native speech playback, and everyday conversational dialogues:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                  {[
                    "🇪🇸 Spanish (Castilian & Latin)",
                    "🇯🇵 Japanese (Hiragana & Kanji)",
                    "🇫🇷 French (Parisian)",
                    "🇩🇪 German (A1 Grammar)",
                    "🇨🇳 Mandarin (Tones & Pinyin)",
                    "🇮🇹 Italian (Conversational)",
                    "🇰🇷 Korean (Hangul & Honorifics)",
                  ].map((lang) => (
                    <div key={lang} className="flex items-center gap-2 text-xs font-medium text-gray-700 dark:text-gray-300">
                      <CheckCircle2 className="h-4 w-4 text-emerald-500 flex-shrink-0" />
                      <span>{lang}</span>
                    </div>
                  ))}
                </div>
              </div>
              <Link href="/browse">
                <button className="text-blue-600 dark:text-blue-400 font-semibold text-sm hover:underline flex items-center gap-1.5 cursor-pointer">
                  Browse World Languages <ArrowRight className="h-4 w-4" />
                </button>
              </Link>
            </ThemedSpotlightCard>

            <ThemedSpotlightCard
              id="coding-languages"
              spotlightColor="rgba(124, 58, 237, 0.28)"
              className="scroll-mt-24 flex flex-col justify-between !p-9 !rounded-3xl"
            >
              <div>
                <div className="h-12 w-12 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 rounded-2xl flex items-center justify-center mb-6">
                  <Code2 className="h-6 w-6" />
                </div>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-indigo-600 dark:text-indigo-400 mb-2">
                  Software Engineering
                </p>
                <h3 className="text-2xl md:text-3xl font-semibold tracking-tight mb-3 text-gray-950 dark:text-white">
                  Programming Languages
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-6">
                  From systems memory management to enterprise backend architecture and full-stack web frameworks:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                  {[
                    "Python (Automation & Data)",
                    "Java (Enterprise & JVM)",
                    "C & C++ (Systems & STL)",
                    "C# & .NET Core (APIs)",
                    "JavaScript & TypeScript (ES2025+)",
                  ].map((lang) => (
                    <div key={lang} className="flex items-center gap-2 text-xs font-medium text-gray-700 dark:text-gray-300">
                      <CheckCircle2 className="h-4 w-4 text-indigo-500 flex-shrink-0" />
                      <span>{lang}</span>
                    </div>
                  ))}
                </div>
              </div>
              <Link href="/browse">
                <button className="text-indigo-600 dark:text-indigo-400 font-semibold text-sm hover:underline flex items-center gap-1.5 cursor-pointer">
                  Browse Programming Languages <ArrowRight className="h-4 w-4" />
                </button>
              </Link>
            </ThemedSpotlightCard>
          </div>
        </TracingBeam>
      </section>

      {/* Closing CTA Banner */}
      <section className="py-20 px-6 max-w-5xl mx-auto">
        <MotionFadeUp>
          <ThemedSpotlightCard className="!p-10 md:!p-14 !rounded-3xl text-center" spotlightColor="rgba(59, 130, 246, 0.3)">
            <Award className="h-9 w-9 text-blue-500 mx-auto mb-4" />
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-gray-950 dark:text-white mb-3">
              Start learning. Earn verified certificates.
            </h2>
            <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 max-w-xl mx-auto mb-8">
              Track every completed lesson, ask the AI Polyglot Tutor anytime, save private notes, and unlock clean printable certificates when you finish a track.
            </p>
            <Link href="/dashboard">
              <button className="bg-gray-950 dark:bg-white text-white dark:text-gray-950 px-8 py-3.5 rounded-full font-semibold text-sm hover:bg-blue-600 dark:hover:bg-blue-500 dark:hover:text-white transition-colors cursor-pointer">
                Open Student Portal
              </button>
            </Link>
          </ThemedSpotlightCard>
        </MotionFadeUp>
      </section>

      {/* Minimal Editorial Footer */}
      <footer className="py-12 border-t border-black/[0.05] dark:border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500 dark:text-gray-500">
          <UniEdLogo size="sm" subtitle="Learning Academy" />
          <p>© 2026 UniEd. Built with Next.js, Gemini AI, React Bits &amp; Aceternity UI.</p>
        </div>
      </footer>
    </div>
  );
}
