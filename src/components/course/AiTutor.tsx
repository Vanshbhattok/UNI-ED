"use client";

import React, { useState, useRef } from "react";
import { Sparkles, Send, Loader2, Bot, User, Languages, Volume2, Mic, MicOff, Copy, Check } from "lucide-react";
import { getAITutorResponse } from "@/lib/aiService";

interface AiTutorProps {
    lessonTitle: string;
    lessonDescription: string;
}

interface SpeechRecognitionInstance {
    lang: string;
    interimResults: boolean;
    maxAlternatives: number;
    onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
    onerror: (() => void) | null;
    onend: (() => void) | null;
    start: () => void;
    stop: () => void;
}

function FormattedMessage({ content }: { content: string }) {
    const [copiedIdx, setCopiedIdx] = useState<number | null>(null);
    const segments = content.split(/(```[\s\S]*?```)/g);

    const handleCopy = (code: string, idx: number) => {
        if (typeof navigator !== "undefined") {
            navigator.clipboard.writeText(code);
            setCopiedIdx(idx);
            setTimeout(() => setCopiedIdx(null), 1800);
        }
    };

    return (
        <div className="space-y-2 text-sm leading-relaxed">
            {segments.map((seg, idx) => {
                if (seg.startsWith("```") && seg.endsWith("```")) {
                    const inner = seg.slice(3, -3).replace(/^[a-zA-Z0-9_+-]*\n/, "");
                    return (
                        <div key={idx} className="relative rounded-xl bg-slate-950 text-slate-100 p-3 font-mono text-xs overflow-x-auto border border-white/10">
                            <button
                                onClick={() => handleCopy(inner.trim(), idx)}
                                className="absolute top-2 right-2 p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-slate-300 cursor-pointer transition-colors"
                                title="Copy code"
                            >
                                {copiedIdx === idx ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                            </button>
                            <pre className="pr-8 whitespace-pre-wrap break-words">{inner.trim()}</pre>
                        </div>
                    );
                }

                return (
                    <p key={idx} className="whitespace-pre-line">
                        {seg.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).map((part, pIdx) => {
                            if (part.startsWith("**") && part.endsWith("**")) {
                                return <strong key={pIdx} className="font-semibold">{part.slice(2, -2)}</strong>;
                            }
                            if (part.startsWith("`") && part.endsWith("`")) {
                                return (
                                    <code key={pIdx} className="px-1.5 py-0.5 rounded bg-black/[0.06] dark:bg-white/[0.1] font-mono text-xs">
                                        {part.slice(1, -1)}
                                    </code>
                                );
                            }
                            return <React.Fragment key={pIdx}>{part}</React.Fragment>;
                        })}
                    </p>
                );
            })}
        </div>
    );
}

const AiTutor = ({ lessonTitle, lessonDescription }: AiTutorProps) => {
    const [query, setQuery] = useState("");
    const [messages, setMessages] = useState<{ role: "ai" | "user"; content: string }[]>([]);
    const [loading, setLoading] = useState(false);
    const [listening, setListening] = useState(false);
    const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);

    const handleSend = async (customQuery?: string) => {
        const text = (customQuery ?? query).trim();
        if (!text) return;

        setMessages((prev) => [...prev, { role: "user", content: text }]);
        if (!customQuery) setQuery("");
        setLoading(true);

        try {
            const context = `Lesson: ${lessonTitle}\nDescription: ${lessonDescription}`;
            const response = await getAITutorResponse(context, text);
            setMessages((prev) => [...prev, { role: "ai", content: response }]);
        } catch {
            setMessages((prev) => [...prev, { role: "ai", content: "Sorry, I'm having trouble responding right now." }]);
        } finally {
            setLoading(false);
        }
    };

    const handleSpeak = (text: string) => {
        if (typeof window !== "undefined" && "speechSynthesis" in window) {
            window.speechSynthesis.cancel();
            const clean = text.replace(/```[\s\S]*?```/g, "code snippet").replace(/[*`]/g, "");
            const utterance = new SpeechSynthesisUtterance(clean);
            utterance.rate = 0.95;
            window.speechSynthesis.speak(utterance);
        }
    };

    const toggleVoiceInput = () => {
        if (typeof window === "undefined") return;
        const win = window as unknown as {
            SpeechRecognition?: new () => SpeechRecognitionInstance;
            webkitSpeechRecognition?: new () => SpeechRecognitionInstance;
        };
        const SpeechRec = win.SpeechRecognition || win.webkitSpeechRecognition;
        if (!SpeechRec) return;

        if (listening && recognitionRef.current) {
            recognitionRef.current.stop();
            setListening(false);
            return;
        }

        const recognition = new SpeechRec();
        recognition.lang = "en-US";
        recognition.interimResults = false;
        recognition.maxAlternatives = 1;
        recognition.onresult = (event) => {
            const transcript = event.results?.[0]?.[0]?.transcript;
            if (transcript) {
                setQuery((prev) => (prev ? `${prev} ${transcript}` : transcript));
            }
        };
        recognition.onerror = () => setListening(false);
        recognition.onend = () => setListening(false);
        recognitionRef.current = recognition;
        setListening(true);
        recognition.start();
    };

    return (
        <div className="bg-white dark:bg-[#0D1017] rounded-2xl border border-black/[0.06] dark:border-white/[0.08] shadow-xl dark:shadow-none flex flex-col h-[620px] overflow-hidden transition-colors">
            <div className="p-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="h-8 w-8 bg-white/20 rounded-xl flex items-center justify-center">
                        <Languages className="h-4 w-4" />
                    </div>
                    <div>
                        <h3 className="font-semibold text-sm">AI Polyglot Tutor</h3>
                        <p className="text-[10px] text-blue-100">Code, phonetics &amp; voice practice</p>
                    </div>
                </div>
                <div className="flex items-center gap-1 bg-white/15 px-2.5 py-0.5 rounded-full text-[10px] font-semibold">
                    <Sparkles className="h-3 w-3" />
                    <span>Gemini</span>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50/60 dark:bg-[#080A0F]">
                {messages.length === 0 && (
                    <div className="flex flex-col items-center justify-center h-full text-center p-6 text-gray-400 dark:text-gray-500">
                        <Bot className="h-11 w-11 mb-3 opacity-30" />
                        <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">
                            ¡Hola! こんにちは! Bonjour!
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400 max-w-xs mb-4">
                            Ask for translations, pronunciation breakdowns, grammar tips, or code syntax explanations.
                        </p>
                        <div className="flex flex-wrap gap-1.5 justify-center">
                            {["Summarize this lesson", "Give me a quick example"].map((prompt) => (
                                <button
                                    key={prompt}
                                    onClick={() => handleSend(prompt)}
                                    className="text-[11px] font-medium px-3 py-1.5 rounded-full bg-white dark:bg-white/[0.06] border border-black/[0.06] dark:border-white/[0.08] text-gray-600 dark:text-gray-300 hover:border-blue-400 hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer transition-colors"
                                >
                                    {prompt}
                                </button>
                            ))}
                        </div>
                    </div>
                )}
                {messages.map((msg, i) => (
                    <div key={i} className={`flex gap-2.5 ${msg.role === "user" ? "flex-row-reverse" : ""}`}>
                        <div className={`h-8 w-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                            msg.role === "user"
                                ? "bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400"
                                : "bg-white dark:bg-gray-800 border border-black/[0.06] dark:border-white/[0.08] text-gray-500 dark:text-gray-300"
                        }`}>
                            {msg.role === "user" ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                        </div>
                        <div className="max-w-[85%] space-y-1">
                            <div className={`p-3.5 rounded-2xl ${
                                msg.role === "user"
                                    ? "bg-blue-600 text-white rounded-tr-none shadow-xs text-sm"
                                    : "bg-white dark:bg-gray-800/90 border border-black/[0.05] dark:border-white/[0.08] shadow-xs rounded-tl-none text-gray-800 dark:text-gray-200"
                            }`}>
                                {msg.role === "ai" ? <FormattedMessage content={msg.content} /> : msg.content}
                            </div>
                            {msg.role === "ai" && (
                                <button
                                    onClick={() => handleSpeak(msg.content)}
                                    className="inline-flex items-center gap-1 text-[10px] font-medium text-gray-400 hover:text-blue-500 px-1 cursor-pointer transition-colors"
                                    title="Read reply aloud"
                                >
                                    <Volume2 className="h-3 w-3" />
                                    Listen
                                </button>
                            )}
                        </div>
                    </div>
                ))}
                {loading && (
                    <div className="flex gap-2.5">
                        <div className="h-8 w-8 rounded-full bg-white dark:bg-gray-800 border border-black/[0.06] dark:border-white/[0.08] flex items-center justify-center">
                            <Bot className="h-4 w-4 text-gray-400" />
                        </div>
                        <div className="bg-white dark:bg-gray-800 border border-black/[0.05] dark:border-white/[0.08] p-3 rounded-2xl rounded-tl-none">
                            <Loader2 className="h-4 w-4 text-blue-600 dark:text-blue-400 animate-spin" />
                        </div>
                    </div>
                )}
            </div>

            <div className="p-3 bg-white dark:bg-[#0D1017] border-t border-black/[0.06] dark:border-white/[0.08] flex gap-2">
                <button
                    type="button"
                    onClick={toggleVoiceInput}
                    className={`h-10 w-10 rounded-xl flex items-center justify-center transition-colors cursor-pointer flex-shrink-0 border ${
                        listening
                            ? "bg-red-500/15 text-red-500 border-red-500/30 animate-pulse"
                            : "bg-gray-100 dark:bg-white/[0.06] text-gray-500 dark:text-gray-400 border-transparent hover:text-blue-600 dark:hover:text-blue-400"
                    }`}
                    title={listening ? "Stop listening" : "Voice input"}
                >
                    {listening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                </button>
                <input
                    type="text"
                    placeholder={listening ? "Listening..." : "Ask a question..."}
                    className="flex-1 bg-gray-100 dark:bg-white/[0.06] text-gray-900 dark:text-gray-100 placeholder:text-gray-400 dark:placeholder:text-gray-500 border-none rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-600 outline-none"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSend()}
                />
                <button
                    onClick={() => handleSend()}
                    disabled={!query.trim() || loading}
                    className="h-10 w-10 bg-blue-600 text-white rounded-xl flex items-center justify-center hover:bg-blue-500 transition-colors disabled:opacity-50 cursor-pointer flex-shrink-0"
                    title="Send message"
                >
                    <Send className="h-4 w-4" />
                </button>
            </div>
        </div>
    );
};

export default AiTutor;
