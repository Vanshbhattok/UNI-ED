"use client";
import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Header from "@/components/layout/Header";
import { ChevronLeft, ChevronRight, CheckCircle2, Circle, List, Loader2, BookOpen, Sparkles, StickyNote, X } from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";
import { getCourseById } from "@/lib/actions/courseActions";
import { updateLessonProgress, getUserProgress } from "@/lib/actions/lessonActions";
import { CourseItem, LessonItem, UserProgressItem } from "@/lib/types";
import { useUser } from "@clerk/nextjs";
import AiTutor from "@/components/course/AiTutor";
import VideoPlayer from "@/components/course/VideoPlayer";
import LessonPractice from "@/components/course/LessonPractice";
import LessonNotes from "@/components/course/LessonNotes";
import CertificateModal from "@/components/course/CertificateModal";
import { useToast } from "@/components/ui/Toast";

const LessonPage = () => {
    const { id, lessonId } = useParams();
    const { user, isLoaded } = useUser();
    const router = useRouter();
    const toast = useToast();

    const [course, setCourse] = useState<CourseItem | null>(null);
    const [lesson, setLesson] = useState<LessonItem | null>(null);
    const [progress, setProgress] = useState<UserProgressItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [completing, setCompleting] = useState(false);
    const [activeTab, setActiveTab] = useState<"overview" | "practice" | "notes">("overview");
    const [showCertificate, setShowCertificate] = useState(false);
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const courseId = Number(id);
    const currentLessonId = Number(lessonId);

    useEffect(() => {
        if (!isLoaded) return;
        const refreshData = async () => {
            try {
                const courseData = await getCourseById(courseId);
                if (courseData) {
                    setCourse(courseData);
                    const current = courseData.lessons?.find((l: LessonItem) => l.id === currentLessonId);
                    setLesson(current || courseData.lessons?.[0] || null);
                }

                if (user) {
                    const userProg = await getUserProgress(user.id, courseId);
                    setProgress(userProg);
                }
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        refreshData();
    }, [courseId, currentLessonId, user, isLoaded]);

    if (loading) return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
            <Loader2 className="h-10 w-10 text-blue-600 animate-spin" />
        </div>
    );

    if (!course || !lesson) return (
        <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center">
            <p className="text-gray-500 mb-4">Lesson not found.</p>
            <Link href={`/course/${courseId}`} className="text-blue-600 font-bold hover:underline">
                Return to Course
            </Link>
        </div>
    );

    const completedLessonIds = new Set(progress.filter(p => p.completed).map(p => p.lessonId));
    const isCurrentCompleted = completedLessonIds.has(lesson.id);

    const lessons = course.lessons || [];
    const currentIndex = lessons.findIndex((l: LessonItem) => l.id === lesson.id);
    const prevLesson = lessons[currentIndex - 1];
    const nextLesson = lessons[currentIndex + 1];

    const handleToggleComplete = async () => {
        if (!user) return;
        setCompleting(true);
        try {
            const newStatus = !isCurrentCompleted;
            await updateLessonProgress(user.id, lesson.id, newStatus);
            
            // Optimistic update
            setProgress(prev => {
                const existing = prev.find(p => p.lessonId === lesson.id);
                if (existing) {
                    return prev.map(p => p.lessonId === lesson.id ? { ...p, completed: newStatus } : p);
                }
                return [...prev, { lessonId: lesson.id, completed: newStatus }];
            });

            if (newStatus) {
                toast.success("Lesson marked as completed! 🎉");
                
                const allComplete = lessons.every((l: LessonItem) => 
                    l.id === lesson.id ? true : completedLessonIds.has(l.id)
                );

                if (allComplete) {
                    setShowCertificate(true);
                } else if (nextLesson) {
                    router.push(`/course/${course.id}/lesson/${nextLesson.id}`);
                }
            } else {
                toast.info("Lesson marked as incomplete.");
            }
        } catch (error) {
            console.error("Failed to update progress:", error);
            toast.error("Failed to update lesson progress.");
        } finally {
            setCompleting(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#F5F6FA] dark:bg-[#040508] text-gray-900 dark:text-gray-100 transition-colors">
            <div className="px-3 pt-3 md:px-5 md:pt-3.5">
                <Header />
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-4 h-[calc(100vh-84px)] overflow-hidden mt-2">
                {/* Mobile syllabus toggle button */}
                <button
                    onClick={() => setSidebarOpen(!sidebarOpen)}
                    className="lg:hidden fixed bottom-6 left-6 z-50 h-12 w-12 bg-blue-600 text-white rounded-full shadow-lg shadow-blue-200 dark:shadow-none flex items-center justify-center cursor-pointer hover:bg-blue-700 transition-colors"
                    aria-label="Toggle syllabus"
                >
                    {sidebarOpen ? <X className="h-5 w-5" /> : <List className="h-5 w-5" />}
                </button>

                {/* Mobile syllabus overlay */}
                {sidebarOpen && (
                    <div
                        className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm lg:hidden"
                        onClick={() => setSidebarOpen(false)}
                    />
                )}

                {/* Lesson Navigation Sidebar */}
                <div className={`
                    lg:col-span-1 border-r border-black/[0.06] dark:border-white/[0.08] bg-white/80 dark:bg-[#0B0D14]/85 backdrop-blur-2xl overflow-y-auto flex-col
                    fixed inset-y-0 left-0 z-50 w-80 transform transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0 lg:w-auto lg:flex
                    ${sidebarOpen ? "translate-x-0 flex" : "-translate-x-full hidden lg:flex"}
                `}>
                    <div className="p-5 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <List className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                            <h2 className="font-bold text-gray-900 dark:text-white tracking-tight text-sm">Course Syllabus</h2>
                        </div>
                        <Link href={`/course/${course.id}`} className="text-xs text-blue-600 dark:text-blue-400 font-semibold hover:underline flex items-center gap-1">
                            <BookOpen className="h-3.5 w-3.5" />
                            Course Info
                        </Link>
                    </div>

                    <div className="flex flex-col divide-y divide-gray-50 dark:divide-gray-800/60">
                        {lessons.map((l: LessonItem, index: number) => {
                            const isCompleted = completedLessonIds.has(l.id);
                            const isActive = l.id === lesson.id;

                            return (
                                <Link
                                    key={l.id}
                                    href={`/course/${course.id}/lesson/${l.id}`}
                                    onClick={() => setSidebarOpen(false)}
                                    className={`p-4 flex items-center gap-3 hover:bg-gray-50 dark:hover:bg-gray-800/60 transition-colors ${
                                        isActive ? "bg-blue-50/70 dark:bg-blue-950/60 border-r-4 border-r-blue-600 dark:border-r-blue-400" : ""
                                    }`}
                                >
                                    <div className="flex-shrink-0">
                                        {isCompleted ? (
                                            <CheckCircle2 className="h-5 w-5 text-green-600 dark:text-green-400" />
                                        ) : (
                                            <Circle className={`h-5 w-5 ${isActive ? "text-blue-600 dark:text-blue-400" : "text-gray-300 dark:text-gray-600"}`} />
                                        )}
                                    </div>
                                    <div className="flex flex-col gap-0.5 min-w-0">
                                        <span className={`text-xs font-semibold truncate ${
                                            isActive ? "text-blue-700 dark:text-blue-300 font-bold" : "text-gray-800 dark:text-gray-300"
                                        }`}>
                                            {index + 1}. {l.title}
                                        </span>
                                        <span className="text-[10px] text-gray-400 dark:text-gray-500 font-mono">{l.duration || "15:00"}</span>
                                    </div>
                                </Link>
                            );
                        })}
                    </div>
                </div>

                {/* Lesson Content Area */}
                <div className="col-span-1 lg:col-span-3 h-full overflow-y-auto flex flex-col">
                    <div className="p-4 md:p-8 flex flex-col gap-6 max-w-7xl mx-auto w-full">
                        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                            <div className="xl:col-span-2 flex flex-col gap-6">
                                {/* Real Video Player */}
                                <VideoPlayer videoUrl={lesson.videoUrl} title={lesson.title} />

                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 py-4 border-b border-gray-100 dark:border-gray-800">
                                    <div>
                                        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{lesson.title}</h1>
                                        <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">
                                            Course: <span className="text-blue-600 dark:text-blue-400 font-semibold">{course.name}</span>
                                        </p>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <button
                                            onClick={handleToggleComplete}
                                            disabled={completing}
                                            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all shadow-xs cursor-pointer ${
                                                isCurrentCompleted
                                                    ? "bg-green-50 dark:bg-green-950/70 text-green-700 dark:text-green-300 border border-green-200 dark:border-green-800 hover:bg-green-100"
                                                    : "bg-blue-600 text-white hover:bg-blue-700"
                                            }`}
                                        >
                                            {completing ? (
                                                <Loader2 className="h-4 w-4 animate-spin" />
                                            ) : (
                                                <CheckCircle2 className="h-4 w-4" />
                                            )}
                                            {isCurrentCompleted ? "Completed ✓" : "Mark as Completed"}
                                        </button>
                                    </div>
                                </div>

                                {/* Segmented Glass Tab Switcher */}
                                <div className="flex items-center gap-1 p-1.5 bg-black/[0.04] dark:bg-white/[0.04] border border-black/[0.06] dark:border-white/[0.08] rounded-full w-fit max-w-full overflow-x-auto">
                                    {[
                                        { id: "overview" as const, label: "Overview", icon: BookOpen },
                                        { id: "practice" as const, label: "Practice & Quiz", icon: Sparkles },
                                        { id: "notes" as const, label: "My Notes", icon: StickyNote },
                                    ].map((tab) => {
                                        const active = activeTab === tab.id;
                                        const Icon = tab.icon;
                                        return (
                                            <button
                                                key={tab.id}
                                                onClick={() => setActiveTab(tab.id)}
                                                className={`relative flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                                                    active ? "text-gray-950 dark:text-white" : "text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                                                }`}
                                            >
                                                {active && (
                                                    <motion.div
                                                        layoutId="lesson-tab-pill"
                                                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                                                        className="absolute inset-0 rounded-full bg-white dark:bg-white/[0.12] shadow-xs"
                                                    />
                                                )}
                                                <Icon className="relative z-10 h-3.5 w-3.5 text-blue-500" />
                                                <span className="relative z-10">{tab.label}</span>
                                            </button>
                                        );
                                    })}
                                </div>

                                <motion.div
                                    key={activeTab}
                                    initial={{ opacity: 0, y: 8 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                                >
                                    {activeTab === "overview" ? (
                                        <div className="bg-white/90 dark:bg-[#0D1017] p-6 rounded-2xl border border-black/[0.06] dark:border-white/[0.08] shadow-xs space-y-3">
                                            <h3 className="text-gray-950 dark:text-white font-semibold text-lg">About this lesson</h3>
                                            <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed whitespace-pre-line">
                                                {lesson.description || "No description provided for this lesson."}
                                            </p>
                                        </div>
                                    ) : activeTab === "practice" ? (
                                        <LessonPractice
                                            courseName={course.name}
                                            courseCategory={course.category}
                                            lessonTitle={lesson.title}
                                            lessonDescription={lesson.description || ""}
                                        />
                                    ) : (
                                        <LessonNotes lessonId={lesson.id} lessonTitle={lesson.title} />
                                    )}
                                </motion.div>
                            </div>

                            <div className="xl:col-span-1">
                                <AiTutor lessonTitle={lesson.title} lessonDescription={lesson.description || ""} />
                            </div>
                        </div>

                        {/* Navigation Buttons */}
                        <div className="flex items-center justify-between pt-8 border-t border-gray-100 dark:border-gray-800">
                            <button
                                onClick={() => prevLesson && router.push(`/course/${course.id}/lesson/${prevLesson.id}`)}
                                disabled={!prevLesson}
                                className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold border transition-all text-sm ${
                                    !prevLesson
                                        ? "opacity-30 cursor-not-allowed bg-gray-100 dark:bg-gray-800 text-gray-400"
                                        : "bg-white dark:bg-gray-900 hover:border-blue-200 dark:hover:border-gray-700 text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer shadow-xs border-gray-200 dark:border-gray-800"
                                }`}
                            >
                                <ChevronLeft className="h-4 w-4" />
                                Previous Lesson
                            </button>
                            <button
                                onClick={() => {
                                    if (nextLesson) {
                                        router.push(`/course/${course.id}/lesson/${nextLesson.id}`);
                                    } else {
                                        router.push(`/course/${course.id}`);
                                    }
                                }}
                                className="flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all text-sm bg-blue-600 text-white hover:bg-blue-700 shadow-md shadow-blue-100 dark:shadow-none cursor-pointer"
                            >
                                {nextLesson ? (
                                    <>
                                        Next Lesson
                                        <ChevronRight className="h-4 w-4" />
                                    </>
                                ) : (
                                    "Back to Course Overview"
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <CertificateModal
                isOpen={showCertificate}
                onClose={() => setShowCertificate(false)}
                studentName={user?.fullName || user?.firstName || "Student"}
                courseName={course.name}
                category={course.category}
                instructor="UniED Learning Academy"
            />
        </div>
    );
};

export default LessonPage;
