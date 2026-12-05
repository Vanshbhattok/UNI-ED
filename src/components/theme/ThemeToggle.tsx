"use client";

import React, { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "./ThemeProvider";

const emptySubscribe = () => () => {};

export default function ThemeToggle({ className = "" }: { className?: string }) {
    const { theme, toggleTheme } = useTheme();
    const mounted = useSyncExternalStore(
        emptySubscribe,
        () => true,
        () => false
    );

    if (!mounted) {
        return (
            <div className={`h-9 w-9 rounded-xl border border-gray-200 dark:border-gray-800 ${className}`} />
        );
    }

    return (
        <button
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
            className={`h-9 w-9 rounded-xl flex items-center justify-center transition-all cursor-pointer border ${
                theme === "dark"
                    ? "bg-gray-800 text-yellow-400 border-gray-700 hover:bg-gray-700"
                    : "bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100 hover:text-gray-900"
            } ${className}`}
            title={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
        >
            {theme === "dark" ? (
                <Sun className="h-4 w-4 transition-transform hover:rotate-45" />
            ) : (
                <Moon className="h-4 w-4 transition-transform hover:-rotate-12" />
            )}
        </button>
    );
}
