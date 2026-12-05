"use client";

import React, { useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { GraduationCap, Sparkles, Save, Loader2, Video, CheckCircle2 } from "lucide-react";
import { generateCourseOutline } from "@/lib/aiService";
import { createCourse } from "@/lib/actions/courseActions";
import { createLesson } from "@/lib/actions/lessonActions";
import { GeneratedCourseOutline, GeneratedLesson } from "@/lib/types";
import { useUser } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { useToast } from "@/components/ui/Toast";

const CreateCourse = () => {
    const { user } = useUser();
    const router = useRouter();
    const toast = useToast();
    const [step, setStep] = useState(1);
    const [topic, setTopic] = useState("");
    const [loading, setLoading] = useState(false);
    const [courseData, setCourseData] = useState<GeneratedCourseOutline | null>(null);

    const handleGenerate = async () => {
        if (!topic) return;
        setLoading(true);
        try {
            const data = await generateCourseOutline(topic);
            setCourseData(data);
            setStep(2);
            toast.success("Curriculum and video lessons generated!");
        } catch {
            toast.error("Failed to generate course. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const handleSave = async () => {
        if (!user || !courseData) return;
        setLoading(true);
        try {
            const newCourse = await createCourse({
                name: courseData.name,
                description: courseData.description,
                category: courseData.category,
                level: courseData.level,
                createdBy: user.id,
                instructor: user.fullName || user.firstName || "Language Instructor",
                image: courseData.image,
            });

            // Save lessons with video URLs
            for (let i = 0; i < courseData.lessons.length; i++) {
                const lesson = courseData.lessons[i];
                await createLesson({
                    courseId: newCourse.id,
                    title: lesson.title,
                    description: lesson.description || "",
                    duration: lesson.duration || "15:00",
                    order: i + 1,
                    videoUrl: lesson.videoUrl,
                });
            }

            toast.success("Course published successfully!");
            router.push(`/course/${newCourse.id}`);
        } catch (error) {
            console.error(error);
            toast.error("Failed to save course.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <DashboardLayout>
            <div className="max-w-4xl mx-auto py-10">
                {/* Progress Bar */}
                <div className="flex items-center justify-center gap-4 mb-12">
                    {[1, 2, 3].map((i) => (
                        <React.Fragment key={i}>
                            <div className={`h-10 w-10 rounded-full flex items-center justify-center font-bold transition-colors ${
                                step >= i ? "bg-blue-600 text-white" : "bg-gray-200 dark:bg-gray-800 text-gray-500"
                            }`}>
                                {i}
                            </div>
                            {i < 3 && <div className={`h-1 w-20 rounded ${step > i ? "bg-blue-600" : "bg-gray-200 dark:bg-gray-800"}`} />}
                        </React.Fragment>
                    ))}
                </div>

                {step === 1 && (
                    <div className="bg-white dark:bg-gray-900 p-10 rounded-3xl shadow-xl dark:shadow-none border border-blue-50 dark:border-gray-800 text-center animate-fade-in">
                        <div className="h-16 w-16 bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400 rounded-2xl flex items-center justify-center mx-auto mb-6">
                            <Sparkles className="h-8 w-8" />
                        </div>
                        <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-4">What language do you want to teach?</h1>
                        <p className="text-gray-500 dark:text-gray-400 mb-8 text-lg">
                            Enter any country language (e.g. Spanish, Japanese, German, Italian, Korean) or coding language (e.g. Java, C++, Python, Rust).
                        </p>

                        <div className="flex flex-col gap-4">
                            <input
                                type="text"
                                placeholder="e.g. Conversational Italian A1, Advanced C++ Systems, Rust for Web"
                                className="w-full p-4 text-lg border-2 border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-2xl focus:border-blue-600 outline-none transition-all placeholder:text-gray-400 dark:placeholder:text-gray-500"
                                value={topic}
                                onChange={(e) => setTopic(e.target.value)}
                                onKeyDown={(e) => e.key === "Enter" && handleGenerate()}
                            />
                            <button
                                onClick={handleGenerate}
                                disabled={!topic || loading}
                                className="bg-blue-600 text-white py-4 rounded-2xl font-bold hover:bg-blue-700 transition-all flex items-center justify-center gap-3 shadow-lg shadow-blue-100 dark:shadow-none disabled:opacity-50 cursor-pointer"
                            >
                                {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Sparkles className="h-5 w-5" />}
                                Generate Language Curriculum with Videos
                            </button>
                        </div>
                    </div>
                )}

                {step === 2 && courseData && (
                    <div className="bg-white dark:bg-gray-900 p-8 rounded-3xl shadow-xl dark:shadow-none border border-gray-100 dark:border-gray-800 animate-fade-in">
                        {/* Course Banner Preview */}
                        {courseData.image && (
                            <div className="relative aspect-video max-h-56 w-full rounded-2xl overflow-hidden mb-8 border border-gray-100 dark:border-gray-800">
                                <Image
                                    src={courseData.image}
                                    alt={courseData.name}
                                    fill
                                    className="object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-6">
                                    <span className="bg-blue-600 text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-md">
                                        Cover Image Auto-Assigned
                                    </span>
                                </div>
                            </div>
                        )}

                        <div className="flex justify-between items-start mb-8 pb-6 border-b border-gray-100 dark:border-gray-800">
                            <div>
                                <span className="bg-blue-50 dark:bg-blue-950/70 text-blue-600 dark:text-blue-400 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-2 inline-block">
                                    {courseData.category} • {courseData.level}
                                </span>
                                <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white">{courseData.name}</h1>
                                <p className="text-gray-500 dark:text-gray-400 mt-2">{courseData.description}</p>
                            </div>
                            <button
                                onClick={() => setStep(1)}
                                className="text-blue-600 dark:text-blue-400 font-bold hover:underline cursor-pointer"
                            >
                                Change Topic
                            </button>
                        </div>

                        <div className="space-y-4 mb-8">
                            <div className="flex items-center justify-between">
                                <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                                    <GraduationCap className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                                    Course Syllabus & Video Lessons
                                </h2>
                                <span className="text-xs text-green-600 dark:text-green-400 font-semibold flex items-center gap-1">
                                    <CheckCircle2 className="h-4 w-4" />
                                    {courseData.lessons?.length || 0} Lessons with Attached Videos
                                </span>
                            </div>

                            {courseData.lessons.map((lesson: GeneratedLesson, index: number) => (
                                <div key={index} className="p-4 bg-gray-50 dark:bg-gray-800/60 rounded-2xl border border-gray-100 dark:border-gray-800 space-y-2">
                                    <div className="flex justify-between items-center bg-white dark:bg-gray-800 p-2.5 px-4 rounded-xl">
                                        <div className="flex items-center gap-2.5">
                                            <div className="h-6 w-6 rounded-full bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 text-xs font-bold flex items-center justify-center">
                                                {index + 1}
                                            </div>
                                            <h3 className="font-bold text-gray-900 dark:text-white text-sm">{lesson.title}</h3>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <span className="text-xs font-mono text-gray-400 dark:text-gray-500">{lesson.duration || "15:00"}</span>
                                        </div>
                                    </div>

                                    <p className="text-xs text-gray-500 dark:text-gray-400 pl-4 border-l-2 border-blue-200 dark:border-blue-800 leading-relaxed">
                                        {lesson.description}
                                    </p>

                                    {lesson.videoUrl && (
                                        <div className="flex items-center gap-2 pl-4 text-xs font-semibold text-blue-600 dark:text-blue-400">
                                            <Video className="h-3.5 w-3.5" />
                                            <span>Video Attached: Ready to Play</span>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>

                        <button
                            onClick={handleSave}
                            disabled={loading}
                            className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold hover:bg-blue-700 transition-all flex items-center justify-center gap-3 shadow-lg shadow-blue-100 dark:shadow-none cursor-pointer"
                        >
                            {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Save className="h-5 w-5" />}
                            Publish Course with Videos
                        </button>
                    </div>
                )}
            </div>
        </DashboardLayout>
    );
};

export default CreateCourse;
