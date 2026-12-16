"use client";
import React, { useEffect, useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { Plus, Edit2, Trash2, Eye, Loader2, Globe, Code2, Layers } from "lucide-react";
import { getManageableCourses, deleteCourse } from "@/lib/actions/courseActions";
import Link from "next/link";
import { useToast } from "@/components/ui/Toast";
import { useConfirm } from "@/components/ui/ConfirmModal";
import { CourseItem } from "@/lib/types";
import BlurText from "@/components/BlurText";
import CountUp from "@/components/CountUp";
import GlareHover from "@/components/GlareHover";
import { MotionFadeUp, ThemedAurora, ThemedSpotlightCard } from "@/components/motion/MotionPrimitives";

const AdminDashboard = () => {
    const toast = useToast();
    const confirm = useConfirm();
    const [courses, setCourses] = useState<CourseItem[]>([]);
    const [isAdmin, setIsAdmin] = useState(false);
    const [loading, setLoading] = useState(true);

    const fetchCourses = async () => {
        setLoading(true);
        try {
            const data = await getManageableCourses();
            setCourses(data.courses);
            setIsAdmin(data.isAdmin);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCourses();
    }, []);

    const handleDelete = async (id: number, name: string) => {
        const confirmed = await confirm({
            title: "Delete Course",
            message: `Are you sure you want to delete "${name}"? This action cannot be undone and will also remove all associated lessons and enrollments.`,
            confirmText: "Delete",
            cancelText: "Keep",
            variant: "danger",
        });
        if (!confirmed) return;

        try {
            await deleteCourse(id);
            toast.success("Course deleted successfully.");
            fetchCourses();
        } catch {
            toast.error("Failed to delete course.");
        }
    };

    const worldCount = courses.filter((c) => c.category?.toLowerCase().includes("world")).length;
    const otherCount = courses.length - worldCount;

    return (
        <DashboardLayout>
            <div className="flex flex-col gap-8">
                {/* Studio Header Banner */}
                <div className="relative overflow-hidden rounded-3xl border border-black/[0.06] dark:border-white/[0.08] bg-white/80 dark:bg-[#0B0D14] p-6 md:p-8 shadow-xs">
                    <div className="absolute inset-0 pointer-events-none opacity-45">
                        <ThemedAurora />
                    </div>
                    <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                        <div>
                            <span className="bg-black/[0.06] dark:bg-white/[0.08] backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-widest inline-block mb-3 text-gray-700 dark:text-gray-200">
                                {isAdmin ? "Platform Admin" : "Personal Workspace"}
                            </span>
                            <BlurText
                                text={isAdmin ? "Admin Portal" : "My Course Studio"}
                                delay={60}
                                animateBy="words"
                                direction="top"
                                trigger="load"
                                className="text-2xl md:text-4xl font-semibold text-gray-950 dark:text-white tracking-[-0.03em]"
                            />
                            <p className="text-gray-600 dark:text-gray-300 mt-1 text-sm">
                                {isAdmin
                                    ? "Manage all platform World & Programming Language courses and lessons."
                                    : "Create and manage your personal AI-generated courses."}
                            </p>
                        </div>

                        <Link href="/admin/create-course">
                            <GlareHover
                                glareColor="#ffffff"
                                glareOpacity={0.3}
                                borderRadius="9999px"
                                width="auto"
                                height="auto"
                                background="transparent"
                                borderColor="transparent"
                            >
                                <button className="bg-blue-600 text-white px-6 py-3 rounded-full font-semibold text-sm hover:bg-blue-500 transition-colors shadow-lg shadow-blue-500/20 flex items-center gap-2 cursor-pointer">
                                    <Plus className="h-4 w-4" />
                                    Create New Course
                                </button>
                            </GlareHover>
                        </Link>
                    </div>
                </div>

                {/* Real Studio Metrics */}
                <MotionFadeUp>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div className="bg-white/90 dark:bg-[#0D1017] p-5 rounded-2xl border border-black/[0.06] dark:border-white/[0.08] flex items-center gap-3.5">
                            <div className="h-10 w-10 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                                <Layers className="h-5 w-5" />
                            </div>
                            <div>
                                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Manageable Courses</p>
                                <p className="text-xl font-bold text-gray-950 dark:text-white">
                                    <CountUp to={courses.length} duration={0.8} />
                                </p>
                            </div>
                        </div>
                        <div className="bg-white/90 dark:bg-[#0D1017] p-5 rounded-2xl border border-black/[0.06] dark:border-white/[0.08] flex items-center gap-3.5">
                            <div className="h-10 w-10 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                                <Globe className="h-5 w-5" />
                            </div>
                            <div>
                                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">World Languages</p>
                                <p className="text-xl font-bold text-gray-950 dark:text-white">
                                    <CountUp to={worldCount} duration={0.8} />
                                </p>
                            </div>
                        </div>
                        <div className="bg-white/90 dark:bg-[#0D1017] p-5 rounded-2xl border border-black/[0.06] dark:border-white/[0.08] flex items-center gap-3.5">
                            <div className="h-10 w-10 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                                <Code2 className="h-5 w-5" />
                            </div>
                            <div>
                                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Engineering &amp; Custom</p>
                                <p className="text-xl font-bold text-gray-950 dark:text-white">
                                    <CountUp to={otherCount} duration={0.8} />
                                </p>
                            </div>
                        </div>
                    </div>
                </MotionFadeUp>

                {/* Courses Table */}
                <MotionFadeUp delay={0.08}>
                    <ThemedSpotlightCard className="!p-0 !rounded-2xl overflow-hidden min-h-[360px]" spotlightColor="rgba(59, 130, 246, 0.14)">
                        {loading ? (
                            <div className="flex items-center justify-center h-[360px]">
                                <Loader2 className="h-9 w-9 text-blue-600 animate-spin" />
                            </div>
                        ) : courses.length === 0 ? (
                            <div className="flex flex-col items-center justify-center h-[360px] text-gray-500 dark:text-gray-400 px-6 text-center">
                                <Plus className="h-10 w-10 mb-3 opacity-25" />
                                <p className="text-base font-semibold text-gray-800 dark:text-gray-200">No personal courses yet</p>
                                <p className="text-xs text-gray-400 mt-1 mb-5">Generate your first custom course using the AI Course Builder.</p>
                                <Link href="/admin/create-course">
                                    <button className="bg-blue-600 text-white px-5 py-2.5 rounded-full text-xs font-semibold hover:bg-blue-500 transition-colors cursor-pointer">
                                        Build Your First Course
                                    </button>
                                </Link>
                            </div>
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead className="bg-gray-50/80 dark:bg-white/[0.03] border-b border-black/[0.05] dark:border-white/[0.08]">
                                        <tr>
                                            <th className="px-6 py-4 text-[11px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest">Course Name</th>
                                            <th className="px-6 py-4 text-[11px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest">Category</th>
                                            <th className="px-6 py-4 text-[11px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest">Price</th>
                                            <th className="px-6 py-4 text-[11px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest text-right">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-black/[0.04] dark:divide-white/[0.06]">
                                        {courses.map((course) => (
                                            <tr key={course.id} className="hover:bg-gray-50/80 dark:hover:bg-white/[0.03] transition-colors group">
                                                <td className="px-6 py-4">
                                                    <div className="flex flex-col">
                                                        <span className="font-semibold text-gray-950 dark:text-gray-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                                            {course.name}
                                                        </span>
                                                        <span className="text-xs text-gray-400 dark:text-gray-500 font-medium">
                                                            By {course.instructor || "UniED Learning Academy"}
                                                        </span>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <span className="bg-blue-500/10 text-blue-600 dark:text-blue-400 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
                                                        {course.category}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <span className="font-bold text-gray-950 dark:text-white">
                                                        {course.price === 0 ? "Free" : `$${course.price}`}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 text-right">
                                                    <div className="flex items-center justify-end gap-1.5">
                                                        <Link href={`/course/${course.id}`}>
                                                            <button className="p-2 text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-500/10 rounded-lg transition-colors cursor-pointer" title="View Course">
                                                                <Eye className="h-4 w-4" />
                                                            </button>
                                                        </Link>
                                                        <Link href={`/admin/edit-course/${course.id}`}>
                                                            <button className="p-2 text-gray-400 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-emerald-500/10 rounded-lg transition-colors cursor-pointer" title="Edit Course">
                                                                <Edit2 className="h-4 w-4" />
                                                            </button>
                                                        </Link>
                                                        <button
                                                            onClick={() => handleDelete(course.id, course.name)}
                                                            className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-500/10 rounded-lg transition-colors cursor-pointer"
                                                            title="Delete Course"
                                                        >
                                                            <Trash2 className="h-4 w-4" />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </ThemedSpotlightCard>
                </MotionFadeUp>
            </div>
        </DashboardLayout>
    );
};

export default AdminDashboard;
