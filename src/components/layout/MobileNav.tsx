"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export default function MobileNav() {
    const [open, setOpen] = useState(false);

    return (
        <>
            <button
                onClick={() => setOpen(true)}
                className="md:hidden h-10 w-10 rounded-xl border border-gray-200 dark:border-gray-700 flex items-center justify-center text-gray-600 dark:text-gray-300 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                aria-label="Open navigation menu"
            >
                <Menu className="h-5 w-5" />
            </button>
            {open && (
                <div className="fixed inset-0 z-50 md:hidden">
                    <div
                        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
                        onClick={() => setOpen(false)}
                    />
                    <div className="absolute top-0 right-0 w-72 h-full bg-white dark:bg-gray-900 shadow-2xl p-6 flex flex-col gap-6 border-l border-gray-100 dark:border-gray-800">
                        <div className="flex justify-end">
                            <button
                                onClick={() => setOpen(false)}
                                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 cursor-pointer p-1"
                                aria-label="Close navigation menu"
                            >
                                <X className="h-5 w-5" />
                            </button>
                        </div>
                        <Link
                            href="#world-languages"
                            onClick={() => setOpen(false)}
                            className="text-gray-700 dark:text-gray-300 font-semibold hover:text-blue-600 dark:hover:text-blue-400"
                        >
                            World Languages
                        </Link>
                        <Link
                            href="#coding-languages"
                            onClick={() => setOpen(false)}
                            className="text-gray-700 dark:text-gray-300 font-semibold hover:text-blue-600 dark:hover:text-blue-400"
                        >
                            Coding Languages
                        </Link>
                        <Link
                            href="/browse"
                            onClick={() => setOpen(false)}
                            className="text-gray-700 dark:text-gray-300 font-semibold hover:text-blue-600 dark:hover:text-blue-400"
                        >
                            Explore Catalog
                        </Link>
                        <Link href="/dashboard" onClick={() => setOpen(false)}>
                            <button className="w-full bg-blue-600 text-white px-5 py-2.5 rounded-full font-bold text-sm hover:bg-blue-700 transition-all cursor-pointer">
                                Launch Portal
                            </button>
                        </Link>
                    </div>
                </div>
            )}
        </>
    );
}

