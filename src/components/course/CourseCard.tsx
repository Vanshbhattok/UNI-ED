"use client";
import React, { useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { GraduationCap, User, Globe, Code2 } from "lucide-react";
import Link from "next/link";
import { CourseItem } from "@/lib/types";
import GlareHover from "@/components/GlareHover";

const CourseCard = ({ course, progress }: { course: CourseItem; progress?: number }) => {
    const [imgError, setImgError] = useState(false);
    const isWorldLang = course.category?.toLowerCase().includes("world");
    const currentProgress = progress !== undefined ? progress : course.progress;

    return (
        <Link href={`/course/${course.id}`} className="block h-full">
            <motion.div
                whileHover={{ y: -5 }}
                transition={{ type: "spring", stiffness: 320, damping: 24 }}
                className="h-full"
            >
                <GlareHover
                    width="100%"
                    height="100%"
                    borderRadius="1rem"
                    glareColor="#ffffff"
                    glareOpacity={0.2}
                    background="transparent"
                    borderColor="transparent"
                    className="h-full"
                >
                    <div className="bg-white/90 dark:bg-[#0D1017] backdrop-blur-xl rounded-2xl border border-black/[0.06] dark:border-white/[0.08] overflow-hidden hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.12)] dark:hover:shadow-[0_20px_40px_-15px_rgba(37,99,235,0.18)] hover:border-blue-400/50 dark:hover:border-blue-500/40 transition-all group cursor-pointer flex flex-col h-full w-full">
                        <div className="relative aspect-video bg-gradient-to-br from-slate-100 to-blue-50 dark:from-gray-800 dark:to-gray-900 overflow-hidden">
                            {course.image && !imgError ? (
                                <Image
                                    src={course.image}
                                    alt={course.name}
                                    fill
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                                    onError={() => setImgError(true)}
                                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                            ) : (
                                <div className="flex flex-col items-center justify-center h-full text-blue-600/40 dark:text-blue-400/30">
                                    {isWorldLang ? <Globe className="h-10 w-10 mb-1" /> : <Code2 className="h-10 w-10 mb-1" />}
                                    <span className="text-xs font-semibold uppercase tracking-wider text-blue-700/60 dark:text-blue-400/60">{course.category}</span>
                                </div>
                            )}
                            <div className="absolute top-3 left-3 bg-white/90 dark:bg-black/70 backdrop-blur-md px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 border border-black/[0.06] dark:border-white/[0.1] flex items-center gap-1.5">
                                {isWorldLang ? <Globe className="h-3 w-3" /> : <Code2 className="h-3 w-3" />}
                                {course.category}
                            </div>
                        </div>

                        <div className="p-5 flex flex-col flex-1 justify-between">
                            <div>
                                <h3 className="font-semibold text-gray-950 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors mb-1.5 line-clamp-1 tracking-tight">
                                    {course.name}
                                </h3>
                                <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2 mb-3 leading-relaxed">
                                    {course.description}
                                </p>
                            </div>

                            <div>
                                {currentProgress !== undefined ? (
                                    <div className="mb-3 pt-3 border-t border-black/[0.05] dark:border-white/[0.06]">
                                        <div className="flex justify-between items-center text-xs font-semibold mb-1.5">
                                            <span className="text-gray-500 dark:text-gray-400">Progress</span>
                                            <span className="text-blue-600 dark:text-blue-400 font-bold">{currentProgress}%</span>
                                        </div>
                                        <div className="w-full bg-gray-100 dark:bg-white/[0.08] h-1.5 rounded-full overflow-hidden">
                                            <div
                                                className="bg-blue-600 dark:bg-blue-500 h-full rounded-full transition-all duration-300"
                                                style={{ width: `${currentProgress}%` }}
                                            />
                                        </div>
                                    </div>
                                ) : (
                                    <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400 mb-3 pt-3 border-t border-black/[0.05] dark:border-white/[0.06]">
                                        <div className="flex items-center gap-1.5 truncate max-w-[155px]">
                                            <User className="h-3.5 w-3.5 text-gray-400 flex-shrink-0" />
                                            <span className="truncate">{course.instructor || "UniED Learning Academy"}</span>
                                        </div>
                                        <div className="flex items-center gap-1 font-medium text-gray-600 dark:text-gray-300">
                                            <GraduationCap className="h-3.5 w-3.5 text-blue-500 dark:text-blue-400" />
                                            <span>{course.level}</span>
                                        </div>
                                    </div>
                                )}

                                <div className="flex items-center justify-between pt-1">
                                    <span className="font-bold text-sm text-gray-950 dark:text-white">
                                        {course.price === 0 ? "Free" : `$${course.price}`}
                                    </span>
                                    <span className="text-xs text-blue-600 dark:text-blue-400 font-semibold group-hover:translate-x-1 transition-transform">
                                        {currentProgress !== undefined ? "Continue →" : "Open →"}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </GlareHover>
            </motion.div>
        </Link>
    );
};

export default CourseCard;
