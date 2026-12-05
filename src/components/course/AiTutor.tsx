"use client";

import React, { useState } from "react";
import { Sparkles, Send, Loader2, Bot, User, Languages } from "lucide-react";
import { getAITutorResponse } from "@/lib/aiService";

interface AiTutorProps {
    lessonTitle: string;
    lessonDescription: string;
}

const AiTutor = ({ lessonTitle, lessonDescription }: AiTutorProps) => {
    const [query, setQuery] = useState("");
    const [messages, setMessages] = useState<{ role: "ai" | "user"; content: string }[]>([]);
    const [loading, setLoading] = useState(false);

    const handleSend = async () => {
        if (!query.trim()) return;

        const userMsg = { role: "user" as const, content: query };
        setMessages((prev) => [...prev, userMsg]);
        setQuery("");
        setLoading(true);

        try {
            const context = `Lesson: ${lessonTitle}\nDescription: ${lessonDescription}`;
            const response = await getAITutorResponse(context, query);
            setMessages((prev) => [...prev, { role: "ai", content: response }]);
        } catch {
            setMessages((prev) => [...prev, { role: "ai", content: "Sorry, I'm having trouble responding right now." }]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-xl dark:shadow-none flex flex-col h-[600px] overflow-hidden transition-colors">
            <div className="p-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="h-8 w-8 bg-white/20 rounded-lg flex items-center justify-center">
                        <Languages className="h-5 w-5" />
                    </div>
                    <div>
                        <h3 className="font-bold text-sm">AI Polyglot Tutor</h3>
                        <p className="text-[10px] text-blue-100">Translation, phonetics & code practice</p>
                    </div>
                </div>
                <div className="flex items-center gap-1 bg-white/10 px-2 py-0.5 rounded-full text-[10px] font-semibold">
                    <Sparkles className="h-3 w-3" />
                    <span>Active</span>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50/60 dark:bg-gray-950/60">
                {messages.length === 0 && (
                    <div className="flex flex-col items-center justify-center h-full text-center p-6 text-gray-400 dark:text-gray-500">
                        <Bot className="h-12 w-12 mb-3 opacity-30" />
                        <p className="text-sm font-semibold text-gray-600 dark:text-gray-300 mb-1">
                            ¡Hola! こんにちは! Bonjour!
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400 max-w-xs">
                            Ask for translations, pronunciation breakdowns, grammar tips, or code syntax explanations for this lesson.
                        </p>
                    </div>
                )}
                {messages.map((msg, i) => (
                    <div key={i} className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}>
                        <div className={`h-8 w-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                            msg.role === "user"
                                ? "bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400"
                                : "bg-white dark:bg-gray-800 border dark:border-gray-700 text-gray-400 dark:text-gray-300"
                        }`}>
                            {msg.role === "user" ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                        </div>
                        <div className={`p-3.5 rounded-2xl text-sm max-w-[85%] whitespace-pre-line ${
                            msg.role === "user"
                                ? "bg-blue-600 text-white rounded-tr-none shadow-xs"
                                : "bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 shadow-xs rounded-tl-none text-gray-800 dark:text-gray-200"
                        }`}>
                            {msg.content}
                        </div>
                    </div>
                ))}
                {loading && (
                    <div className="flex gap-3">
                        <div className="h-8 w-8 rounded-full bg-white dark:bg-gray-800 border dark:border-gray-700 flex items-center justify-center">
                            <Bot className="h-4 w-4 text-gray-400" />
                        </div>
                        <div className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 p-3 rounded-2xl rounded-tl-none">
                            <Loader2 className="h-4 w-4 text-blue-600 dark:text-blue-400 animate-spin" />
                        </div>
                    </div>
                )}
            </div>

            <div className="p-3 bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 flex gap-2">
                <input
                    type="text"
                    placeholder="Ask in English or target language..."
                    className="flex-1 bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder:text-gray-400 dark:placeholder:text-gray-500 border-none rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-600 outline-none"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSend()}
                />
                <button
                    onClick={handleSend}
                    disabled={!query.trim() || loading}
                    className="h-10 w-10 bg-blue-600 text-white rounded-xl flex items-center justify-center hover:bg-blue-700 transition-all disabled:opacity-50 shadow-md shadow-blue-100 dark:shadow-none cursor-pointer flex-shrink-0"
                >
                    <Send className="h-4 w-4" />
                </button>
            </div>
        </div>
    );
};

export default AiTutor;
