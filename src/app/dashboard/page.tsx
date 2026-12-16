"use client";
import React, { useEffect, useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { useUser } from "@clerk/nextjs";
import { getUserEnrollments } from "@/lib/actions/courseActions";
import { CourseItem } from "@/lib/types";
import CourseCard from "@/components/course/CourseCard";
import CountUp from "@/components/CountUp";
import BlurText from "@/components/BlurText";
import { MotionFadeUp, ThemedAurora, ThemedSpotlightCard } from "@/components/motion/MotionPrimitives";
import { Loader2, BookOpen, CheckCircle2, TrendingUp, Play, Award, Clock, Flame } from "lucide-react";
import Link from "next/link";

const Dashboard = () => {
    const { user, isLoaded } = useUser();
    const [enrolledCourses, setEnrolledCourses] = useState<CourseItem[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDashboardData = async () => {
            if (!user) return;
            setLoading(true);
            try {
                const courses = await getUserEnrollments(user.id);
                setEnrolledCourses(courses);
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

    // Find the course with the highest non-100% progress for "Continue Learning"
    const continueLearnCourse = inProgressCourses.length > 0
        ? inProgressCourses.sort((a, b) => (b.progress || 0) - (a.progress || 0))[0]
        : notStartedCourses.length > 0
            ? notStartedCourses[0]
            : null;

    return (
        <DashboardLayout>
            <div className="flex flex-col gap-8">
                {/* Greeting banner */}
                <div className="relative overflow-hidden rounded-3xl border border-black/[0.06] dark:border-white/[0.08] bg-white/80 dark:bg-[#0B0D14] p-7 md:p-9 shadow-xs">
                    <div className="absolute inset-0 pointer-events-none opacity-60">
                        <ThemedAurora />
                    </div>
                    <div className="relative z-10">
                        <span className="bg-black/[0.06] dark:bg-white/[0.08] backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-widest inline-block mb-3 text-gray-700 dark:text-gray-200">
                            Student Portal
                        </span>
                        <BlurText
                            text={`Welcome back, ${user?.firstName || "Learner"}`}
                            delay={70}
                            animateBy="words"
                            direction="top"
                            trigger="load"
                            className="text-2xl md:text-4xl font-semibold tracking-[-0.03em] text-gray-950 dark:text-white mb-2"
                        />
                        <p className="text-gray-600 dark:text-gray-300 text-sm md:text-base max-w-xl">
                            Pick up where you left off, track your active tracks, and master new languages.
                        </p>
                    </div>
                </div>

                {/* Overview metrics */}
                <MotionFadeUp>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 md:gap-6">
                        <div className="bg-white dark:bg-gray-900 p-5 rounded-2xl shadow-xs border border-gray-100 dark:border-gray-800 flex items-center gap-3">
                            <div className="h-10 w-10 bg-blue-50 dark:bg-blue-950/70 text-blue-600 dark:text-blue-400 rounded-xl flex items-center justify-center flex-shrink-0">
                                <BookOpen className="h-5 w-5" />
                            </div>
                            <div>
                                <h3 className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">Enrolled</h3>
                                <p className="text-xl font-extrabold text-gray-900 dark:text-white">
                                    <CountUp to={enrolledCourses.length} duration={1} />
                                </p>
                            </div>
                        </div>

                        <div className="bg-white dark:bg-gray-900 p-5 rounded-2xl shadow-xs border border-gray-100 dark:border-gray-800 flex items-center gap-3">
                            <div className="h-10 w-10 bg-amber-50 dark:bg-amber-950/70 text-amber-600 dark:text-amber-400 rounded-xl flex items-center justify-center flex-shrink-0">
                                <TrendingUp className="h-5 w-5" />
                            </div>
                            <div>
                                <h3 className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">In Progress</h3>
                                <p className="text-xl font-extrabold text-gray-900 dark:text-white">
                                    <CountUp to={inProgressCourses.length} duration={1} />
                                </p>
                            </div>
                        </div>

                        <div className="bg-white dark:bg-gray-900 p-5 rounded-2xl shadow-xs border border-gray-100 dark:border-gray-800 flex items-center gap-3">
                            <div className="h-10 w-10 bg-green-50 dark:bg-green-950/70 text-green-600 dark:text-green-400 rounded-xl flex items-center justify-center flex-shrink-0">
                                <CheckCircle2 className="h-5 w-5" />
                            </div>
                            <div>
                                <h3 className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">Completed</h3>
                                <p className="text-xl font-extrabold text-gray-900 dark:text-white">
                                    <CountUp to={completedCourses.length} duration={1} />
                                </p>
                            </div>
                        </div>

                        <div className="bg-white dark:bg-gray-900 p-5 rounded-2xl shadow-xs border border-gray-100 dark:border-gray-800 flex items-center gap-3">
                            <div className="h-10 w-10 bg-purple-50 dark:bg-purple-950/70 text-purple-600 dark:text-purple-400 rounded-xl flex items-center justify-center flex-shrink-0">
                                <Flame className="h-5 w-5" />
                            </div>
                            <div>
                                <h3 className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">Lessons Done</h3>
                                <p className="text-xl font-extrabold text-gray-900 dark:text-white">
                                    <CountUp to={totalLessonsCompleted} duration={1.1} />
                                    <span className="text-sm font-bold text-gray-400">/{totalLessons}</span>
                                </p>
                            </div>
                        </div>
                    </div>
                </MotionFadeUp>

                {/* Continue Learning Card */}
                {continueLearnCourse && (
                    <MotionFadeUp delay={0.1}>
                        <ThemedSpotlightCard className="!p-5 md:!p-6 !rounded-2xl">
                            <div className="flex items-center gap-2 mb-4">
                                <Play className="h-5 w-5 text-blue-600 dark:text-blue-400 fill-blue-600 dark:fill-blue-400" />
                                <h3 className="font-bold text-gray-900 dark:text-white">Continue Learning</h3>
                            </div>
                            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/40 dark:to-indigo-950/40 rounded-xl border border-blue-100/60 dark:border-blue-900/40">
                                <div className="flex-1 min-w-0">
                                    <h4 className="font-bold text-gray-900 dark:text-white truncate">{continueLearnCourse.name}</h4>
                                    <div className="flex items-center gap-4 mt-1.5">
                                        <span className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1">
                                            <Clock className="h-3 w-3" />
                                            {continueLearnCourse.completedCount || 0} / {continueLearnCourse.totalLessons} lessons
                                        </span>
                                        <span className="text-xs font-bold text-blue-600 dark:text-blue-400">
                                            {continueLearnCourse.progress || 0}% complete
                                        </span>
                                    </div>
                                    <div className="w-full bg-gray-200 dark:bg-gray-800 h-1.5 rounded-full mt-2 max-w-xs">
                                        <div
                                            className="bg-blue-600 h-full rounded-full transition-all duration-500"
                                            style={{ width: `${continueLearnCourse.progress || 0}%` }}
                                        />
                                    </div>
                                </div>
                                <Link href={`/course/${continueLearnCourse.id}`}>
                                    <button className="bg-blue-600 text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-blue-500 transition-colors shadow-md shadow-blue-500/20 cursor-pointer flex items-center gap-2 flex-shrink-0">
                                        <Play className="h-4 w-4 fill-white" />
                                        {(continueLearnCourse.progress || 0) > 0 ? "Resume" : "Start"}
                                    </button>
                                </Link>
                            </div>
                        </ThemedSpotlightCard>
                    </MotionFadeUp>
                )}

                {/* Completed Courses with Certificates */}
                {completedCourses.length > 0 && (
                    <div>
                        <div className="flex items-center gap-2 mb-4">
                            <Award className="h-5 w-5 text-amber-500" />
                            <h3 className="font-bold text-gray-900 dark:text-white">Completed Courses</h3>
                            <span className="text-xs font-bold bg-green-50 dark:bg-green-950 text-green-600 dark:text-green-400 px-2 py-0.5 rounded-md">{completedCourses.length}</span>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                            {completedCourses.map((course) => (
                                <CourseCard key={course.id} course={course} progress={course.progress} />
                            ))}
                        </div>
                    </div>
                )}

                {/* All Enrolled Courses Section */}
                <div>
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h3 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">Your Enrolled Courses</h3>
                            <p className="text-sm text-gray-500 dark:text-gray-400">Courses currently in your curriculum</p>
                        </div>
                        <Link href="/browse" className="text-sm font-bold text-blue-600 dark:text-blue-400 hover:underline">
                            Browse More
                        </Link>
                    </div>

                    {loading ? (
                        <div className="flex items-center justify-center h-64 bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800">
                            <Loader2 className="h-10 w-10 text-blue-600 dark:text-blue-400 animate-spin" />
                        </div>
                    ) : enrolledCourses.length === 0 ? (
                        <div className="bg-white dark:bg-gray-900 p-12 rounded-2xl flex flex-col items-center justify-center border-2 border-dashed border-gray-200 dark:border-gray-800 text-center">
                            <BookOpen className="h-12 w-12 text-gray-300 dark:text-gray-600 mb-3" />
                            <p className="text-gray-700 dark:text-gray-300 font-bold text-lg mb-1">No enrolled courses yet</p>
                            <p className="text-gray-400 dark:text-gray-500 text-sm mb-6 max-w-sm">
                                Start learning today by enrolling in one of our expert-crafted World or Programming language courses.
                            </p>
                            <Link href="/browse">
                                <button className="bg-blue-600 text-white px-6 py-2.5 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-md shadow-blue-100 dark:shadow-none cursor-pointer">
                                    Explore Courses
                                </button>
                            </Link>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                            {enrolledCourses.map((course) => (
                                <CourseCard key={course.id} course={course} progress={course.progress} />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </DashboardLayout>
    );
};

export default Dashboard;
