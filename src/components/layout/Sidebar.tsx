"use client";
import { Layout, Globe, Sparkles, ShieldCheck, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import React from "react";
import GlareHover from "@/components/GlareHover";
import UniEdLogo from "@/components/brand/UniEdLogo";

const MENU_LIST = [
    { id: 1, name: "Dashboard", icon: Layout, path: "/dashboard" },
    { id: 2, name: "Browse Tracks", icon: Globe, path: "/browse" },
    { id: 3, name: "Course Studio", icon: ShieldCheck, path: "/admin" },
    { id: 4, name: "AI Builder", icon: Sparkles, path: "/admin/create-course" },
];

const Sidebar = () => {
    const pathname = usePathname();

    return (
        <aside className="h-full rounded-3xl border border-black/[0.07] dark:border-white/[0.09] overflow-y-auto bg-white/80 dark:bg-[#0B0D14]/80 backdrop-blur-2xl shadow-[0_20px_50px_-24px_rgba(0,0,0,0.12)] dark:shadow-[0_20px_60px_-24px_rgba(0,0,0,0.75)] flex flex-col justify-between transition-colors">
            <div>
                <Link href="/" className="px-5 pt-6 pb-5 block border-b border-black/[0.05] dark:border-white/[0.06]">
                    <UniEdLogo size="md" subtitle="Learning Academy" />
                </Link>

                <p className="px-5 pt-5 pb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-gray-400 dark:text-gray-500">
                    Workspace
                </p>

                <nav className="flex flex-col gap-1 px-3">
                    {MENU_LIST.map((item) => {
                        const isActive = pathname === item.path;
                        return (
                            <Link
                                key={item.id}
                                href={item.path}
                                className={`relative flex gap-3 items-center py-2.5 px-3.5 rounded-xl text-[13px] transition-colors cursor-pointer ${
                                    isActive
                                        ? "text-gray-950 dark:text-white font-semibold"
                                        : "text-gray-500 dark:text-gray-400 font-medium hover:text-gray-950 dark:hover:text-white"
                                }`}
                            >
                                {isActive && (
                                    <motion.div
                                        layoutId="sidebar-active-pill"
                                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                                        className="absolute inset-0 rounded-xl bg-black/[0.05] dark:bg-white/[0.09] border border-black/[0.05] dark:border-white/[0.08]"
                                    />
                                )}
                                <item.icon
                                    className={`relative z-10 h-4 w-4 ${
                                        isActive ? "text-blue-600 dark:text-blue-400" : "text-gray-400 dark:text-gray-500"
                                    }`}
                                />
                                <span className="relative z-10 flex-1">{item.name}</span>
                                {isActive && (
                                    <span className="relative z-10 h-1.5 w-1.5 rounded-full bg-blue-500" />
                                )}
                            </Link>
                        );
                    })}
                </nav>
            </div>

            <div className="p-3.5">
                <GlareHover
                    glareColor="#60a5fa"
                    glareOpacity={0.25}
                    borderRadius="1.25rem"
                    width="100%"
                    height="auto"
                    background="transparent"
                    borderColor="transparent"
                >
                    <div className="p-4 bg-gradient-to-br from-[#0F172A] via-[#111827] to-[#1E1B4B] text-white rounded-2xl border border-white/[0.08]">
                        <div className="flex items-center justify-between mb-2">
                            <span className="inline-flex items-center gap-1.5 text-cyan-300 font-semibold text-[10px] uppercase tracking-[0.16em]">
                                <Sparkles className="h-3 w-3" />
                                Gemini 2.5
                            </span>
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        </div>
                        <p className="text-xs font-medium text-white/90 leading-snug mb-3">
                            Build a private course on any topic in seconds.
                        </p>
                        <Link href="/admin/create-course">
                            <button className="w-full bg-white text-gray-950 hover:bg-blue-50 text-xs font-semibold py-2 rounded-xl transition-colors cursor-pointer inline-flex items-center justify-center gap-1">
                                Open AI Builder
                                <ArrowUpRight className="h-3.5 w-3.5" />
                            </button>
                        </Link>
                    </div>
                </GlareHover>
            </div>
        </aside>
    );
};

export default Sidebar;
