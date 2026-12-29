"use client";

import React, { useEffect, useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import {
    Save, Loader2, ArrowLeft, Plus, Trash2, ChevronUp, ChevronDown, Video, GripVertical,
} from "lucide-react";
import { getCourseById, updateCourse } from "@/lib/actions/courseActions";
import { createLesson, updateLesson, deleteLesson } from "@/lib/actions/lessonActions";
import { useParams, useRouter } from "next/navigation";
import { useToast } from "@/components/ui/Toast";
import { useConfirm } from "@/components/ui/ConfirmModal";
import { LessonItem } from "@/lib/types";
import BlurText from "@/components/BlurText";
import { ThemedSpotlightCard } from "@/components/motion/MotionPrimitives";
import Link from "next/link";

interface LessonData {
    id?: number;
    title: string;
    description: string;
    duration: string;
    videoUrl: string;
    order: number;
    isNew?: boolean;
}

const EditCoursePage = () => {
    const params = useParams();
    const router = useRouter();
    const toast = useToast();
    const confirm = useConfirm();
    const courseId = Number(params.id);

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [category, setCategory] = useState("");
    const [level, setLevel] = useState("");
    const [price, setPrice] = useState(0);
    const [image, setImage] = useState("");
    const [lessons, setLessons] = useState<LessonData[]>([]);

    useEffect(() => {
        const fetchCourse = async () => {
            try {
                const course = await getCourseById(courseId);
                if (!course) {
                    toast.error("Course not found.");
                    router.push("/admin");
                    return;
                }
                setName(course.name);
                setDescription(course.description);
                setCategory(course.category);
                setLevel(course.level);
                setPrice(course.price || 0);
                setImage(course.image || "");
                setLessons(
                    (course.lessons || []).map((l: LessonItem) => ({
                        id: l.id,
                        title: l.title,
                        description: l.description || "",
                        duration: l.duration || "15:00",
                        videoUrl: l.videoUrl || "",
                        order: l.order,
                    }))
                );
            } catch {
                toast.error("Failed to load course.");
            } finally {
                setLoading(false);
            }
        };
        fetchCourse();
    }, [courseId, router, toast]);

    const handleSave = async () => {
        setSaving(true);
        try {
            // Update course details
            await updateCourse(courseId, {
                name,
                description,
                category,
                level,
                price,
                image: image || undefined,
            });

            // Update / create / delete lessons
            for (let i = 0; i < lessons.length; i++) {
                const lesson = lessons[i];
                const payload = {
                    title: lesson.title,
                    description: lesson.description,
                    duration: lesson.duration,
                    videoUrl: lesson.videoUrl || undefined,
                    order: i + 1,
                    courseId,
                };
                if (lesson.isNew) {
                    await createLesson(payload);
                } else if (lesson.id) {
                    await updateLesson(lesson.id, payload);
                }
            }

            toast.success("Course updated successfully!");
            router.push("/admin");
        } catch {
            toast.error("Failed to update course.");
        } finally {
            setSaving(false);
        }
    };

    const addLesson = () => {
        setLessons((prev) => [
            ...prev,
            {
                title: "",
                description: "",
                duration: "15:00",
                videoUrl: "",
                order: prev.length + 1,
                isNew: true,
            },
        ]);
    };

    const removeLesson = async (index: number) => {
        const lesson = lessons[index];
        if (lesson.id && !lesson.isNew) {
            const confirmed = await confirm({
                title: "Delete Lesson",
                message: `Are you sure you want to delete "${lesson.title || "this lesson"}"? This cannot be undone.`,
                confirmText: "Delete",
                variant: "danger",
            });
            if (!confirmed) return;
            try {
                await deleteLesson(lesson.id);
                toast.success("Lesson deleted.");
            } catch {
                toast.error("Failed to delete lesson.");
                return;
            }
        }
        setLessons((prev) => prev.filter((_, i) => i !== index));
    };

    const moveLesson = (index: number, direction: "up" | "down") => {
        const newIndex = direction === "up" ? index - 1 : index + 1;
        if (newIndex < 0 || newIndex >= lessons.length) return;
        setLessons((prev) => {
            const copy = [...prev];
            [copy[index], copy[newIndex]] = [copy[newIndex], copy[index]];
            return copy;
        });
    };

    const updateLessonField = (index: number, field: keyof LessonData, value: string) => {
        setLessons((prev) =>
            prev.map((l, i) => (i === index ? { ...l, [field]: value } : l))
        );
    };

    if (loading) {
        return (
            <DashboardLayout>
                <div className="flex items-center justify-center h-[60vh]">
                    <Loader2 className="h-10 w-10 text-blue-600 animate-spin" />
                </div>
            </DashboardLayout>
        );
    }

    return (
        <DashboardLayout>
            <div className="max-w-4xl mx-auto py-6">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-4">
                        <Link href="/admin">
                            <button className="h-10 w-10 rounded-xl border border-gray-200 dark:border-gray-700 flex items-center justify-center text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors cursor-pointer">
                                <ArrowLeft className="h-5 w-5" />
                            </button>
                        </Link>
                        <div>
                            <BlurText
                                text="Edit Course"
                                delay={50}
                                animateBy="words"
                                direction="top"
                                trigger="load"
                                className="text-2xl md:text-3xl font-semibold tracking-[-0.03em] text-gray-950 dark:text-white"
                            />
                            <p className="text-sm text-gray-500 dark:text-gray-400">Update course details and manage lessons.</p>
                        </div>
                    </div>
                    <button
                        onClick={handleSave}
                        disabled={saving || !name.trim()}
                        className="bg-blue-600 text-white px-6 py-2.5 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-md shadow-blue-100 dark:shadow-none flex items-center gap-2 cursor-pointer disabled:opacity-50"
                    >
                        {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                        Save Changes
                    </button>
                </div>

                {/* Course Details */}
                <ThemedSpotlightCard className="!p-6 md:!p-8 !rounded-3xl mb-8" spotlightColor="rgba(59, 130, 246, 0.16)">
                    <h2 className="font-semibold text-gray-950 dark:text-white mb-5">Course Details</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="md:col-span-2">
                            <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1 block">Course Name</label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full p-3 border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 rounded-xl text-sm text-gray-900 dark:text-white outline-none focus:border-blue-500 transition-colors"
                            />
                        </div>
                        <div className="md:col-span-2">
                            <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1 block">Description</label>
                            <textarea
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                rows={3}
                                className="w-full p-3 border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 rounded-xl text-sm text-gray-900 dark:text-white outline-none focus:border-blue-500 transition-colors resize-none"
                            />
                        </div>
                        <div>
                            <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1 block">Category</label>
                            <input
                                type="text"
                                value={category}
                                onChange={(e) => setCategory(e.target.value)}
                                className="w-full p-3 border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 rounded-xl text-sm text-gray-900 dark:text-white outline-none focus:border-blue-500 transition-colors"
                            />
                        </div>
                        <div>
                            <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1 block">Level</label>
                            <select
                                value={level}
                                onChange={(e) => setLevel(e.target.value)}
                                className="w-full p-3 border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 rounded-xl text-sm text-gray-900 dark:text-white outline-none focus:border-blue-500 transition-colors cursor-pointer"
                            >
                                <option value="Beginner">Beginner</option>
                                <option value="Intermediate">Intermediate</option>
                                <option value="Advanced">Advanced</option>
                            </select>
                        </div>
                        <div>
                            <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1 block">Price ($)</label>
                            <input
                                type="number"
                                value={price}
                                onChange={(e) => setPrice(Number(e.target.value))}
                                min={0}
                                className="w-full p-3 border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 rounded-xl text-sm text-gray-900 dark:text-white outline-none focus:border-blue-500 transition-colors"
                            />
                        </div>
                        <div>
                            <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1 block">Cover Image URL</label>
                            <input
                                type="text"
                                value={image}
                                onChange={(e) => setImage(e.target.value)}
                                placeholder="https://..."
                                className="w-full p-3 border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 rounded-xl text-sm text-gray-900 dark:text-white outline-none focus:border-blue-500 transition-colors"
                            />
                        </div>
                    </div>
                </ThemedSpotlightCard>

                {/* Lessons Editor */}
                <ThemedSpotlightCard className="!p-6 md:!p-8 !rounded-3xl" spotlightColor="rgba(59, 130, 246, 0.16)">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="font-bold text-gray-900 dark:text-white">Lessons ({lessons.length})</h2>
                        <button
                            onClick={addLesson}
                            className="bg-green-600 text-white px-4 py-2 rounded-xl text-xs font-bold hover:bg-green-700 transition-colors flex items-center gap-1.5 cursor-pointer"
                        >
                            <Plus className="h-3.5 w-3.5" />
                            Add Lesson
                        </button>
                    </div>

                    {lessons.length === 0 ? (
                        <div className="text-center py-12 text-gray-400 dark:text-gray-500">
                            <p className="font-medium">No lessons yet. Click &quot;Add Lesson&quot; to get started.</p>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {lessons.map((lesson, index) => (
                                <div
                                    key={lesson.id || `new-${index}`}
                                    className="p-4 bg-gray-50 dark:bg-gray-800/60 rounded-xl border border-gray-100 dark:border-gray-800"
                                >
                                    <div className="flex items-center justify-between mb-3">
                                        <div className="flex items-center gap-2">
                                            <GripVertical className="h-4 w-4 text-gray-300 dark:text-gray-600" />
                                            <span className="h-6 w-6 rounded-full bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 text-xs font-bold flex items-center justify-center">
                                                {index + 1}
                                            </span>
                                            <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                                {lesson.isNew ? "New Lesson" : `Lesson #${lesson.id}`}
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <button
                                                onClick={() => moveLesson(index, "up")}
                                                disabled={index === 0}
                                                className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-gray-700 rounded-lg transition-colors cursor-pointer disabled:opacity-30"
                                                title="Move up"
                                            >
                                                <ChevronUp className="h-4 w-4" />
                                            </button>
                                            <button
                                                onClick={() => moveLesson(index, "down")}
                                                disabled={index === lessons.length - 1}
                                                className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-gray-700 rounded-lg transition-colors cursor-pointer disabled:opacity-30"
                                                title="Move down"
                                            >
                                                <ChevronDown className="h-4 w-4" />
                                            </button>
                                            <button
                                                onClick={() => removeLesson(index)}
                                                className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-gray-700 rounded-lg transition-colors cursor-pointer"
                                                title="Delete lesson"
                                            >
                                                <Trash2 className="h-4 w-4" />
                                            </button>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                        <div className="md:col-span-2">
                                            <input
                                                type="text"
                                                value={lesson.title}
                                                onChange={(e) => updateLessonField(index, "title", e.target.value)}
                                                placeholder="Lesson title"
                                                className="w-full p-2.5 border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 rounded-lg text-sm text-gray-900 dark:text-white outline-none focus:border-blue-500 transition-colors"
                                            />
                                        </div>
                                        <div className="md:col-span-2">
                                            <input
                                                type="text"
                                                value={lesson.description}
                                                onChange={(e) => updateLessonField(index, "description", e.target.value)}
                                                placeholder="Lesson description"
                                                className="w-full p-2.5 border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 rounded-lg text-sm text-gray-900 dark:text-white outline-none focus:border-blue-500 transition-colors"
                                            />
                                        </div>
                                        <div>
                                            <div className="flex items-center gap-1.5 mb-1">
                                                <Video className="h-3 w-3 text-gray-400" />
                                                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Video URL</span>
                                            </div>
                                            <input
                                                type="text"
                                                value={lesson.videoUrl}
                                                onChange={(e) => updateLessonField(index, "videoUrl", e.target.value)}
                                                placeholder="https://youtube.com/..."
                                                className="w-full p-2.5 border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 rounded-lg text-sm text-gray-900 dark:text-white outline-none focus:border-blue-500 transition-colors"
                                            />
                                        </div>
                                        <div>
                                            <div className="flex items-center gap-1.5 mb-1">
                                                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Duration</span>
                                            </div>
                                            <input
                                                type="text"
                                                value={lesson.duration}
                                                onChange={(e) => updateLessonField(index, "duration", e.target.value)}
                                                placeholder="15:00"
                                                className="w-full p-2.5 border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 rounded-lg text-sm text-gray-900 dark:text-white outline-none focus:border-blue-500 transition-colors"
                                            />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </ThemedSpotlightCard>

                {/* Bottom Save */}
                <div className="flex justify-end mt-6">
                    <button
                        onClick={handleSave}
                        disabled={saving || !name.trim()}
                        className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-md shadow-blue-100 dark:shadow-none flex items-center gap-2 cursor-pointer disabled:opacity-50"
                    >
                        {saving ? <Loader2 className="h-5 w-5 animate-spin" /> : <Save className="h-5 w-5" />}
                        Save All Changes
                    </button>
                </div>
            </div>
        </DashboardLayout>
    );
};

export default EditCoursePage;

