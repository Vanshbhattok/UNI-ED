"use client";
import React, { useState } from "react";
import Image from "next/image";
import { GraduationCap, User, Globe, Code2 } from "lucide-react";
import Link from "next/link";
import { CourseItem } from "@/lib/types";

const CourseCard = ({ course, progress }: { course: CourseItem; progress?: number }) => {
    const [imgError, setImgError] = useState(false);
    const isWorldLang = course.category?.toLowerCase().includes("world");
    const currentProgress = progress !== undefined ? progress : course.progress;

    return (
        <Link href={`/course/${course.id}`}>
            <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xs border border-gray-100 dark:border-gray-800 overflow-hidden hover:shadow-md hover:border-blue-200 dark:hover:border-blue-800/60 transition-all group cursor-pointer flex flex-col h-full">
                <div className="relative aspect-video bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-900 overflow-hidden">
                    {course.image && !imgError ? (
                        <Image
                            src={course.image}
                            alt={course.name}
                            fill
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                            onError={() => setImgError(true)}
                            className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                    ) : (
                        <div className="flex flex-col items-center justify-center h-full text-blue-600/40 dark:text-blue-400/30">
                            {isWorldLang ? <Globe className="h-10 w-10 mb-1" /> : <Code2 className="h-10 w-10 mb-1" />}
                            <span className="text-xs font-semibold uppercase tracking-wider text-blue-700/60 dark:text-blue-400/60">{course.category}</span>
                        </div>
                    )}
                    <div className="absolute top-3 left-3 bg-white/95 dark:bg-gray-900/90 backdrop-blur-sm px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 border border-blue-50 dark:border-gray-700 shadow-xs flex items-center gap-1.5">
                        {isWorldLang ? <Globe className="h-3 w-3" /> : <Code2 className="h-3 w-3" />}
                        {course.category}
                    </div>
                </div>

                <div className="p-5 flex flex-col flex-1 justify-between">
                    <div>
                        <h3 className="font-bold text-gray-900 dark:text-gray-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors mb-1.5 line-clamp-1">
                            {course.name}
                        </h3>
                        <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2 mb-3">
                            {course.description}
                        </p>
                    </div>

                    <div>
                        {currentProgress !== undefined ? (
                            <div className="mb-3 pt-3 border-t border-gray-50 dark:border-gray-800">
                                <div className="flex justify-between items-center text-xs font-semibold mb-1.5">
                                    <span className="text-gray-500 dark:text-gray-400">Course Progress</span>
                                    <span className="text-blue-600 dark:text-blue-400 font-bold">{currentProgress}%</span>
                                </div>
                                <div className="w-full bg-gray-100 dark:bg-gray-800 h-2 rounded-full overflow-hidden">
                                    <div
                                        className="bg-blue-600 dark:bg-blue-500 h-full rounded-full transition-all duration-300"
                                        style={{ width: `${currentProgress}%` }}
                                    />
                                </div>
                            </div>
                        ) : (
                            <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400 mb-3 pt-3 border-t border-gray-50 dark:border-gray-800">
                                <div className="flex items-center gap-1.5 truncate max-w-[150px]">
                                    <User className="h-3.5 w-3.5 text-gray-400 flex-shrink-0" />
                                    <span className="truncate">{course.instructor || "Language Tutor"}</span>
                                </div>
                                <div className="flex items-center gap-1 font-medium text-gray-600 dark:text-gray-300">
                                    <GraduationCap className="h-3.5 w-3.5 text-blue-500 dark:text-blue-400" />
                                    <span>{course.level}</span>
                                </div>
                            </div>
                        )}

                        <div className="flex items-center justify-between pt-1">
                            <span className="font-extrabold text-base text-gray-900 dark:text-white">
                                {course.price === 0 ? "Free" : `$${course.price}`}
                            </span>
                            <span className="text-xs text-blue-600 dark:text-blue-400 font-bold group-hover:translate-x-0.5 transition-transform">
                                {currentProgress !== undefined ? "Continue →" : "Learn Now →"}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default CourseCard;
