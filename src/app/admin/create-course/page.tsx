"use client";

import React, { useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { GraduationCap, Sparkles, Save, Loader2, Video, CheckCircle2, Wand2 } from "lucide-react";
import { generateCourseOutline } from "@/lib/aiService";
import { createCourse } from "@/lib/actions/courseActions";
import { createLesson } from "@/lib/actions/lessonActions";
import { GeneratedCourseOutline, GeneratedLesson } from "@/lib/types";
import { useUser } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { motion } from "motion/react";
import { useToast } from "@/components/ui/Toast";
import BlurText from "@/components/BlurText";
import ShinyText from "@/components/ShinyText";
import GlareHover from "@/components/GlareHover";
import { MotionFadeUp, ThemedAurora, ThemedSpotlightCard } from "@/components/motion/MotionPrimitives";

const SUGGESTED_TOPICS = [
    "DevOps & Kubernetes",
    "Conversational Italian A1",
    "Rust Systems Programming",
    "Korean Hangul & Travel",
    "TypeScript Design Patterns",
];

const CreateCourse = () => {
    const { user } = useUser();
    const router = useRouter();
    const toast = useToast();
    const [step, setStep] = useState(1);
    const [topic, setTopic] = useState("");
    const [loading, setLoading] = useState(false);
    const [courseData, setCourseData] = useState<GeneratedCourseOutline | null>(null);

    const handleGenerate = async () => {
        if (!topic.trim()) return;
        setLoading(true);
        try {
            const data = await generateCourseOutline(topic);
            setCourseData(data);
            setStep(2);
            toast.success("Curriculum and verified video lessons generated!");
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
                instructor: "UniED Learning Academy",
                image: courseData.image,
            });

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

            toast.success("Course published to your personal studio!");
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
            <div className="max-w-4xl mx-auto py-6">
                {/* Stepper */}
                <div className="flex items-center justify-center gap-3 mb-10">
                    {[
                        { num: 1, label: "Topic" },
                        { num: 2, label: "Review & Videos" },
                        { num: 3, label: "Publish" },
                    ].map((s, idx) => (
                        <React.Fragment key={s.num}>
                            <div className="flex items-center gap-2">
                                <div
                                    className={`h-8 w-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                                        step >= s.num
                                            ? "bg-blue-600 text-white shadow-sm shadow-blue-500/30"
                                            : "bg-gray-200 dark:bg-white/[0.08] text-gray-500 dark:text-gray-400"
                                    }`}
                                >
                                    {s.num}
                                </div>
                                <span
                                    className={`text-xs font-semibold hidden sm:inline ${
                                        step >= s.num ? "text-gray-900 dark:text-white" : "text-gray-400 dark:text-gray-500"
                                    }`}
                                >
                                    {s.label}
                                </span>
                            </div>
                            {idx < 2 && (
                                <div className={`h-px w-12 sm:w-20 transition-colors ${step > s.num ? "bg-blue-600" : "bg-gray-200 dark:bg-white/[0.1]"}`} />
                            )}
                        </React.Fragment>
                    ))}
                </div>

                {step === 1 && (
                    <MotionFadeUp>
                        <ThemedSpotlightCard
                            className="relative overflow-hidden !p-8 md:!p-12 !rounded-3xl text-center"
                            spotlightColor="rgba(37, 99, 235, 0.28)"
                        >
                            <div className="absolute inset-0 pointer-events-none opacity-45">
                                <ThemedAurora />
                            </div>
                            <div className="relative z-10">
                                <div className="inline-flex items-center gap-2 bg-white/80 dark:bg-white/[0.06] backdrop-blur-md px-3.5 py-1.5 rounded-full border border-black/[0.06] dark:border-white/[0.1] mb-6">
                                    <Wand2 className="h-3.5 w-3.5 text-blue-500" />
                                    <ShinyText
                                        text="Gemini 2.5 Flash · Real-Time YouTube Verification"
                                        speed={3}
                                        color="#6b7280"
                                        shineColor="#3b82f6"
                                        className="text-xs font-semibold"
                                    />
                                </div>

                                <BlurText
                                    text="What do you want to master?"
                                    delay={60}
                                    animateBy="words"
                                    direction="top"
                                    trigger="load"
                                    className="text-3xl md:text-4xl font-semibold tracking-[-0.03em] text-gray-950 dark:text-white justify-center mb-3"
                                />
                                <p className="text-gray-600 dark:text-gray-400 mb-8 text-sm md:text-base max-w-xl mx-auto">
                                    Enter any world language, programming language, or engineering topic. UniEd builds a complete syllabus with verified videos and saves it privately to your account.
                                </p>

                                <div className="flex flex-col gap-4 max-w-2xl mx-auto">
                                    <input
                                        type="text"
                                        placeholder="e.g. DevOps CI/CD, Conversational Italian A1, Rust Systems..."
                                        className="w-full p-4 text-base border border-black/[0.08] dark:border-white/[0.12] bg-white/90 dark:bg-[#0B0D14]/90 backdrop-blur-xl text-gray-900 dark:text-white rounded-2xl focus:border-blue-500 outline-none transition-colors placeholder:text-gray-400 dark:placeholder:text-gray-500 shadow-xs"
                                        value={topic}
                                        onChange={(e) => setTopic(e.target.value)}
                                        onKeyDown={(e) => e.key === "Enter" && handleGenerate()}
                                    />

                                    <div className="flex flex-wrap gap-2 justify-center py-1">
                                        {SUGGESTED_TOPICS.map((item) => (
                                            <button
                                                key={item}
                                                type="button"
                                                onClick={() => setTopic(item)}
                                                className="text-xs font-medium px-3 py-1.5 rounded-full bg-gray-100/90 dark:bg-white/[0.06] text-gray-600 dark:text-gray-300 hover:bg-blue-500/10 hover:text-blue-600 dark:hover:text-blue-400 border border-black/[0.05] dark:border-white/[0.08] transition-colors cursor-pointer"
                                            >
                                                {item}
                                            </button>
                                        ))}
                                    </div>

                                    <GlareHover
                                        width="100%"
                                        height="auto"
                                        borderRadius="1rem"
                                        glareColor="#ffffff"
                                        glareOpacity={0.3}
                                        background="transparent"
                                        borderColor="transparent"
                                    >
                                        <button
                                            onClick={handleGenerate}
                                            disabled={!topic.trim() || loading}
                                            className="w-full bg-blue-600 text-white py-4 rounded-2xl font-semibold text-sm hover:bg-blue-500 transition-colors flex items-center justify-center gap-2.5 shadow-lg shadow-blue-500/20 disabled:opacity-50 cursor-pointer"
                                        >
                                            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
                                            {loading ? "Synthesizing Curriculum & Verifying Videos..." : "Generate Course with AI"}
                                        </button>
                                    </GlareHover>
                                </div>
                            </div>
                        </ThemedSpotlightCard>
                    </MotionFadeUp>
                )}

                {step === 2 && courseData && (
                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <ThemedSpotlightCard className="!p-6 md:!p-8 !rounded-3xl" spotlightColor="rgba(37, 99, 235, 0.2)">
                            {courseData.image && (
                                <div className="relative aspect-video max-h-60 w-full rounded-2xl overflow-hidden mb-8 border border-black/[0.06] dark:border-white/[0.08]">
                                    <Image
                                        src={courseData.image}
                                        alt={courseData.name}
                                        fill
                                        className="object-cover"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-6">
                                        <span className="bg-white/15 backdrop-blur-md text-white border border-white/20 text-[11px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full">
                                            Real-Time Topic Banner
                                        </span>
                                    </div>
                                </div>
                            )}

                            <div className="flex flex-col sm:flex-row justify-between items-start gap-4 mb-8 pb-6 border-b border-black/[0.06] dark:border-white/[0.08]">
                                <div>
                                    <span className="bg-blue-500/10 text-blue-600 dark:text-blue-400 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider mb-2.5 inline-block">
                                        {courseData.category} · {courseData.level}
                                    </span>
                                    <h1 className="text-2xl md:text-3xl font-semibold tracking-tight text-gray-950 dark:text-white">
                                        {courseData.name}
                                    </h1>
                                    <p className="text-gray-600 dark:text-gray-400 mt-2 text-sm leading-relaxed">
                                        {courseData.description}
                                    </p>
                                </div>
                                <button
                                    onClick={() => setStep(1)}
                                    className="text-xs font-semibold px-3.5 py-2 rounded-full border border-black/[0.08] dark:border-white/[0.1] text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-white/[0.06] transition-colors cursor-pointer flex-shrink-0"
                                >
                                    Change Topic
                                </button>
                            </div>

                            <div className="space-y-3 mb-8">
                                <div className="flex items-center justify-between mb-2">
                                    <h2 className="text-base font-semibold text-gray-950 dark:text-white flex items-center gap-2">
                                        <GraduationCap className="h-5 w-5 text-blue-500" />
                                        Syllabus &amp; Verified Video Lessons
                                    </h2>
                                    <span className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1.5">
                                        <CheckCircle2 className="h-4 w-4" />
                                        {courseData.lessons?.length || 0} Lessons Ready
                                    </span>
                                </div>

                                {courseData.lessons.map((lesson: GeneratedLesson, index: number) => (
                                    <div
                                        key={index}
                                        className="p-4 bg-gray-50/80 dark:bg-white/[0.03] rounded-2xl border border-black/[0.05] dark:border-white/[0.07] space-y-2"
                                    >
                                        <div className="flex justify-between items-center gap-3">
                                            <div className="flex items-center gap-3">
                                                <div className="h-6 w-6 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 text-xs font-bold flex items-center justify-center flex-shrink-0">
                                                    {index + 1}
                                                </div>
                                                <h3 className="font-semibold text-gray-950 dark:text-white text-sm">{lesson.title}</h3>
                                            </div>
                                            <span className="text-xs font-mono text-gray-400 dark:text-gray-500 flex-shrink-0">
                                                {lesson.duration || "15:00"}
                                            </span>
                                        </div>

                                        <p className="text-xs text-gray-500 dark:text-gray-400 pl-9 leading-relaxed">
                                            {lesson.description}
                                        </p>

                                        {lesson.videoUrl && (
                                            <div className="flex items-center gap-2 pl-9 text-xs font-medium text-blue-600 dark:text-blue-400">
                                                <Video className="h-3.5 w-3.5" />
                                                <span>oEmbed Verified Video Attached</span>
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>

                            <GlareHover
                                width="100%"
                                height="auto"
                                borderRadius="1rem"
                                glareColor="#ffffff"
                                glareOpacity={0.3}
                                background="transparent"
                                borderColor="transparent"
                            >
                                <button
                                    onClick={handleSave}
                                    disabled={loading}
                                    className="w-full bg-blue-600 text-white py-4 rounded-2xl font-semibold text-sm hover:bg-blue-500 transition-colors flex items-center justify-center gap-2.5 shadow-lg shadow-blue-500/20 cursor-pointer disabled:opacity-50"
                                >
                                    {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                                    Publish to My Course Studio
                                </button>
                            </GlareHover>
                        </ThemedSpotlightCard>
                    </motion.div>
                )}
            </div>
        </DashboardLayout>
    );
};

export default CreateCourse;
