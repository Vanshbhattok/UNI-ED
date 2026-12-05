"use client";
import { Layout, Globe, Sparkles, ShieldCheck, Languages } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

const Sidebar = () => {
    const menuList = [
        {
            id: 1,
            name: "Dashboard",
            icon: Layout,
            path: "/dashboard",
        },
        {
            id: 2,
            name: "Browse Languages",
            icon: Globe,
            path: "/browse",
        },
        {
            id: 3,
            name: "Admin Portal",
            icon: ShieldCheck,
            path: "/admin",
        },
        {
            id: 4,
            name: "AI Course Builder",
            icon: Sparkles,
            path: "/admin/create-course",
        },
    ];

    const pathname = usePathname();

    return (
        <div className="h-screen border-r border-gray-100 dark:border-gray-800 shadow-xs overflow-y-auto bg-white dark:bg-gray-900 flex flex-col justify-between transition-colors">
            <div>
                <Link href="/" className="p-6 flex items-center gap-3">
                    <div className="h-10 w-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-md shadow-blue-200 dark:shadow-none">
                        <Languages className="text-white h-6 w-6" />
                    </div>
                    <div className="flex flex-col">
                        <span className="font-extrabold text-2xl text-blue-600 dark:text-blue-400 tracking-tight leading-none">UniEd</span>
                        <span className="text-[10px] text-gray-400 dark:text-gray-500 font-semibold tracking-wider uppercase mt-1">Language Academy</span>
                    </div>
                </Link>
                <div className="flex flex-col w-full mt-2">
                    {menuList.map((item) => {
                        const isActive = pathname === item.path;
                        return (
                            <Link
                                key={item.id}
                                href={item.path}
                                className={`flex gap-3 items-center p-3.5 px-6 mx-3 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                                    isActive
                                        ? "bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 shadow-xs"
                                        : "text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800/60 hover:text-gray-900 dark:hover:text-gray-100"
                                }`}
                            >
                                <item.icon className={`h-5 w-5 ${isActive ? "text-blue-600 dark:text-blue-400" : "text-gray-400 dark:text-gray-500"}`} />
                                <span>{item.name}</span>
                            </Link>
                        );
                    })}
                </div>
            </div>

            <div className="p-5 m-4 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/40 dark:to-indigo-950/40 rounded-2xl border border-blue-100/60 dark:border-blue-900/40">
                <div className="flex items-center gap-2 text-blue-700 dark:text-blue-400 font-bold text-xs uppercase tracking-wider mb-1">
                    <Sparkles className="h-4 w-4" />
                    <span>AI Polyglot Tutor</span>
                </div>
                <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed mb-3">
                    Learn World & Coding Languages with instant AI voice and syntax support.
                </p>
                <Link href="/admin/create-course">
                    <button className="w-full bg-blue-600 text-white text-xs font-bold py-2 rounded-lg hover:bg-blue-700 transition-colors cursor-pointer shadow-xs">
                        Create Curriculum
                    </button>
                </Link>
            </div>
        </div>
    );
};

export default Sidebar;
