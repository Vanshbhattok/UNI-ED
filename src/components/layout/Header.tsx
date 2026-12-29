"use client";
import { UserButton } from "@clerk/nextjs";
import { Search, Sparkles } from "lucide-react";
import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import ThemeToggle from "@/components/theme/ThemeToggle";

const Header = () => {
    const [query, setQuery] = useState("");
    const router = useRouter();

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (query.trim()) {
            router.push(`/browse?search=${encodeURIComponent(query.trim())}`);
        } else {
            router.push(`/browse`);
        }
    };

    return (
        <header className="px-3.5 md:px-4 py-2 rounded-2xl border flex items-center justify-between gap-3 backdrop-blur-2xl bg-white/80 dark:bg-[#0B0D14]/80 border-black/[0.07] dark:border-white/[0.09] shadow-[0_8px_30px_-14px_rgba(0,0,0,0.12)] transition-colors">
            <form
                onSubmit={handleSearch}
                className="flex gap-2.5 py-1.5 px-3 rounded-xl bg-black/[0.035] dark:bg-white/[0.05] border border-transparent focus-within:border-blue-500/50 focus-within:bg-white dark:focus-within:bg-white/[0.08] items-center w-full max-w-md transition-all"
            >
                <Search className="h-4 w-4 text-gray-400 dark:text-gray-500 flex-shrink-0" />
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search languages, engineering tracks..."
                    className="bg-transparent outline-none w-full text-sm placeholder:text-gray-400 dark:placeholder:text-gray-500 text-gray-900 dark:text-gray-100"
                />
                <span className="hidden sm:inline-flex items-center px-1.5 py-0.5 rounded-md bg-black/[0.05] dark:bg-white/[0.08] text-[10px] font-mono text-gray-400 flex-shrink-0">
                    ↵
                </span>
            </form>

            <div className="flex items-center gap-2.5 flex-shrink-0">
                <Link href="/admin/create-course" className="hidden sm:block">
                    <button className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-blue-600/10 text-blue-600 dark:text-blue-400 hover:bg-blue-600 hover:text-white border border-blue-500/20 transition-colors cursor-pointer">
                        <Sparkles className="h-3.5 w-3.5" />
                        AI Create
                    </button>
                </Link>
                <ThemeToggle className="!rounded-full" />
                <UserButton />
            </div>
        </header>
    );
};

export default Header;
