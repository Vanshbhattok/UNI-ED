import { Languages, ArrowRight, Globe, Code2, Sparkles, Star, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import React from "react";
import ThemeToggle from "@/components/theme/ThemeToggle";
import MobileNav from "@/components/layout/MobileNav";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors">
      {/* Header */}
      <nav className="p-6 flex justify-between items-center max-w-7xl mx-auto border-b border-gray-100 dark:border-gray-900">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-md shadow-blue-200 dark:shadow-none">
            <Languages className="text-white h-6 w-6" />
          </div>
          <div className="flex flex-col">
            <span className="font-extrabold text-2xl text-blue-600 dark:text-blue-400 tracking-tight leading-none">UniEd</span>
            <span className="text-[10px] text-gray-400 font-semibold tracking-wider uppercase mt-1">Language Academy</span>
          </div>
        </div>

        <div className="hidden md:flex gap-8 text-gray-600 dark:text-gray-300 font-medium text-sm">
          <Link href="#world-languages" className="hover:text-blue-600 dark:hover:text-blue-400">World Languages</Link>
          <Link href="#coding-languages" className="hover:text-blue-600 dark:hover:text-blue-400">Coding Languages</Link>
          <Link href="/browse" className="hover:text-blue-600 dark:hover:text-blue-400">Explore Catalog</Link>
        </div>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Link href="/dashboard" className="hidden sm:block">
            <button className="bg-blue-600 text-white px-5 py-2.5 rounded-full font-bold text-sm hover:bg-blue-700 transition-all shadow-md shadow-blue-200 dark:shadow-none cursor-pointer">
              Launch Portal
            </button>
          </Link>
          <MobileNav />
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-20 pb-28 px-6 overflow-hidden relative">
        <div className="max-w-7xl mx-auto text-center relative">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -z-10 w-[700px] h-[700px] bg-blue-100 dark:bg-blue-950/40 rounded-full blur-3xl opacity-50" />

          <div className="inline-flex items-center gap-2 bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 px-4 py-1.5 rounded-full text-xs font-bold mb-8 border border-blue-100 dark:border-blue-900 shadow-xs">
            <Sparkles className="h-4 w-4" />
            <span>Spoken World Languages + Top Software Engineering Languages</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 dark:text-white mb-6 tracking-tight leading-tight">
            Master Any Language with <br className="hidden md:block" />
            <span className="text-blue-600 dark:text-blue-400 bg-clip-text">Native Tutors & AI</span>
          </h1>

          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
            The dual-engine language academy. Master spoken country languages like <strong>Spanish, Japanese, French, German & Mandarin</strong>, and industry-standard coding languages like <strong>Java, C++, C#, TypeScript & Python</strong>.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/browse">
              <button className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 dark:shadow-none flex items-center justify-center gap-2 group cursor-pointer w-full sm:w-auto">
                Explore All Languages
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
            <Link href="/dashboard">
              <button className="bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-200 border-2 border-gray-200 dark:border-gray-800 px-8 py-4 rounded-2xl font-bold hover:bg-gray-50 dark:hover:bg-gray-800 transition-all cursor-pointer w-full sm:w-auto">
                Student Dashboard
              </button>
            </Link>
          </div>

          {/* Social Proof */}
          <div className="mt-16 flex flex-col items-center">
            <div className="flex gap-1 mb-2">
              {[1, 2, 3, 4, 5].map(i => (
                <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <p className="text-gray-500 dark:text-gray-400 font-semibold tracking-wide text-xs uppercase">
              Chosen by 50,000+ polyglots & software developers
            </p>
          </div>
        </div>
      </section>

      {/* Two Pillars Section */}
      <section id="features" className="py-20 bg-gray-50 dark:bg-gray-900/60 border-y border-gray-100 dark:border-gray-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-extrabold tracking-tight mb-3">Two Worlds. One Learning Platform.</h2>
            <p className="text-gray-500 dark:text-gray-400 text-base">Whether you want to speak with native fluency abroad or architect high-scale software, UniEd has you covered.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* World Languages Card */}
            <div id="world-languages" className="bg-white dark:bg-gray-900 p-8 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-xs flex flex-col justify-between">
              <div>
                <div className="h-14 w-14 bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 rounded-2xl flex items-center justify-center mb-6">
                  <Globe className="h-7 w-7" />
                </div>
                <div className="inline-block px-3 py-1 bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
                  Human Spoken Languages
                </div>
                <h3 className="text-2xl font-bold mb-3">World Languages</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-6">
                  Learn through authentic video lessons taught by native speakers. Master phonetics, character stroke order, essential greetings, and real-life dialogues in:
                </p>
                <div className="grid grid-cols-2 gap-3 mb-6">
                  {["🇪🇸 Spanish (Castilian & Latin)", "🇯🇵 Japanese (Hiragana & Kanji)", "🇫🇷 French (Parisian Pronunciation)", "🇩🇪 German (Grammar & Genders)", "🇨🇳 Mandarin (Tones & Pinyin)", "🇮🇹 Italian (Conversational & Culture)", "🇰🇷 Korean (Hangul & Honorifics)"].map(lang => (
                    <div key={lang} className="flex items-center gap-2 text-xs font-semibold text-gray-700 dark:text-gray-300">
                      <CheckCircle2 className="h-4 w-4 text-green-500 flex-shrink-0" />
                      <span>{lang}</span>
                    </div>
                  ))}
                </div>
              </div>
              <Link href="/browse">
                <button className="text-blue-600 dark:text-blue-400 font-bold text-sm hover:underline flex items-center gap-1 cursor-pointer">
                  Browse World Languages →
                </button>
              </Link>
            </div>

            {/* Coding Languages Card */}
            <div id="coding-languages" className="bg-white dark:bg-gray-900 p-8 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-xs flex flex-col justify-between">
              <div>
                <div className="h-14 w-14 bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 rounded-2xl flex items-center justify-center mb-6">
                  <Code2 className="h-7 w-7" />
                </div>
                <div className="inline-block px-3 py-1 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
                  Software Engineering
                </div>
                <h3 className="text-2xl font-bold mb-3">Programming Languages</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-6">
                  From low-level memory control to modern full-stack web and cloud systems. Comprehensive video guides and architectural walkthroughs in:
                </p>
                <div className="grid grid-cols-2 gap-3 mb-6">
                  {["Python (Data & Automation)", "Java (Enterprise & JVM)", "C & C++ (Systems & Pointers)", "C# & .NET Core (Backend & Cloud)", "JavaScript & TypeScript (ES2025+)"].map(lang => (
                    <div key={lang} className="flex items-center gap-2 text-xs font-semibold text-gray-700 dark:text-gray-300">
                      <CheckCircle2 className="h-4 w-4 text-indigo-500 flex-shrink-0" />
                      <span>{lang}</span>
                    </div>
                  ))}
                </div>
              </div>
              <Link href="/browse">
                <button className="text-indigo-600 dark:text-indigo-400 font-bold text-sm hover:underline flex items-center gap-1 cursor-pointer">
                  Browse Programming Languages →
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 border-t border-gray-100 dark:border-gray-900 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="flex items-center gap-3 justify-center mb-6">
            <div className="h-8 w-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <Languages className="text-white h-5 w-5" />
            </div>
            <span className="font-extrabold text-xl text-blue-600 dark:text-blue-400">UniEd</span>
          </div>
          <p className="text-gray-500 dark:text-gray-500 text-sm mb-4">
            The Complete Language Academy for World & Programming Languages.
          </p>
          <p className="text-gray-400 dark:text-gray-600 text-xs">© 2026 UniEd. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
