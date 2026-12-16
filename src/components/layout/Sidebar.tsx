"use client";
import { Layout, Globe, Sparkles, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import React from "react";
import GlareHover from "@/components/GlareHover";
import UniEdLogo from "@/components/brand/UniEdLogo";

const Sidebar = () => {
    const menuList = [
        { id: 1, name: "Dashboard", icon: Layout, path: "/dashboard" },
        { id: 2, name: "Browse Languages", icon: Globe, path: "/browse" },
        { id: 3, name: "Course Studio", icon: ShieldCheck, path: "/admin" },
        { id: 4, name: "AI Course Builder", icon: Sparkles, path: "/admin/create-course" },
    ];

    const pathname = usePathname();

    return (
        <div className="h-screen border-r border-black/[0.06] dark:border-white/[0.08] overflow-y-auto bg-white/85 dark:bg-[#0B0D14]/90 backdrop-blur-2xl flex flex-col justify-between transition-colors">
            <div>
                <Link href="/" className="p-6 block">
                    <UniEdLogo size="md" subtitle="Language Academy" />
                </Link>

                <div className="flex flex-col w-full mt-2 gap-1 px-3">
                    {menuList.map((item) => {
                        const isActive = pathname === item.path;
                        return (
                            <Link
                                key={item.id}
                                href={item.path}
                                className={`relative flex gap-3 items-center py-3 px-4 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                                    isActive
                                        ? "text-blue-600 dark:text-white font-semibold"
                                        : "text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100"
                                }`}
                            >
                                {isActive && (
                                    <motion.div
                                        layoutId="sidebar-active-pill"
                                        transition={{ type: "spring", stiffness: 360, damping: 30 }}
                                        className="absolute inset-0 rounded-xl bg-blue-500/10 dark:bg-white/[0.08] border border-blue-500/15 dark:border-white/[0.08]"
                                    />
                                )}
                                <item.icon className={`relative z-10 h-4 w-4 ${isActive ? "text-blue-600 dark:text-blue-400" : "text-gray-400 dark:text-gray-500"}`} />
                                <span className="relative z-10">{item.name}</span>
                            </Link>
                        );
                    })}
                </div>
            </div>

            <div className="p-4">
                <GlareHover
                    glareColor="#60a5fa"
                    glareOpacity={0.25}
                    borderRadius="1rem"
                    width="100%"
                    height="auto"
                    background="transparent"
                    borderColor="transparent"
                >
                    <div className="p-5 bg-gradient-to-br from-slate-900 to-slate-950 dark:from-white/[0.06] dark:to-white/[0.02] text-white rounded-2xl border border-black/[0.08] dark:border-white/[0.08]">
                        <div className="flex items-center gap-2 text-blue-400 font-bold text-[11px] uppercase tracking-widest mb-1.5">
                            <Sparkles className="h-3.5 w-3.5" />
                            <span>AI Course Studio</span>
                        </div>
                        <p className="text-xs text-gray-300 leading-relaxed mb-3.5">
                            Generate bespoke video curricula on any language or engineering topic in seconds.
                        </p>
                        <Link href="/admin/create-course">
                            <button className="w-full bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold py-2.5 rounded-xl transition-colors cursor-pointer">
                                Create Curriculum
                            </button>
                        </Link>
                    </div>
                </GlareHover>
            </div>
        </div>
    );
};

export default Sidebar;
