"use client";
import { UserButton } from "@clerk/nextjs";
import { Search } from "lucide-react";
import React, { useState } from "react";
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
        <div className="sticky top-0 z-30 px-4 md:px-6 py-3.5 border-b flex items-center justify-between backdrop-blur-2xl bg-white/75 dark:bg-[#0B0D14]/75 border-black/[0.06] dark:border-white/[0.08] transition-colors">
            <form
                onSubmit={handleSearch}
                className="flex gap-2.5 border py-2 px-3.5 rounded-full bg-gray-100/80 dark:bg-white/[0.05] border-black/[0.06] dark:border-white/[0.08] items-center w-full max-w-sm focus-within:border-blue-500/60 focus-within:bg-white dark:focus-within:bg-white/[0.08] transition-all"
            >
                <Search className="h-4 w-4 text-gray-400 dark:text-gray-500 flex-shrink-0" />
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search languages, tutors, skills..."
                    className="bg-transparent outline-none w-full text-sm placeholder:text-gray-400 dark:placeholder:text-gray-500 text-gray-900 dark:text-gray-100"
                />
            </form>
            <div className="flex items-center gap-3">
                <ThemeToggle className="!rounded-full" />
                <UserButton />
            </div>
        </div>
    );
};

export default Header;
