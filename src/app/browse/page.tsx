"use client";
import React, { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import DashboardLayout from "@/components/layout/DashboardLayout";
import CourseCard from "@/components/course/CourseCard";
import { Filter, Loader2, Search, X, Globe, Code2 } from "lucide-react";
import { motion } from "motion/react";
import BlurText from "@/components/BlurText";
import { getAllCourses, searchCourses } from "@/lib/actions/courseActions";
import { CourseItem } from "@/lib/types";
import Link from "next/link";

const BrowseContent = () => {
    const searchParams = useSearchParams();
    const searchQuery = searchParams.get("search") || "";

    const [courses, setCourses] = useState<CourseItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedStream, setSelectedStream] = useState<"All" | "World Languages" | "Programming Languages">("All");
    const [activeFilter, setActiveFilter] = useState("All");

    const languageFilters = [
        "All",
        "Spanish",
        "Japanese",
        "French",
        "German",
        "Mandarin",
        "Italian",
        "Korean",
        "JavaScript / TS",
        "Java",
        "C / C++",
        "C# / .NET",
        "Python",
    ];

    useEffect(() => {
        const fetchCourses = async () => {
            setLoading(true);
            try {
                let data: CourseItem[];
                if (searchQuery.trim()) {
                    data = await searchCourses(searchQuery);
                } else {
                    data = await getAllCourses();
                }
                setCourses(data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        fetchCourses();
    }, [searchQuery]);

    // Filtering logic
    const filteredCourses = courses.filter((c) => {
        // First match stream
        if (selectedStream !== "All" && c.category !== selectedStream) {
            return false;
        }

        // Match language pill filter
        if (activeFilter === "All") return true;

        const nameLower = (c.name || "").toLowerCase();
        const descLower = (c.description || "").toLowerCase();
        const combined = `${nameLower} ${descLower}`;

        if (activeFilter === "Spanish") return combined.includes("spanish");
        if (activeFilter === "Japanese") return combined.includes("japanese") || combined.includes("hiragana");
        if (activeFilter === "French") return combined.includes("french");
        if (activeFilter === "German") return combined.includes("german");
        if (activeFilter === "Mandarin") return combined.includes("mandarin") || combined.includes("chinese");
        if (activeFilter === "Italian") return combined.includes("italian");
        if (activeFilter === "Korean") return combined.includes("korean") || combined.includes("hangul");
        if (activeFilter === "JavaScript / TS") return combined.includes("javascript") || combined.includes("typescript");
        if (activeFilter === "Java") return combined.includes("java") && !combined.includes("javascript");
        if (activeFilter === "C / C++") return combined.includes("c & c++") || combined.includes("c++") || combined.includes("pointers");
        if (activeFilter === "C# / .NET") return combined.includes("c#") || combined.includes(".net");
        if (activeFilter === "Python") return combined.includes("python");

        return true;
    });

    return (
        <div className="flex flex-col gap-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <BlurText
                        text="Explore Languages"
                        delay={60}
                        animateBy="words"
                        direction="top"
                        trigger="load"
                        className="text-3xl md:text-4xl font-semibold text-gray-950 dark:text-white tracking-[-0.03em]"
                    />
                    <p className="text-gray-500 dark:text-gray-400 mt-1 text-sm md:text-base">
                        Learn spoken world languages &amp; software programming languages with native tutors.
                    </p>
                </div>
                {searchQuery && (
                    <div className="flex items-center gap-2 bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 px-3.5 py-1.5 rounded-full text-sm border border-blue-100 dark:border-blue-900">
                        <Search className="h-4 w-4" />
                        <span>Search: <strong>&quot;{searchQuery}&quot;</strong></span>
                        <Link href="/browse" className="ml-1 hover:text-blue-900 dark:hover:text-blue-100">
                            <X className="h-3.5 w-3.5" />
                        </Link>
                    </div>
                )}
            </div>

            {/* Section Stream Tabs */}
            <div className="flex gap-1.5 p-1.5 bg-gray-100/90 dark:bg-white/[0.04] border border-black/[0.05] dark:border-white/[0.08] rounded-full w-fit max-w-full overflow-x-auto">
                {[
                    { id: "All" as const, label: `All Languages (${courses.length})`, icon: null },
                    { id: "World Languages" as const, label: "World Languages", icon: Globe },
                    { id: "Programming Languages" as const, label: "Programming Languages", icon: Code2 },
                ].map((tab) => {
                    const active = selectedStream === tab.id;
                    const Icon = tab.icon;
                    return (
                        <button
                            key={tab.id}
                            onClick={() => {
                                setSelectedStream(tab.id);
                                setActiveFilter("All");
                            }}
                            className={`relative flex items-center gap-2 px-5 py-2 rounded-full text-xs md:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                                active
                                    ? "text-gray-950 dark:text-white"
                                    : "text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200"
                            }`}
                        >
                            {active && (
                                <motion.div
                                    layoutId="browse-stream-pill"
                                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                                    className="absolute inset-0 rounded-full bg-white dark:bg-white/[0.12] shadow-xs"
                                />
                            )}
                            {Icon && <Icon className="relative z-10 h-4 w-4 text-blue-500" />}
                            <span className="relative z-10">{tab.label}</span>
                        </button>
                    );
                })}
            </div>

            {/* Language Pills Filter */}
            <div className="flex flex-wrap gap-2 items-center">
                <div className="flex items-center gap-1.5 text-gray-400 dark:text-gray-500 mr-2 text-xs font-semibold uppercase tracking-wider">
                    <Filter className="h-3.5 w-3.5" />
                    <span>Filter:</span>
                </div>
                {languageFilters.map((filter) => (
                    <button
                        key={filter}
                        onClick={() => setActiveFilter(filter)}
                        className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all border cursor-pointer ${
                            activeFilter === filter
                                ? "bg-blue-600 text-white border-blue-600 shadow-xs"
                                : "bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-300 border-gray-100 dark:border-gray-800 hover:border-blue-200 dark:hover:border-gray-700 hover:text-blue-600"
                        }`}
                    >
                        {filter}
                    </button>
                ))}
            </div>

            {/* Course Grid */}
            {loading ? (
                <div className="flex items-center justify-center min-h-[350px]">
                    <Loader2 className="h-10 w-10 text-blue-600 animate-spin" />
                </div>
            ) : filteredCourses.length === 0 ? (
                <div className="flex flex-col items-center justify-center min-h-[350px] bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-8 text-center">
                    <p className="text-lg font-bold text-gray-800 dark:text-gray-200 mb-1">No courses found</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                        {searchQuery
                            ? `No results matched "${searchQuery}". Try a different keyword.`
                            : `There are currently no courses matching the selected filters.`}
                    </p>
                    {(searchQuery || activeFilter !== "All" || selectedStream !== "All") && (
                        <button
                            onClick={() => {
                                setSelectedStream("All");
                                setActiveFilter("All");
                            }}
                            className="text-sm text-blue-600 dark:text-blue-400 font-bold hover:underline cursor-pointer"
                        >
                            Reset filters
                        </button>
                    )}
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filteredCourses.map((course) => (
                        <CourseCard key={course.id} course={course} />
                    ))}
                </div>
            )}
        </div>
    );
};

const Browse = () => {
    return (
        <DashboardLayout>
            <Suspense fallback={
                <div className="flex items-center justify-center min-h-[350px]">
                    <Loader2 className="h-10 w-10 text-blue-600 animate-spin" />
                </div>
            }>
                <BrowseContent />
            </Suspense>
        </DashboardLayout>
    );
};

export default Browse;
