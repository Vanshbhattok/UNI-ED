"use client";

import React from "react";
import { VideoOff } from "lucide-react";

interface VideoPlayerProps {
    videoUrl?: string | null;
    title: string;
}

function getYouTubeEmbedUrl(url: string): string | null {
    try {
        const parsed = new URL(url);
        if (parsed.hostname.includes("youtube.com")) {
            const v = parsed.searchParams.get("v");
            if (v) return `https://www.youtube.com/embed/${v}?autoplay=0&rel=0`;
            if (parsed.pathname.startsWith("/embed/")) return url;
        }
        if (parsed.hostname === "youtu.be") {
            const id = parsed.pathname.slice(1);
            if (id) return `https://www.youtube.com/embed/${id}?autoplay=0&rel=0`;
        }
    } catch {
        return null;
    }
    return null;
}

export default function VideoPlayer({ videoUrl, title }: VideoPlayerProps) {
    if (!videoUrl) {
        return (
            <div className="aspect-video bg-gray-900 rounded-2xl flex flex-col items-center justify-center text-gray-400 border border-gray-800 shadow-xl p-6 text-center">
                <VideoOff className="h-12 w-12 mb-3 text-gray-600" />
                <h4 className="font-semibold text-gray-300">No Video Available</h4>
                <p className="text-sm text-gray-500 mt-1 max-w-sm">
                    This lesson is reading-based or does not have a video attached yet.
                </p>
            </div>
        );
    }

    const embedUrl = getYouTubeEmbedUrl(videoUrl);

    if (embedUrl) {
        return (
            <div className="aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl border border-gray-800 relative">
                <iframe
                    src={embedUrl}
                    title={title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className="w-full h-full border-0"
                />
            </div>
        );
    }

    // Direct MP4 / WebM video file
    return (
        <div className="aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl border border-gray-800 relative">
            <video
                controls
                src={videoUrl}
                className="w-full h-full object-contain"
            >
                Your browser does not support the video tag.
            </video>
        </div>
    );
}

