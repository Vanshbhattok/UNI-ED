"use client";

import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { usePathname } from "next/navigation";
import Sidebar from "./Sidebar";
import Header from "./Header";
import { Menu, X } from "lucide-react";
import { SmoothScroll, ScrollProgressBar } from "@/components/motion/ScrollEffects";

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
    const [drawerOpen, setDrawerOpen] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        if (drawerOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
        return () => {
            document.body.style.overflow = "";
        };
    }, [drawerOpen]);

    return (
        <div className="relative bg-[#F5F6FA] dark:bg-[#040508] min-h-screen text-gray-900 dark:text-gray-100 transition-colors overflow-x-clip">
            <SmoothScroll />
            <ScrollProgressBar />

            {/* Subtle Ambient Architectural Canvas */}
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute -top-40 -left-20 h-[420px] w-[420px] rounded-full bg-blue-500/[0.06] dark:bg-blue-600/[0.09] blur-[120px]" />
                <div className="absolute top-1/3 -right-24 h-[380px] w-[380px] rounded-full bg-indigo-500/[0.05] dark:bg-indigo-600/[0.08] blur-[120px]" />
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_90%_80%_at_50%_0%,#000_55%,transparent_100%)]" />
            </div>

            {/* Floating Desktop Glass Rail */}
            <div className="hidden md:flex fixed inset-y-0 left-0 w-[272px] p-3.5 z-50">
                <div className="w-full h-full">
                    <Sidebar />
                </div>
            </div>

            {/* Mobile drawer overlay */}
            {drawerOpen && (
                <div
                    className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm md:hidden transition-opacity"
                    onClick={() => setDrawerOpen(false)}
                />
            )}

            {/* Mobile drawer panel */}
            <div
                className={`fixed inset-y-0 left-0 z-[70] w-72 p-3 transform transition-transform duration-300 ease-out md:hidden ${
                    drawerOpen ? "translate-x-0" : "-translate-x-full"
                }`}
            >
                <div
                    className="relative h-full"
                    onClick={(e) => {
                        if ((e.target as HTMLElement).closest("a")) {
                            setDrawerOpen(false);
                        }
                    }}
                >
                    <button
                        onClick={() => setDrawerOpen(false)}
                        className="absolute top-4 right-4 z-20 h-8 w-8 rounded-full bg-black/[0.06] dark:bg-white/[0.1] flex items-center justify-center text-gray-500 dark:text-gray-300 hover:bg-black/[0.1] dark:hover:bg-white/[0.16] transition-colors cursor-pointer"
                        aria-label="Close menu"
                    >
                        <X className="h-4 w-4" />
                    </button>
                    <Sidebar />
                </div>
            </div>

            {/* Main Content Stage */}
            <div className="relative z-10 md:pl-[272px] min-h-screen flex flex-col">
                <div className="sticky top-0 z-30 flex items-center gap-2 px-3 pt-3 md:px-6 md:pt-3.5">
                    <button
                        onClick={() => setDrawerOpen(true)}
                        className="md:hidden h-11 w-11 rounded-2xl bg-white/80 dark:bg-[#0D1017]/80 backdrop-blur-xl border border-black/[0.07] dark:border-white/[0.1] flex items-center justify-center text-gray-700 dark:text-gray-200 shadow-xs cursor-pointer flex-shrink-0"
                        aria-label="Open menu"
                    >
                        <Menu className="h-5 w-5" />
                    </button>
                    <div className="flex-1 min-w-0">
                        <Header />
                    </div>
                </div>

                <motion.main
                    key={pathname}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="px-4 py-6 md:px-8 md:py-7 flex-1 max-w-[1440px] w-full mx-auto"
                >
                    {children}
                </motion.main>
            </div>
        </div>
    );
};

export default DashboardLayout;
