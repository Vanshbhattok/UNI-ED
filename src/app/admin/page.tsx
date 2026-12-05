"use client";
import React, { useEffect, useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { Plus, Edit2, Trash2, Eye, Loader2 } from "lucide-react";
import { getManageableCourses, deleteCourse } from "@/lib/actions/courseActions";
import Link from "next/link";
import { useToast } from "@/components/ui/Toast";
import { useConfirm } from "@/components/ui/ConfirmModal";
import { CourseItem } from "@/lib/types";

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

    return (
        <DashboardLayout>
            <div className="flex flex-col gap-8">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">
                            {isAdmin ? "Admin Portal" : "My Course Studio"}
                        </h1>
                        <p className="text-gray-500 dark:text-gray-400 mt-1">
                            {isAdmin
                                ? "Manage all platform World & Programming Language courses and lessons."
                                : "Create and manage your own World & Programming Language courses."}
                        </p>
                    </div>
                    <Link href="/admin/create-course">
                        <button className="bg-blue-600 text-white px-6 py-2.5 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-md shadow-blue-100 dark:shadow-none flex items-center gap-2 cursor-pointer">
                            <Plus className="h-5 w-5" />
                            Create New Language Course
                        </button>
                    </Link>
                </div>

                <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xs border border-gray-100 dark:border-gray-800 overflow-hidden min-h-[400px]">
                    {loading ? (
                        <div className="flex items-center justify-center h-[400px]">
                            <Loader2 className="h-10 w-10 text-blue-600 animate-spin" />
                        </div>
                    ) : courses.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-[400px] text-gray-500 dark:text-gray-400">
                            <Plus className="h-12 w-12 mb-4 opacity-20" />
                            <p className="text-lg font-medium">No courses found. Create your first one!</p>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="bg-gray-50 dark:bg-gray-800/60 border-b border-gray-100 dark:border-gray-800">
                                    <tr>
                                        <th className="px-6 py-4 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest">Course Name</th>
                                        <th className="px-6 py-4 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest">Category</th>
                                        <th className="px-6 py-4 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest">Price</th>
                                        <th className="px-6 py-4 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                                    {courses.map((course) => (
                                        <tr key={course.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/40 transition-colors group">
                                            <td className="px-6 py-4">
                                                <div className="flex flex-col">
                                                    <span className="font-bold text-gray-900 dark:text-gray-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{course.name}</span>
                                                    <span className="text-xs text-gray-400 dark:text-gray-500 font-medium">By {course.instructor}</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className="bg-blue-50 dark:bg-blue-950/70 text-blue-600 dark:text-blue-400 px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider">
                                                    {course.category}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className="font-extrabold text-gray-900 dark:text-white">{course.price === 0 ? "Free" : `$${course.price}`}</span>
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <div className="flex items-center justify-end gap-2">
                                                    <Link href={`/course/${course.id}`}>
                                                        <button className="p-2 text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-gray-800 rounded-lg transition-all cursor-pointer" title="View Course">
                                                            <Eye className="h-4 w-4" />
                                                        </button>
                                                    </Link>
                                                    <Link href={`/admin/edit-course/${course.id}`}>
                                                        <button className="p-2 text-gray-400 hover:text-green-600 dark:hover:text-green-400 hover:bg-green-50 dark:hover:bg-gray-800 rounded-lg transition-all cursor-pointer" title="Edit Course">
                                                            <Edit2 className="h-4 w-4" />
                                                        </button>
                                                    </Link>
                                                    <button
                                                        onClick={() => handleDelete(course.id, course.name)}
                                                        className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-gray-800 rounded-lg transition-all cursor-pointer"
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
                </div>
            </div>
        </DashboardLayout>
    );
};

export default AdminDashboard;
