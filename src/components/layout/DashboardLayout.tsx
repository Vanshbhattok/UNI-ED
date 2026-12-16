"use client";

import React, { useState, useEffect } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";
import { Menu, X } from "lucide-react";

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
    const [drawerOpen, setDrawerOpen] = useState(false);

    // Prevent body scroll when drawer is open
    useEffect(() => {
        if (drawerOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
        return () => { document.body.style.overflow = ""; };
    }, [drawerOpen]);

    return (
        <div className="bg-[#FAFAFC] dark:bg-[#050609] min-h-screen text-gray-900 dark:text-gray-100 transition-colors">
            {/* Desktop sidebar */}
            <div className="h-screen w-64 flex-col fixed inset-y-0 z-50 hidden md:flex">
                <Sidebar />
            </div>

            {/* Mobile drawer overlay */}
            {drawerOpen && (
                <div
                    className="fixed inset-0 z-[60] bg-black/40 backdrop-blur-sm md:hidden transition-opacity"
                    onClick={() => setDrawerOpen(false)}
                />
            )}

            {/* Mobile drawer panel */}
            <div
                className={`fixed inset-y-0 left-0 z-[70] w-72 transform transition-transform duration-300 ease-in-out md:hidden ${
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
                        className="absolute top-4 right-3 z-10 h-8 w-8 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors cursor-pointer"
                    >
                        <X className="h-4 w-4" />
                    </button>
                    <Sidebar />
                </div>
            </div>

            <div className="md:ml-64 bg-[#FAFAFC] dark:bg-[#050609] min-h-screen flex flex-col">
                {/* Header with hamburger */}
                <div className="flex items-center">
                    <button
                        onClick={() => setDrawerOpen(true)}
                        className="md:hidden ml-3 mt-3 h-10 w-10 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors cursor-pointer shadow-sm flex-shrink-0"
                        aria-label="Open menu"
                    >
                        <Menu className="h-5 w-5" />
                    </button>
                    <div className="flex-1">
                        <Header />
                    </div>
                </div>
                <main className="p-4 md:p-8 flex-1">
                    {children}
                </main>
            </div>
        </div>
    );
};

export default DashboardLayout;
