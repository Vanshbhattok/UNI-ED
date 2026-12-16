import { ArrowRight, Globe, Code2, Sparkles, CheckCircle2, Mic, Cpu, Award } from "lucide-react";
import Link from "next/link";
import React from "react";
import ThemeToggle from "@/components/theme/ThemeToggle";
import MobileNav from "@/components/layout/MobileNav";
import UniEdLogo from "@/components/brand/UniEdLogo";
import BlurText from "@/components/BlurText";
import ShinyText from "@/components/ShinyText";
import CountUp from "@/components/CountUp";
import GlareHover from "@/components/GlareHover";
import { MotionFadeUp, ThemedAurora, ThemedSpotlightCard } from "@/components/motion/MotionPrimitives";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#FAFAFC] dark:bg-[#050609] text-gray-900 dark:text-gray-100 transition-colors selection:bg-blue-500/20">
      {/* Floating Apple-Style Glass Pill Navbar */}
      <header className="fixed top-4 inset-x-0 z-50 px-4">
        <nav className="max-w-5xl mx-auto px-5 py-2.5 rounded-full backdrop-blur-2xl bg-white/75 dark:bg-[#0B0D14]/75 border border-black/[0.06] dark:border-white/[0.08] shadow-[0_8px_32px_-8px_rgba(0,0,0,0.12)] flex justify-between items-center">
          <Link href="/">
            <UniEdLogo size="sm" />
          </Link>

          <div className="hidden md:flex items-center gap-7 text-[13px] font-medium text-gray-600 dark:text-gray-300">
            <a href="#world-languages" className="hover:text-gray-900 dark:hover:text-white transition-colors">
              World Languages
            </a>
            <a href="#coding-languages" className="hover:text-gray-900 dark:hover:text-white transition-colors">
              Engineering
            </a>
            <a href="#bento" className="hover:text-gray-900 dark:hover:text-white transition-colors">
              Architecture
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

      {/* Full-Bleed WebGL Aurora Hero */}
      <section className="relative pt-36 pb-24 px-6 overflow-hidden border-b border-black/[0.05] dark:border-white/[0.06]">
        <div className="absolute inset-0 -z-0 pointer-events-none">
          <ThemedAurora />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#FAFAFC]/40 to-[#FAFAFC] dark:via-[#050609]/40 dark:to-[#050609]" />
        </div>

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <MotionFadeUp>
            <div className="inline-flex items-center gap-2 bg-white/80 dark:bg-white/[0.05] backdrop-blur-xl px-4 py-1.5 rounded-full text-xs font-semibold mb-8 border border-black/[0.07] dark:border-white/[0.1] shadow-xs">
              <Sparkles className="h-3.5 w-3.5 text-blue-500" />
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
              className="text-5xl sm:text-7xl md:text-[5.25rem] font-semibold text-gray-950 dark:text-white tracking-[-0.04em] leading-[1.03] justify-center"
            />
            <BlurText
              text="Speak globally. Build anything."
              delay={100}
              animateBy="words"
              direction="bottom"
              trigger="load"
              className="text-4xl sm:text-6xl md:text-[4.25rem] font-semibold bg-gradient-to-r from-blue-600 via-indigo-500 to-cyan-500 bg-clip-text text-transparent tracking-[-0.035em] leading-[1.08] justify-center mt-2"
            />
          </div>

          <MotionFadeUp delay={0.18}>
            <p className="text-base md:text-xl text-gray-600 dark:text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed font-normal">
              An interactive academy uniting spoken country languages and modern programming tracks — powered by native video, live phonetic practice, and real-time Gemini AI curriculum synthesis.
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
                  <button className="bg-blue-600 text-white px-8 py-4 rounded-full font-semibold text-sm hover:bg-blue-500 transition-colors shadow-[0_12px_32px_-8px_rgba(37,99,235,0.5)] flex items-center justify-center gap-2 group cursor-pointer w-full sm:w-auto">
                    Explore All Courses
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </GlareHover>
              </Link>

              <Link href="/admin/create-course" className="w-full sm:w-auto">
                <button className="bg-white/80 dark:bg-white/[0.06] backdrop-blur-xl text-gray-900 dark:text-white border border-black/[0.08] dark:border-white/[0.12] px-8 py-4 rounded-full font-semibold text-sm hover:bg-white dark:hover:bg-white/[0.1] transition-colors cursor-pointer w-full sm:w-auto flex items-center justify-center gap-2">
                  <Sparkles className="h-4 w-4 text-blue-500" />
                  Generate Course with AI
                </button>
              </Link>
            </div>
          </MotionFadeUp>

          {/* Real Project Metrics Strip */}
          <MotionFadeUp delay={0.38}>
            <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-3 max-w-4xl mx-auto">
              {[
                { val: 12, suffix: "", label: "Seeded Starter Courses", accent: "text-gray-950 dark:text-white" },
                { val: 7, suffix: "", label: "World Spoken Languages", accent: "text-blue-600 dark:text-blue-400" },
                { val: 5, suffix: "", label: "Engineering Languages", accent: "text-indigo-600 dark:text-indigo-400" },
                { val: 100, suffix: "%", label: "Live AI + Video Verified", accent: "text-emerald-600 dark:text-emerald-400" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="bg-white/75 dark:bg-white/[0.03] backdrop-blur-xl border border-black/[0.06] dark:border-white/[0.08] rounded-2xl p-5 text-left"
                >
                  <div className={`text-3xl font-semibold tracking-tight ${stat.accent}`}>
                    <CountUp to={stat.val} suffix={stat.suffix} duration={1.4} />
                  </div>
                  <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </MotionFadeUp>
        </div>
      </section>

      {/* Apple-Style Bento Feature Showcase */}
      <section id="bento" className="scroll-mt-24 py-24 px-6 max-w-7xl mx-auto">
        <MotionFadeUp>
          <div className="max-w-2xl mb-14">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400 mb-3">
              Designed for Retention
            </p>
            <h2 className="text-3xl md:text-5xl font-semibold tracking-[-0.03em] text-gray-950 dark:text-white leading-tight">
              Every detail tuned for active mastery.
            </h2>
          </div>
        </MotionFadeUp>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <MotionFadeUp delay={0.05} className="md:col-span-2">
            <ThemedSpotlightCard className="h-full !p-8 !rounded-3xl" spotlightColor="rgba(59, 130, 246, 0.25)">
              <div className="flex items-center gap-3 mb-5">
                <div className="h-10 w-10 rounded-2xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                  <Cpu className="h-5 w-5" />
                </div>
                <span className="text-xs font-semibold uppercase tracking-widest text-gray-400">Real-Time Synthesis</span>
              </div>
              <h3 className="text-2xl font-semibold tracking-tight text-gray-950 dark:text-white mb-2">
                Instant AI Course Studio
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed max-w-xl">
                Type any subject — DevOps, Korean, Rust, or Italian — and Gemini 2.5 Flash builds a structured syllabus while verifying live YouTube tutorials and topic banners in real time. Your generated courses stay private to your personal workspace.
              </p>
            </ThemedSpotlightCard>
          </MotionFadeUp>

          <MotionFadeUp delay={0.12}>
            <ThemedSpotlightCard className="h-full !p-8 !rounded-3xl" spotlightColor="rgba(16, 185, 129, 0.25)">
              <div className="flex items-center gap-3 mb-5">
                <div className="h-10 w-10 rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                  <Mic className="h-5 w-5" />
                </div>
                <span className="text-xs font-semibold uppercase tracking-widest text-gray-400">Voice &amp; Syntax</span>
              </div>
              <h3 className="text-2xl font-semibold tracking-tight text-gray-950 dark:text-white mb-2">
                Active Practice Labs
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                Native speech synthesis for 10 spoken languages, one-click idiomatic code snippets for 8 engineering languages, and instant-feedback quizzes.
              </p>
            </ThemedSpotlightCard>
          </MotionFadeUp>
        </div>
      </section>

      {/* Two Pillars Section */}
      <section className="py-20 px-6 max-w-7xl mx-auto border-t border-black/[0.05] dark:border-white/[0.06]">
        <div className="grid md:grid-cols-2 gap-6">
          <MotionFadeUp delay={0.08}>
            <ThemedSpotlightCard
              id="world-languages"
              spotlightColor="rgba(37, 99, 235, 0.28)"
              className="scroll-mt-24 h-full flex flex-col justify-between !p-9 !rounded-3xl"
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
                  ].map(lang => (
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
          </MotionFadeUp>

          <MotionFadeUp delay={0.16}>
            <ThemedSpotlightCard
              id="coding-languages"
              spotlightColor="rgba(124, 58, 237, 0.28)"
              className="scroll-mt-24 h-full flex flex-col justify-between !p-9 !rounded-3xl"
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
                  ].map(lang => (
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
          </MotionFadeUp>
        </div>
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
              Track every completed lesson, ask the 24/7 AI Polyglot Tutor anytime, and unlock printable certificates when you finish a track.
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
          <p>© 2026 UniEd. Built with Next.js, Gemini AI &amp; React Bits.</p>
        </div>
      </footer>
    </div>
  );
}
