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
        <div className="p-4 md:p-5 border-b flex items-center justify-between shadow-xs bg-white dark:bg-gray-900 border-gray-100 dark:border-gray-800 transition-colors">
            <form onSubmit={handleSearch} className="flex gap-2 border p-2 px-3 rounded-xl bg-gray-50 dark:bg-gray-800/70 border-gray-200 dark:border-gray-700 items-center w-full max-w-sm focus-within:border-blue-500 focus-within:bg-white dark:focus-within:bg-gray-800 transition-all">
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
                <ThemeToggle />
                <UserButton />
            </div>
        </div>
    );
};

export default Header;
