import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
    return {
        name: "UniEd — Dual-Track Language Learning Academy",
        short_name: "UniEd",
        description:
            "Master spoken world languages and software engineering languages with native video tutorials, interactive practice labs, and real-time Gemini AI.",
        start_url: "/",
        display: "standalone",
        background_color: "#050609",
        theme_color: "#2563EB",
        icons: [
            {
                src: "/favicon.ico",
                sizes: "any",
                type: "image/x-icon",
            },
        ],
    };
}

