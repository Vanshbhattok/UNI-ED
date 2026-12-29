"use client";
import React, { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import DashboardLayout from "@/components/layout/DashboardLayout";
import CourseCard from "@/components/course/CourseCard";
import { Filter, Loader2, Search, X, Globe, Code2, ArrowRight, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import BlurText from "@/components/BlurText";
import CountUp from "@/components/CountUp";
import GlareHover from "@/components/GlareHover";
import { ThemedAurora } from "@/components/motion/MotionPrimitives";
import { getAllCourses, searchCourses } from "@/lib/actions/courseActions";
import { CourseItem } from "@/lib/types";
import Link from "next/link";
import Image from "next/image";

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

    const filteredCourses = courses.filter((c) => {
        if (selectedStream !== "All" && c.category !== selectedStream) return false;
        if (activeFilter === "All") return true;

        const combined = `${(c.name || "").toLowerCase()} ${(c.description || "").toLowerCase()}`;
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

    const featured = filteredCourses[0];

    return (
        <div className="flex flex-col gap-7">
            {/* Storefront Featured Spotlight Banner */}
            <div className="relative overflow-hidden rounded-3xl border border-black/[0.07] dark:border-white/[0.1] bg-[#0B0D14] text-white p-7 md:p-10 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.4)]">
                {featured?.image ? (
                    <>
                        <Image
                            src={featured.image}
                            alt={featured.name}
                            fill
                            className="object-cover opacity-25 scale-105 blur-[2px]"
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-[#050609] via-[#050609]/80 to-[#050609]/35" />
                    </>
                ) : (
                    <div className="absolute inset-0 opacity-80">
                        <ThemedAurora />
                        <div className="absolute inset-0 bg-gradient-to-r from-[#050609]/90 via-[#050609]/50 to-transparent" />
                    </div>
                )}

                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                    <div className="lg:col-span-8">
                        <div className="flex flex-wrap items-center gap-2 mb-3">
                            <span className="inline-flex items-center gap-1.5 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-widest border border-white/15">
                                <Sparkles className="h-3 w-3 text-cyan-300" />
                                <CountUp to={filteredCourses.length} duration={0.6} /> Tracks Available
                            </span>
                            {searchQuery && (
                                <span className="inline-flex items-center gap-1.5 bg-blue-500/20 text-blue-200 px-3 py-1 rounded-full text-xs border border-blue-400/30">
                                    <Search className="h-3 w-3" />
                                    &quot;{searchQuery}&quot;
                                    <Link href="/browse" className="hover:text-white">
                                        <X className="h-3 w-3" />
                                    </Link>
                                </span>
                            )}
                        </div>
                        <BlurText
                            text={featured ? "Featured Track" : "Explore Languages"}
                            delay={55}
                            animateBy="words"
                            direction="top"
                            trigger="load"
                            className="text-3xl md:text-4xl font-semibold tracking-[-0.03em] text-white"
                        />
                        <p className="text-white/75 text-sm md:text-base mt-2 max-w-xl line-clamp-2">
                            {featured
                                ? `${featured.name} — ${featured.description}`
                                : "Curated spoken world languages and software engineering tracks, plus your private AI-generated courses."}
                        </p>
                        {featured && (
                            <div className="mt-5 flex flex-wrap gap-3">
                                <Link href={`/course/${featured.id}`}>
                                    <GlareHover width="auto" height="auto" borderRadius="9999px" glareColor="#ffffff" glareOpacity={0.35} background="transparent" borderColor="transparent">
                                        <button className="bg-white text-gray-950 hover:bg-blue-50 px-5 py-2.5 rounded-full text-xs font-semibold transition-colors cursor-pointer inline-flex items-center gap-1.5">
                                            Open Featured Course
                                            <ArrowRight className="h-3.5 w-3.5" />
                                        </button>
                                    </GlareHover>
                                </Link>
                                <Link href="/admin/create-course">
                                    <button className="bg-white/10 hover:bg-white/20 text-white border border-white/20 px-5 py-2.5 rounded-full text-xs font-semibold transition-colors cursor-pointer inline-flex items-center gap-1.5">
                                        <Sparkles className="h-3.5 w-3.5" />
                                        Generate Custom Track
                                    </button>
                                </Link>
                            </div>
                        )}
                    </div>

                    {featured?.image && (
                        <div className="hidden lg:block lg:col-span-4">
                            <Link href={`/course/${featured.id}`}>
                                <div className="relative aspect-video rounded-2xl overflow-hidden border border-white/20 shadow-2xl group cursor-pointer">
                                    <Image
                                        src={featured.image}
                                        alt={featured.name}
                                        fill
                                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                </div>
                            </Link>
                        </div>
                    )}
                </div>
            </div>

            {/* Glass Filter Dock */}
            <div className="flex flex-col gap-4">
                <div className="flex gap-1.5 p-1.5 bg-black/[0.04] dark:bg-white/[0.04] border border-black/[0.06] dark:border-white/[0.08] rounded-full w-fit max-w-full overflow-x-auto backdrop-blur-xl">
                    {[
                        { id: "All" as const, label: `All (${courses.length})`, icon: null },
                        { id: "World Languages" as const, label: "World Languages", icon: Globe },
                        { id: "Programming Languages" as const, label: "Programming", icon: Code2 },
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

                <div className="flex flex-wrap gap-2 items-center">
                    <div className="flex items-center gap-1.5 text-gray-400 mr-1 text-[11px] font-semibold uppercase tracking-wider">
                        <Filter className="h-3.5 w-3.5" />
                        <span>Filter:</span>
                    </div>
                    {languageFilters.map((filter) => (
                        <button
                            key={filter}
                            onClick={() => setActiveFilter(filter)}
                            className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors border cursor-pointer ${
                                activeFilter === filter
                                    ? "bg-gray-950 dark:bg-white text-white dark:text-gray-950 border-transparent"
                                    : "bg-white/75 dark:bg-white/[0.04] text-gray-600 dark:text-gray-300 border-black/[0.06] dark:border-white/[0.08] hover:border-blue-400/60"
                            }`}
                        >
                            {filter}
                        </button>
                    ))}
                </div>
            </div>

            {/* Course Grid */}
            {loading ? (
                <div className="flex items-center justify-center min-h-[340px]">
                    <Loader2 className="h-9 w-9 text-blue-600 animate-spin" />
                </div>
            ) : filteredCourses.length === 0 ? (
                <div className="flex flex-col items-center justify-center min-h-[320px] bg-white/70 dark:bg-[#0D1017] rounded-3xl border border-black/[0.06] dark:border-white/[0.08] p-8 text-center">
                    <p className="text-lg font-semibold text-gray-900 dark:text-white mb-1">No courses found</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                        {searchQuery
                            ? `No results matched "${searchQuery}". Try another keyword.`
                            : "No courses match the selected filters."}
                    </p>
                    <button
                        onClick={() => {
                            setSelectedStream("All");
                            setActiveFilter("All");
                        }}
                        className="text-sm text-blue-600 dark:text-blue-400 font-semibold hover:underline cursor-pointer"
                    >
                        Reset filters
                    </button>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                    {filteredCourses.map((course, idx) => (
                        <motion.div
                            key={course.id}
                            layout
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.08 }}
                            transition={{ duration: 0.42, delay: Math.min(idx * 0.04, 0.3), ease: [0.22, 1, 0.36, 1] }}
                        >
                            <CourseCard course={course} />
                        </motion.div>
                    ))}
                </div>
            )}
        </div>
    );
};

const Browse = () => {
    return (
        <DashboardLayout>
            <Suspense
                fallback={
                    <div className="flex items-center justify-center min-h-[350px]">
                        <Loader2 className="h-9 w-9 text-blue-600 animate-spin" />
                    </div>
                }
            >
                <BrowseContent />
            </Suspense>
        </DashboardLayout>
    );
};

export default Browse;
