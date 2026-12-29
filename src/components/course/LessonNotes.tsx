"use client";

import React, { useEffect, useState } from "react";
import { Loader2, Save, StickyNote, CheckCircle2 } from "lucide-react";
import { getLessonNote, saveLessonNote } from "@/lib/actions/lessonActions";
import { useToast } from "@/components/ui/Toast";

interface LessonNotesProps {
    lessonId: number;
    lessonTitle: string;
}

export default function LessonNotes({ lessonId, lessonTitle }: LessonNotesProps) {
    const toast = useToast();
    const [content, setContent] = useState("");
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [savedAt, setSavedAt] = useState<string | null>(null);

    useEffect(() => {
        let active = true;
        getLessonNote(lessonId)
            .then((note) => {
                if (active) setContent(note);
            })
            .catch(() => {})
            .finally(() => {
                if (active) setLoading(false);
            });
        return () => {
            active = false;
        };
    }, [lessonId]);

    const handleSave = async () => {
        setSaving(true);
        try {
            await saveLessonNote(lessonId, content);
            setSavedAt(new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
            toast.success("Note saved to your account.");
        } catch {
            toast.error("Failed to save note.");
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="bg-white dark:bg-[#0D1017] p-6 rounded-2xl border border-black/[0.06] dark:border-white/[0.08] shadow-xs space-y-4">
            <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                    <div className="h-9 w-9 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                        <StickyNote className="h-4 w-4" />
                    </div>
                    <div>
                        <h3 className="font-semibold text-gray-950 dark:text-white text-sm">Personal Notes</h3>
                        <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-1">Private to your account · {lessonTitle}</p>
                    </div>
                </div>

                {savedAt && (
                    <span className="text-[11px] font-medium text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Saved at {savedAt}
                    </span>
                )}
            </div>

            {loading ? (
                <div className="flex items-center justify-center h-40">
                    <Loader2 className="h-6 w-6 text-blue-600 animate-spin" />
                </div>
            ) : (
                <>
                    <textarea
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        rows={7}
                        placeholder="Write vocabulary notes, grammar reminders, key CLI commands, or questions from this lesson..."
                        className="w-full p-4 rounded-xl border border-black/[0.08] dark:border-white/[0.1] bg-gray-50/70 dark:bg-white/[0.03] text-sm text-gray-900 dark:text-gray-100 placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:border-blue-500 outline-none resize-y leading-relaxed"
                    />
                    <div className="flex items-center justify-between">
                        <span className="text-[11px] text-gray-400">{content.length} characters</span>
                        <button
                            onClick={handleSave}
                            disabled={saving}
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-colors cursor-pointer disabled:opacity-50"
                        >
                            {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
                            Save Note
                        </button>
                    </div>
                </>
            )}
        </div>
    );
}

