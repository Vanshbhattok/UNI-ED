"use client";
import React, { useEffect, useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { useUser } from "@clerk/nextjs";
import { getUserEnrollments } from "@/lib/actions/courseActions";
import { getLearningActivity } from "@/lib/actions/lessonActions";
import { CourseItem, LearningActivityStats } from "@/lib/types";
import CourseCard from "@/components/course/CourseCard";
import CountUp from "@/components/CountUp";
import BlurText from "@/components/BlurText";
import GlareHover from "@/components/GlareHover";
import { MotionFadeUp, ThemedAurora, ThemedSpotlightCard } from "@/components/motion/MotionPrimitives";
import { motion } from "motion/react";
import { Loader2, BookOpen, CheckCircle2, TrendingUp, Play, Award, Clock, Flame, Sparkles, ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const Dashboard = () => {
    const { user, isLoaded } = useUser();
    const [enrolledCourses, setEnrolledCourses] = useState<CourseItem[]>([]);
    const [activity, setActivity] = useState<LearningActivityStats | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDashboardData = async () => {
            if (!user) return;
            setLoading(true);
            try {
                const [courses, stats] = await Promise.all([
                    getUserEnrollments(user.id),
                    getLearningActivity(),
                ]);
                setEnrolledCourses(courses);
                setActivity(stats);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };

        if (isLoaded) {
            fetchDashboardData();
        }
    }, [user, isLoaded]);

    const inProgressCourses = enrolledCourses.filter((c) => (c.progress || 0) < 100 && (c.progress || 0) > 0);
    const completedCourses = enrolledCourses.filter((c) => (c.progress || 0) === 100);
    const notStartedCourses = enrolledCourses.filter((c) => (c.progress || 0) === 0);
    const totalLessonsCompleted = enrolledCourses.reduce((sum, c) => sum + (c.completedCount || 0), 0);
    const totalLessons = enrolledCourses.reduce((sum, c) => sum + (c.totalLessons || 0), 0);

    const continueLearnCourse =
        inProgressCourses.length > 0
            ? [...inProgressCourses].sort((a, b) => (b.progress || 0) - (a.progress || 0))[0]
            : notStartedCourses.length > 0
                ? notStartedCourses[0]
                : enrolledCourses[0] || null;

    const maxDayCount = Math.max(1, ...(activity?.last7Days.map((d) => d.count) || [1]));

    return (
        <DashboardLayout>
            <div className="flex flex-col gap-7">
                {/* Apple-Style Asymmetric Bento Command Center */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                    {/* Hero Feature Stage (7 cols) */}
                    <div className="lg:col-span-7 relative overflow-hidden rounded-3xl border border-black/[0.07] dark:border-white/[0.1] bg-[#0B0D14] text-white min-h-[290px] p-7 md:p-9 flex flex-col justify-between shadow-[0_24px_60px_-24px_rgba(0,0,0,0.45)]">
                        {continueLearnCourse?.image ? (
                            <>
                                <Image
                                    src={continueLearnCourse.image}
                                    alt={continueLearnCourse.name}
                                    fill
                                    className="object-cover opacity-30 scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#050609] via-[#050609]/70 to-[#050609]/40" />
                            </>
                        ) : (
                            <div className="absolute inset-0 opacity-85">
                                <ThemedAurora />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#050609]/90 via-transparent to-[#050609]/30" />
                            </div>
                        )}

                        <div className="relative z-10 flex items-center justify-between gap-3">
                            <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-widest border border-white/15">
                                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                                Student Command Center
                            </span>
                            <span className="text-[11px] font-mono text-white/60">
                                {totalLessons > 0 ? `${Math.round((totalLessonsCompleted / totalLessons) * 100)}% overall` : "Ready"}
                            </span>
                        </div>

                        <div className="relative z-10 mt-8">
                            <BlurText
                                text={`Welcome back, ${user?.firstName || "Learner"}`}
                                delay={65}
                                animateBy="words"
                                direction="top"
                                trigger="load"
                                className="text-3xl md:text-4xl font-semibold tracking-[-0.03em] text-white mb-2"
                            />

                            {continueLearnCourse ? (
                                <div className="mt-5 p-4 rounded-2xl bg-white/[0.08] backdrop-blur-xl border border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                    <div className="min-w-0 flex-1">
                                        <p className="text-[10px] font-semibold uppercase tracking-widest text-blue-300 mb-0.5">
                                            {(continueLearnCourse.progress || 0) > 0 ? "Continue Learning" : "Up Next"}
                                        </p>
                                        <h3 className="font-semibold text-base text-white truncate">
                                            {continueLearnCourse.name}
                                        </h3>
                                        <div className="flex items-center gap-3 mt-2">
                                            <div className="flex-1 h-1.5 rounded-full bg-white/15 overflow-hidden max-w-[180px]">
                                                <motion.div
                                                    initial={{ width: 0 }}
                                                    animate={{ width: `${continueLearnCourse.progress || 0}%` }}
                                                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                                                    className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-500"
                                                />
                                            </div>
                                            <span className="text-[11px] font-medium text-white/75 flex items-center gap-1">
                                                <Clock className="h-3 w-3" />
                                                {continueLearnCourse.completedCount || 0}/{continueLearnCourse.totalLessons}
                                            </span>
                                        </div>
                                    </div>
                                    <Link href={`/course/${continueLearnCourse.id}`} className="flex-shrink-0">
                                        <GlareHover width="auto" height="auto" borderRadius="9999px" glareColor="#ffffff" glareOpacity={0.35} background="transparent" borderColor="transparent">
                                            <button className="bg-white text-gray-950 hover:bg-blue-50 px-5 py-2.5 rounded-full text-xs font-semibold transition-colors cursor-pointer inline-flex items-center gap-1.5">
                                                <Play className="h-3.5 w-3.5 fill-gray-950" />
                                                {(continueLearnCourse.progress || 0) > 0 ? "Resume" : "Start"}
                                            </button>
                                        </GlareHover>
                                    </Link>
                                </div>
                            ) : (
                                <div className="mt-5 flex flex-wrap gap-3">
                                    <Link href="/browse">
                                        <button className="bg-white text-gray-950 hover:bg-blue-50 px-5 py-2.5 rounded-full text-xs font-semibold transition-colors cursor-pointer inline-flex items-center gap-1.5">
                                            Explore 12 Tracks
                                            <ArrowRight className="h-3.5 w-3.5" />
                                        </button>
                                    </Link>
                                    <Link href="/admin/create-course">
                                        <button className="bg-white/10 hover:bg-white/20 text-white border border-white/20 px-5 py-2.5 rounded-full text-xs font-semibold transition-colors cursor-pointer inline-flex items-center gap-1.5">
                                            <Sparkles className="h-3.5 w-3.5" />
                                            Build with AI
                                        </button>
                                    </Link>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Right Bento Column: Streak + 2x2 Metrics (5 cols) */}
                    <div className="lg:col-span-5 flex flex-col gap-5">
                        {/* 7-Day Activity Bar Chart */}
                        <ThemedSpotlightCard
                            className="!p-5 !rounded-3xl flex-1 flex flex-col justify-between"
                            spotlightColor="rgba(249, 115, 22, 0.22)"
                        >
                            <div className="flex items-center justify-between mb-4">
                                <div className="flex items-center gap-2.5">
                                    <div className="h-9 w-9 rounded-xl bg-orange-500/10 text-orange-500 flex items-center justify-center">
                                        <Flame className="h-4 w-4" />
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Daily Streak</p>
                                        <p className="text-xl font-bold text-gray-950 dark:text-white leading-tight">
                                            <CountUp to={activity?.streak || 0} duration={0.8} /> {(activity?.streak || 0) === 1 ? "day" : "days"}
                                        </p>
                                    </div>
                                </div>
                                <span className="text-[10px] font-mono uppercase tracking-wider text-gray-400">
                                    Last 7 days
                                </span>
                            </div>

                            <div className="grid grid-cols-7 gap-2 items-end h-16">
                                {(activity?.last7Days || []).map((day, idx) => {
                                    const active = day.count > 0;
                                    const barH = active ? Math.max(28, Math.round((day.count / maxDayCount) * 100)) : 14;
                                    return (
                                        <div key={day.date} className="flex flex-col items-center gap-1.5 h-full justify-end">
                                            <motion.div
                                                initial={{ height: 0 }}
                                                animate={{ height: `${barH}%` }}
                                                transition={{ duration: 0.55, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
                                                className={`w-full rounded-lg ${
                                                    active
                                                        ? "bg-gradient-to-t from-blue-600 to-cyan-400 shadow-sm shadow-blue-500/25"
                                                        : "bg-black/[0.06] dark:bg-white/[0.07]"
                                                }`}
                                                title={`${day.date}: ${day.count} lesson(s) completed`}
                                            />
                                            <span className="text-[10px] font-medium text-gray-400">{day.label[0]}</span>
                                        </div>
                                    );
                                })}
                            </div>
                        </ThemedSpotlightCard>

                        {/* 2x2 Compact Metrics */}
                        <div className="grid grid-cols-2 gap-3.5">
                            {[
                                { label: "Enrolled", value: enrolledCourses.length, icon: BookOpen, color: "text-blue-600 dark:text-blue-400", bg: "bg-blue-500/10" },
                                { label: "In Progress", value: inProgressCourses.length, icon: TrendingUp, color: "text-amber-600 dark:text-amber-400", bg: "bg-amber-500/10" },
                                { label: "Completed", value: completedCourses.length, icon: CheckCircle2, color: "text-emerald-600 dark:text-emerald-400", bg: "bg-emerald-500/10" },
                                { label: "Lessons Done", value: totalLessonsCompleted, suffix: `/${totalLessons}`, icon: Award, color: "text-indigo-600 dark:text-indigo-400", bg: "bg-indigo-500/10" },
                            ].map((m) => (
                                <ThemedSpotlightCard
                                    key={m.label}
                                    className="!p-4 !rounded-2xl flex items-center gap-3"
                                    spotlightColor="rgba(59, 130, 246, 0.16)"
                                >
                                    <div className={`h-9 w-9 rounded-xl ${m.bg} ${m.color} flex items-center justify-center flex-shrink-0`}>
                                        <m.icon className="h-4 w-4" />
                                    </div>
                                    <div className="min-w-0">
                                        <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-400 truncate">{m.label}</p>
                                        <p className="text-lg font-bold text-gray-950 dark:text-white leading-tight">
                                            <CountUp to={m.value} duration={0.9} />
                                            {m.suffix && <span className="text-xs font-medium text-gray-400">{m.suffix}</span>}
                                        </p>
                                    </div>
                                </ThemedSpotlightCard>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Completed Courses Shelf */}
                {completedCourses.length > 0 && (
                    <MotionFadeUp>
                        <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-2">
                                <Award className="h-5 w-5 text-amber-500" />
                                <h3 className="text-lg font-semibold tracking-tight text-gray-950 dark:text-white">Completed &amp; Certified</h3>
                                <span className="text-[11px] font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 px-2 py-0.5 rounded-full">
                                    {completedCourses.length}
                                </span>
                            </div>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                            {completedCourses.map((course, idx) => (
                                <motion.div
                                    key={course.id}
                                    initial={{ opacity: 0, y: 16 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.4, delay: idx * 0.05 }}
                                >
                                    <CourseCard course={course} progress={course.progress} />
                                </motion.div>
                            ))}
                        </div>
                    </MotionFadeUp>
                )}

                {/* All Enrolled Courses Section */}
                <div>
                    <div className="flex items-center justify-between mb-5">
                        <div>
                            <h3 className="text-xl font-semibold text-gray-950 dark:text-white tracking-tight">Your Library</h3>
                            <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Active courses in your personal curriculum</p>
                        </div>
                        <Link href="/browse" className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center gap-1">
                            Browse Catalog <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                    </div>

                    {loading ? (
                        <div className="flex items-center justify-center h-64 bg-white/60 dark:bg-white/[0.02] rounded-3xl border border-black/[0.05] dark:border-white/[0.07]">
                            <Loader2 className="h-8 w-8 text-blue-600 animate-spin" />
                        </div>
                    ) : enrolledCourses.length === 0 ? (
                        <ThemedSpotlightCard className="!p-12 !rounded-3xl text-center">
                            <BookOpen className="h-10 w-10 text-gray-300 dark:text-gray-600 mx-auto mb-3" />
                            <p className="text-gray-900 dark:text-white font-semibold text-lg mb-1">Your library is empty</p>
                            <p className="text-gray-500 dark:text-gray-400 text-sm mb-6 max-w-sm mx-auto">
                                Enroll in one of our 12 starter World &amp; Programming Language tracks or generate a custom course with AI.
                            </p>
                            <Link href="/browse">
                                <button className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-2.5 rounded-full text-sm font-semibold transition-colors cursor-pointer">
                                    Explore Courses
                                </button>
                            </Link>
                        </ThemedSpotlightCard>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                            {enrolledCourses.map((course, idx) => (
                                <motion.div
                                    key={course.id}
                                    initial={{ opacity: 0, y: 18 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.1 }}
                                    transition={{ duration: 0.45, delay: Math.min(idx * 0.06, 0.35), ease: [0.22, 1, 0.36, 1] }}
                                >
                                    <CourseCard course={course} progress={course.progress} />
                                </motion.div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </DashboardLayout>
    );
};

export default Dashboard;
