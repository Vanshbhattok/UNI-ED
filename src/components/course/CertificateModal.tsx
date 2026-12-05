"use client";

import React, { useId } from "react";
import { Award, Printer, X, Sparkles } from "lucide-react";

interface CertificateModalProps {
    isOpen: boolean;
    onClose: () => void;
    studentName: string;
    courseName: string;
    category: string;
    instructor: string;
}

export default function CertificateModal({
    isOpen,
    onClose,
    studentName,
    courseName,
    category,
    instructor,
}: CertificateModalProps) {
    const uid = useId();
    if (!isOpen) return null;

    const formattedDate = new Date().toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
    });

    const cleanId = uid.replace(/[^a-zA-Z0-9]/g, "").toUpperCase() || "CERT";
    const certificateId = `UNIED-${cleanId}-${new Date().getFullYear()}`;

    const handlePrint = () => {
        window.print();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
            <div className="bg-white dark:bg-gray-900 rounded-3xl max-w-3xl w-full p-6 md:p-8 shadow-2xl border border-gray-100 dark:border-gray-800 relative max-h-[90vh] overflow-y-auto">
                <button
                    onClick={onClose}
                    className="absolute top-6 right-6 p-2 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-500 hover:text-gray-900 dark:hover:text-white cursor-pointer transition-colors"
                >
                    <X className="h-5 w-5" />
                </button>

                <div className="text-center mb-6">
                    <div className="inline-flex items-center gap-2 bg-green-50 dark:bg-green-950 text-green-700 dark:text-green-300 px-4 py-1.5 rounded-full text-xs font-bold mb-2">
                        <Sparkles className="h-4 w-4" />
                        <span>Curriculum 100% Completed</span>
                    </div>
                    <h2 className="text-2xl font-extrabold text-gray-900 dark:text-white">Congratulations on Your Achievement!</h2>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                        Here is your verified Certificate of Completion from UniEd Language Academy.
                    </p>
                </div>

                {/* Printable Certificate Box */}
                <div id="printable-certificate" className="border-8 border-double border-amber-300/80 dark:border-amber-500/40 bg-gradient-to-br from-amber-50/50 via-white to-orange-50/30 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 p-8 md:p-12 rounded-2xl text-center relative shadow-inner">
                    <div className="absolute top-4 left-4 text-xs font-mono text-gray-400 dark:text-gray-600">
                        ID: {certificateId}
                    </div>

                    <div className="flex justify-center mb-4">
                        <div className="h-16 w-16 bg-gradient-to-tr from-amber-500 to-yellow-300 rounded-2xl flex items-center justify-center shadow-lg shadow-amber-200/50 dark:shadow-none">
                            <Award className="h-9 w-9 text-white" />
                        </div>
                    </div>

                    <p className="text-xs font-bold tracking-widest text-amber-700 dark:text-amber-400 uppercase mb-2">
                        UniEd Language Academy
                    </p>
                    <h3 className="text-2xl md:text-3xl font-serif font-bold text-gray-900 dark:text-white tracking-wide mb-6">
                        Certificate of Completion
                    </h3>

                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">This is proudly awarded to</p>
                    <h4 className="text-3xl md:text-4xl font-extrabold text-blue-600 dark:text-blue-400 font-serif mb-4 underline decoration-amber-300 dark:decoration-amber-500 decoration-wavy underline-offset-8">
                        {studentName || "Distinguished Student"}
                    </h4>

                    <p className="text-sm text-gray-600 dark:text-gray-300 max-w-lg mx-auto leading-relaxed mb-6">
                        for successfully mastering all lectures, lessons, and conversational milestones in
                    </p>

                    <div className="bg-white dark:bg-gray-800/80 py-3 px-6 rounded-xl border border-amber-200/60 dark:border-amber-900/40 inline-block mb-8 shadow-xs">
                        <span className="text-lg md:text-xl font-bold text-gray-900 dark:text-white">
                            {courseName}
                        </span>
                        <div className="text-xs text-blue-600 dark:text-blue-400 font-semibold mt-0.5">
                            Track: {category}
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-8 pt-6 border-t border-gray-200 dark:border-gray-800 text-xs">
                        <div className="text-left">
                            <p className="font-bold text-gray-900 dark:text-white">{instructor}</p>
                            <p className="text-gray-400">Course Instructor & Faculty</p>
                        </div>
                        <div className="text-right">
                            <p className="font-bold text-gray-900 dark:text-white">{formattedDate}</p>
                            <p className="text-gray-400">Date of Completion</p>
                        </div>
                    </div>
                </div>

                {/* Modal Actions */}
                <div className="flex flex-col sm:flex-row items-center justify-end gap-3 mt-6">
                    <button
                        onClick={onClose}
                        className="w-full sm:w-auto px-5 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 font-semibold text-sm hover:bg-gray-50 dark:hover:bg-gray-800 transition-all cursor-pointer"
                    >
                        Close
                    </button>
                    <button
                        onClick={handlePrint}
                        className="w-full sm:w-auto flex items-center justify-center gap-2 bg-blue-600 text-white px-6 py-2.5 rounded-xl font-bold text-sm hover:bg-blue-700 transition-all shadow-md shadow-blue-100 dark:shadow-none cursor-pointer"
                    >
                        <Printer className="h-4 w-4" />
                        Print / Save as PDF
                    </button>
                </div>
            </div>
        </div>
    );
}

