"use client";
import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { BookOpen, Clock, Play, User, CheckCircle, ArrowRight, Loader2, Award } from "lucide-react";
import Link from "next/link";
import { getCourseById, enrollInCourse, isUserEnrolled } from "@/lib/actions/courseActions";
import { getUserProgress } from "@/lib/actions/lessonActions";
import { CourseItem, LessonItem, UserProgressItem } from "@/lib/types";
import { useUser } from "@clerk/nextjs";
import { useToast } from "@/components/ui/Toast";
import CertificateModal from "@/components/course/CertificateModal";
import GlareHover from "@/components/GlareHover";
import { TracingBeam } from "@/components/ui/tracing-beam";
import { ThemedSpotlightCard } from "@/components/motion/MotionPrimitives";

const CourseDetail = () => {
    const { id } = useParams();
    const { user, isLoaded } = useUser();
    const router = useRouter();
    const toast = useToast();
    const [course, setCourse] = useState<CourseItem | null>(null);
    const [loading, setLoading] = useState(true);
    const [enrolling, setEnrolling] = useState(false);
    const [isEnrolled, setIsEnrolled] = useState(false);
    const [progress, setProgress] = useState<UserProgressItem[]>([]);
    const [showCertificate, setShowCertificate] = useState(false);

    useEffect(() => {
        const fetchCourseData = async () => {
            setLoading(true);
            try {
                const courseId = Number(id);
                const data = await getCourseById(courseId);
                setCourse(data ?? null);

                if (user) {
                    const enrolled = await isUserEnrolled(user.id, courseId);
                    setIsEnrolled(enrolled);
                    if (enrolled) {
                        const userProg = await getUserProgress(user.id, courseId);
                        setProgress(userProg);
                    }
                }
            } catch (error) {
                console.error("Error fetching course detail:", error);
            } finally {
                setLoading(false);
            }
        };

        if (isLoaded) {
            fetchCourseData();
        }
    }, [id, user, isLoaded]);

    const handleEnroll = async () => {
        if (!user) {
            router.push("/sign-in");
            return;
        }
        setEnrolling(true);
        try {
            await enrollInCourse(user.id, Number(id));
            setIsEnrolled(true);
            toast.success(`Successfully enrolled in ${course?.name || "the course"}!`);
        } catch (error) {
            console.error(error);
            toast.error("Failed to enroll in course. Please try again.");
        } finally {
            setEnrolling(false);
        }
    };

    if (loading) return (
        <DashboardLayout>
            <div className="flex items-center justify-center min-h-[60vh]">
                <Loader2 className="h-10 w-10 text-blue-600 animate-spin" />
            </div>
        </DashboardLayout>
    );

    if (!course) return (
        <DashboardLayout>
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
                <p className="text-gray-500 text-lg mb-4">Course not found.</p>
                <Link href="/browse" className="text-blue-600 font-semibold hover:underline">
                    Back to Course Catalog
                </Link>
            </div>
        </DashboardLayout>
    );

    const completedLessonIds = new Set(progress.filter(p => p.completed).map(p => p.lessonId));
    const completedCount = completedLessonIds.size;
    const totalLessons = course.lessons?.length || 0;
    const progressPercent = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;

    // Find first unfinished lesson or first lesson
    const nextLesson = course.lessons?.find((l: LessonItem) => !completedLessonIds.has(l.id)) || course.lessons?.[0];

    return (
        <DashboardLayout>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column: Details & Lessons */}
                <div className="lg:col-span-2 flex flex-col gap-8">
                    <ThemedSpotlightCard className="!p-8 !rounded-3xl" spotlightColor="rgba(59, 130, 246, 0.22)">
                        <div className="flex items-center gap-2 mb-4">
                            <span className="bg-blue-500/10 text-blue-600 dark:text-blue-400 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                                {course.category}
                            </span>
                            <span className="bg-black/[0.05] dark:bg-white/[0.08] text-gray-700 dark:text-gray-300 px-3 py-1 rounded-full text-xs font-semibold">
                                {course.level}
                            </span>
                        </div>
                        <h1 className="text-3xl md:text-4xl font-semibold text-gray-950 dark:text-white mb-4 tracking-[-0.03em]">
                            {course.name}
                        </h1>
                        <p className="text-gray-600 dark:text-gray-300 text-base md:text-lg leading-relaxed mb-6">
                            {course.description}
                        </p>
                        <div className="flex flex-wrap gap-6 items-center pt-6 border-t border-black/[0.06] dark:border-white/[0.08]">
                            <div className="flex items-center gap-2">
                                <User className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                    Tutor: <span className="text-gray-950 dark:text-white font-semibold">{course.instructor || "UniED Learning Academy"}</span>
                                </span>
                            </div>
                            <div className="flex items-center gap-2">
                                <BookOpen className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
                                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{totalLessons} Lessons</span>
                            </div>
                        </div>

                        {/* Progress Bar when Enrolled */}
                        {isEnrolled && totalLessons > 0 && (
                            <div className="mt-6 pt-6 border-t border-black/[0.06] dark:border-white/[0.08]">
                                <div className="flex justify-between items-center text-sm font-semibold mb-2">
                                    <span className="text-gray-700 dark:text-gray-300">Your Progress</span>
                                    <span className="text-blue-600 dark:text-blue-400">{progressPercent}% Completed</span>
                                </div>
                                <div className="w-full bg-gray-100 dark:bg-white/[0.08] h-2 rounded-full overflow-hidden">
                                    <div
                                        className="bg-blue-600 h-full rounded-full transition-all duration-500"
                                        style={{ width: `${progressPercent}%` }}
                                    />
                                </div>
                            </div>
                        )}
                    </ThemedSpotlightCard>

                    <div>
                        <h2 className="text-2xl font-semibold tracking-tight text-gray-950 dark:text-white mb-6">Curriculum &amp; Lessons</h2>
                        <TracingBeam className="max-w-none pl-0 sm:pl-6">
                        <div className="flex flex-col gap-3">
                            {course.lessons?.map((lesson: LessonItem, index: number) => {
                                const isLessonCompleted = completedLessonIds.has(lesson.id);

                                return (
                                    <Link
                                        key={lesson.id}
                                        href={isEnrolled ? `/course/${course.id}/lesson/${lesson.id}` : "#"}
                                        className={`bg-white dark:bg-gray-900 p-5 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center justify-between transition-all group ${
                                            isEnrolled
                                                ? "hover:border-blue-200 dark:hover:border-blue-800 hover:shadow-xs cursor-pointer"
                                                : "opacity-75 cursor-not-allowed"
                                        }`}
                                    >
                                        <div className="flex items-center gap-4">
                                            <div className={`h-10 w-10 rounded-full flex items-center justify-center font-bold text-sm transition-colors ${
                                                isLessonCompleted
                                                    ? "bg-green-100 dark:bg-green-950/70 text-green-700 dark:text-green-400 border border-green-200 dark:border-green-800"
                                                    : "bg-gray-50 dark:bg-gray-800 text-gray-500 dark:text-gray-400 group-hover:bg-blue-50 dark:group-hover:bg-blue-950 group-hover:text-blue-600"
                                            }`}>
                                                {isLessonCompleted ? <CheckCircle className="h-5 w-5" /> : index + 1}
                                            </div>
                                            <div>
                                                <h3 className="font-bold text-gray-900 dark:text-gray-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                                    {lesson.title}
                                                </h3>
                                                <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400 mt-1">
                                                    <Clock className="h-3 w-3" />
                                                    <span>{lesson.duration || "15:00"}</span>
                                                    {isLessonCompleted && (
                                                        <span className="text-green-600 dark:text-green-400 font-semibold">• Completed</span>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                        {isEnrolled && (
                                            <div className="h-8 w-8 bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                                <Play className="h-4 w-4 fill-blue-600 dark:fill-blue-400" />
                                            </div>
                                        )}
                                    </Link>
                                );
                            })}
                        </div>
                        </TracingBeam>
                    </div>
                </div>

                {/* Right Column: Enrollment Card */}
                <div className="lg:col-span-1">
                    <ThemedSpotlightCard className="!p-6 !rounded-3xl sticky top-24" spotlightColor="rgba(59, 130, 246, 0.22)">
                        <div className="flex items-center justify-between mb-8">
                            <span className="text-3xl font-extrabold text-gray-900 dark:text-white">
                                {course.price === 0 ? "Free" : `$${course.price}`}
                            </span>
                            {course.price === 0 && (
                                <span className="text-green-600 dark:text-green-400 font-bold text-sm bg-green-50 dark:bg-green-950/60 px-2.5 py-1 rounded-md">
                                    Free Access
                                </span>
                            )}
                        </div>

                        {isEnrolled ? (
                            <>
                                {nextLesson ? (
                                    <Link href={`/course/${course.id}/lesson/${nextLesson.id}`}>
                                        <GlareHover width="100%" height="auto" borderRadius="0.75rem" glareColor="#ffffff" glareOpacity={0.3} background="transparent" borderColor="transparent" className="mb-3">
                                            <button className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-500 transition-colors shadow-md shadow-blue-500/20 flex items-center justify-center gap-2 group cursor-pointer">
                                                {progressPercent === 100 ? "Review Course" : "Continue Learning"}
                                                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                                            </button>
                                        </GlareHover>
                                    </Link>
                                ) : null}

                                {progressPercent === 100 && (
                                    <button
                                        onClick={() => setShowCertificate(true)}
                                        className="w-full bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-600 hover:to-yellow-600 text-white py-3.5 rounded-xl font-bold transition-all shadow-md shadow-amber-200 dark:shadow-none mb-4 flex items-center justify-center gap-2 cursor-pointer"
                                    >
                                        <Award className="h-5 w-5" />
                                        View Verified Certificate
                                    </button>
                                )}
                            </>
                        ) : (
                            <GlareHover width="100%" height="auto" borderRadius="0.75rem" glareColor="#ffffff" glareOpacity={0.3} background="transparent" borderColor="transparent" className="mb-4">
                                <button
                                    onClick={handleEnroll}
                                    disabled={enrolling}
                                    className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-500 transition-colors shadow-md shadow-blue-500/20 flex items-center justify-center gap-2 group cursor-pointer disabled:opacity-50"
                                >
                                    {enrolling ? <Loader2 className="h-5 w-5 animate-spin" /> : "Enroll Now"}
                                    <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                                </button>
                            </GlareHover>
                        )}

                        <p className="text-center text-xs text-gray-400 dark:text-gray-500">Full lifetime access. Learn at your own pace.</p>

                        <div className="mt-8 space-y-4">
                            <h4 className="font-bold text-gray-900 dark:text-white text-sm">Course Includes:</h4>
                            {[
                                "Native tutor video lectures",
                                "AI Polyglot 24/7 tutor companion",
                                "Pronunciation & grammar feedback",
                                "Self-paced progress tracking",
                            ].map((item) => (
                                <div key={item} className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400">
                                    <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                                    <span>{item}</span>
                                </div>
                            ))}
                        </div>
                    </ThemedSpotlightCard>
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
        </DashboardLayout>
    );
};

export default CourseDetail;
