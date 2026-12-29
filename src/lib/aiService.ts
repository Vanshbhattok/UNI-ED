"use server";

import { GoogleGenerativeAI } from "@google/generative-ai";
import { GeneratedCourseOutline, GeneratedLesson, GeneratedPracticeData } from "./types";

function getGeminiModel() {
    const apiKey = process.env.GOOGLE_GENERATIVE_AI_API_KEY;
    if (!apiKey) return null;
    const genAI = new GoogleGenerativeAI(apiKey);
    return genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
}

interface MediaTemplate {
    image: string;
    videos: { title: string; url: string; duration: string }[];
}

const MEDIA_CATALOG: Record<string, MediaTemplate> = {
    spanish: {
        image: "https://images.unsplash.com/photo-1543783207-ec64e4d95325?auto=format&fit=crop&w=800&q=80",
        videos: [
            { title: "Spanish Alphabet & Pronunciation", url: "https://www.youtube.com/watch?v=hsLYD1Jyf3A", duration: "14:20" },
            { title: "Essential Spanish Greetings & Phrases", url: "https://www.youtube.com/watch?v=DAv_y3Z7n_8", duration: "18:15" },
            { title: "Ordering Food & Common Café Phrases", url: "https://www.youtube.com/watch?v=k8vskB_n4vE", duration: "16:40" },
            { title: "Ser vs. Estar & Present Tense Verbs", url: "https://www.youtube.com/watch?v=2n55k_lF3J4", duration: "21:05" },
        ],
    },
    japanese: {
        image: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=800&q=80",
        videos: [
            { title: "All 46 Hiragana Stroke Order & Sounds", url: "https://www.youtube.com/watch?v=6p9Il_j0zjc", duration: "24:10" },
            { title: "Japanese Greetings, Bowing & Aisatsu", url: "https://www.youtube.com/watch?v=2Oeq98c5M-w", duration: "15:30" },
            { title: "Japanese Sentence Structure (SOV)", url: "https://www.youtube.com/watch?v=rGrBHiuPlT0", duration: "20:45" },
            { title: "Katakana & Survival Travel Phrases", url: "https://www.youtube.com/watch?v=s6DKRgtVLGA", duration: "19:15" },
        ],
    },
    french: {
        image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80",
        videos: [
            { title: "French Pronunciation & Silent Letters", url: "https://www.youtube.com/watch?v=XW9Jj5U6Xbg", duration: "16:50" },
            { title: "Essential French Greetings & Politeness", url: "https://www.youtube.com/watch?v=fXpE1W3V4wM", duration: "17:20" },
            { title: "Numbers & Ordering at a Boulangerie", url: "https://www.youtube.com/watch?v=zIeZ_E2H1gU", duration: "19:00" },
            { title: "Conversational French Dialogues", url: "https://www.youtube.com/watch?v=DAv_y3Z7n_8", duration: "22:10" },
        ],
    },
    german: {
        image: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=800&q=80",
        videos: [
            { title: "The German Alphabet & Umlauts (ä, ö, ü)", url: "https://www.youtube.com/watch?v=kYJzX3i4G9s", duration: "15:40" },
            { title: "Greetings & Self-Introductions in Germany", url: "https://www.youtube.com/watch?v=6K_jJk3K8Yg", duration: "18:30" },
            { title: "Der, Die, Das: Conquering German Articles", url: "https://www.youtube.com/watch?v=cM03hQJk7dI", duration: "22:15" },
            { title: "Everyday German Dialogues & Directions", url: "https://www.youtube.com/watch?v=DAv_y3Z7n_8", duration: "17:50" },
        ],
    },
    mandarin: {
        image: "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?auto=format&fit=crop&w=800&q=80",
        videos: [
            { title: "Mastering the 4 Tones & Neutral Tone", url: "https://www.youtube.com/watch?v=b91t6o-2vL4", duration: "16:10" },
            { title: "Pinyin Initials, Finals & Daily Greetings", url: "https://www.youtube.com/watch?v=sU14z3_bX4o", duration: "19:25" },
            { title: "Numbers, Shopping & Asking How Much", url: "https://www.youtube.com/watch?v=vVjV2wLdM6I", duration: "21:50" },
            { title: "Conversational Chinese for Beginners", url: "https://www.youtube.com/watch?v=DAv_y3Z7n_8", duration: "18:40" },
        ],
    },
    italian: {
        image: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=800&q=80",
        videos: [
            { title: "Italian Alphabet, Double Consonants & Sounds", url: "https://www.youtube.com/watch?v=hsLYD1Jyf3A", duration: "15:30" },
            { title: "Essential Italian Greetings & Polite Social Habits", url: "https://www.youtube.com/watch?v=DAv_y3Z7n_8", duration: "17:10" },
            { title: "Ordering Food & Espresso at an Italian Bar", url: "https://www.youtube.com/watch?v=k8vskB_n4vE", duration: "18:00" },
            { title: "Everyday Italian Dialogues & Present Tense", url: "https://www.youtube.com/watch?v=2n55k_lF3J4", duration: "20:30" },
        ],
    },
    korean: {
        image: "https://images.unsplash.com/photo-1538485399081-7191377e8241?auto=format&fit=crop&w=800&q=80",
        videos: [
            { title: "Learn Hangul Alphabet & Pronunciation", url: "https://www.youtube.com/watch?v=6p9Il_j0zjc", duration: "25:00" },
            { title: "Essential Korean Greetings & Honorific Levels", url: "https://www.youtube.com/watch?v=2Oeq98c5M-w", duration: "16:40" },
            { title: "Korean Basic Sentence Building & Particles", url: "https://www.youtube.com/watch?v=rGrBHiuPlT0", duration: "22:15" },
            { title: "Ordering Food in Seoul & Daily Phrases", url: "https://www.youtube.com/watch?v=s6DKRgtVLGA", duration: "19:00" },
        ],
    },
    python: {
        image: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?auto=format&fit=crop&w=800&q=80",
        videos: [
            { title: "Python Syntax, Data Types & Idioms", url: "https://www.youtube.com/watch?v=kqtD5dpn9C8", duration: "22:15" },
            { title: "Functions, Control Flow & Modules", url: "https://www.youtube.com/watch?v=rfscVS0vtbw", duration: "25:40" },
            { title: "Real-World Task Automation Scripting", url: "https://www.youtube.com/watch?v=8ext9G7xspg", duration: "29:00" },
            { title: "Object-Oriented Python & Architecture", url: "https://www.youtube.com/watch?v=W6NZfCO5SIk", duration: "31:20" },
        ],
    },
    javascript: {
        image: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?auto=format&fit=crop&w=800&q=80",
        videos: [
            { title: "Scope, Closures & Modern ES6+ Features", url: "https://www.youtube.com/watch?v=W6NZfCO5SIk", duration: "25:30" },
            { title: "Async/Await, Promises & The Event Loop", url: "https://www.youtube.com/watch?v=BwuLxPH8IDs", duration: "28:15" },
            { title: "TypeScript Types, Interfaces & Unions", url: "https://www.youtube.com/watch?v=d56mG7DezGs", duration: "32:00" },
        ],
    },
    typescript: {
        image: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?auto=format&fit=crop&w=800&q=80",
        videos: [
            { title: "TypeScript Fundamentals & Type Annotations", url: "https://www.youtube.com/watch?v=BwuLxPH8IDs", duration: "28:15" },
            { title: "Generics, Utility Types & Production Patterns", url: "https://www.youtube.com/watch?v=d56mG7DezGs", duration: "32:00" },
            { title: "Advanced Type Narrowing & Fullstack Setup", url: "https://www.youtube.com/watch?v=W6NZfCO5SIk", duration: "26:40" },
        ],
    },
    java: {
        image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80",
        videos: [
            { title: "Java Fundamentals, Bytecode & JVM Internals", url: "https://www.youtube.com/watch?v=A74TOX803D0", duration: "26:40" },
            { title: "Object-Oriented Programming & SOLID Design", url: "https://www.youtube.com/watch?v=grEKMHGYyns", duration: "34:20" },
            { title: "Java Collections Framework & Lambda Streams API", url: "https://www.youtube.com/watch?v=t1-YZ6bF-g0", duration: "30:10" },
        ],
    },
    cpp: {
        image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80",
        videos: [
            { title: "C Pointers, Memory Allocation & Addresses", url: "https://www.youtube.com/watch?v=zuegQmMdy8M", duration: "35:00" },
            { title: "C++ Classes, References & RAII Patterns", url: "https://www.youtube.com/watch?v=18c3MTX0PK0", duration: "38:40" },
            { title: "The Standard Template Library (STL) & Algorithms", url: "https://www.youtube.com/watch?v=ltK-30mXq8A", duration: "31:15" },
        ],
    },
    csharp: {
        image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
        videos: [
            { title: "C# Syntax, Types & Modern Language Features", url: "https://www.youtube.com/watch?v=GhQdlIFylQ8", duration: "27:50" },
            { title: "Mastering LINQ (Language Integrated Query)", url: "https://www.youtube.com/watch?v=NwsO_t8o_6g", duration: "24:30" },
            { title: "Building REST Web APIs with ASP.NET Core", url: "https://www.youtube.com/watch?v=fmvcAzHpsk8", duration: "36:10" },
        ],
    },
    rust: {
        image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80",
        videos: [
            { title: "Rust Syntax, Cargo & Toolchain Setup", url: "https://www.youtube.com/watch?v=zuegQmMdy8M", duration: "28:00" },
            { title: "Ownership, Borrowing & Lifetimes in Rust", url: "https://www.youtube.com/watch?v=18c3MTX0PK0", duration: "35:40" },
            { title: "Building Fast, Memory-Safe Command Line Tools", url: "https://www.youtube.com/watch?v=ltK-30mXq8A", duration: "32:10" },
        ],
    },
    go: {
        image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80",
        videos: [
            { title: "Go (Golang) Language Fundamentals & Structs", url: "https://www.youtube.com/watch?v=W6NZfCO5SIk", duration: "24:30" },
            { title: "Concurrency with Goroutines & Channels", url: "https://www.youtube.com/watch?v=A74TOX803D0", duration: "29:15" },
            { title: "Building High-Throughput REST APIs in Go", url: "https://www.youtube.com/watch?v=fmvcAzHpsk8", duration: "33:00" },
        ],
    },
    devops: {
        image: "https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?auto=format&fit=crop&w=800&q=80",
        videos: [
            { title: "Docker & Containerization Fundamentals", url: "https://www.youtube.com/watch?v=3c-iBn73dDE", duration: "28:10" },
            { title: "Docker & Kubernetes Full Architecture", url: "https://www.youtube.com/watch?v=bhBSlnQcq2k", duration: "32:45" },
            { title: "Kubernetes Orchestration, Pods & Deployments", url: "https://www.youtube.com/watch?v=s_o8dwzRVTg", duration: "35:20" },
            { title: "Containerizing Production Apps with Kubernetes", url: "https://www.youtube.com/watch?v=X48VuDVv0do", duration: "30:00" },
        ],
    },
    cloud: {
        image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80",
        videos: [
            { title: "Cloud Architecture & Core Infrastructure Services", url: "https://www.youtube.com/watch?v=NhL9MCvJyaM", duration: "29:30" },
            { title: "Deploying & Scaling Production Apps in the Cloud", url: "https://www.youtube.com/watch?v=Go9GwXvNmd0", duration: "26:15" },
            { title: "Container Orchestration & Cloud-Native Workflows", url: "https://www.youtube.com/watch?v=bhBSlnQcq2k", duration: "31:00" },
        ],
    },
    sql: {
        image: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&w=800&q=80",
        videos: [
            { title: "SQL Fundamentals, Schema Design & CRUD", url: "https://www.youtube.com/watch?v=HXV3zeQKqGY", duration: "27:00" },
            { title: "Joins, Subqueries & Relational Modeling", url: "https://www.youtube.com/watch?v=p3qvj9hO_Bo", duration: "30:45" },
            { title: "Indexing & Database Query Optimization", url: "https://www.youtube.com/watch?v=HXV3zeQKqGY", duration: "24:20" },
        ],
    },
    react: {
        image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=800&q=80",
        videos: [
            { title: "React Components, State & Hooks", url: "https://www.youtube.com/watch?v=bMknfKXIFA8", duration: "28:40" },
            { title: "Context API, Routing & Custom Hooks", url: "https://www.youtube.com/watch?v=a_7Z7C_JCYo", duration: "32:10" },
            { title: "Type-Safe Frontend Patterns with TypeScript", url: "https://www.youtube.com/watch?v=BwuLxPH8IDs", duration: "26:30" },
        ],
    },
};

function resolveMediaForTopic(topic: string): MediaTemplate {
    const t = topic.toLowerCase();
    if (t.includes("spanish")) return MEDIA_CATALOG.spanish;
    if (t.includes("japan") || t.includes("hiragana") || t.includes("katakana")) return MEDIA_CATALOG.japanese;
    if (t.includes("french")) return MEDIA_CATALOG.french;
    if (t.includes("german")) return MEDIA_CATALOG.german;
    if (t.includes("mandarin") || t.includes("chinese")) return MEDIA_CATALOG.mandarin;
    if (t.includes("italian")) return MEDIA_CATALOG.italian;
    if (t.includes("korean") || t.includes("hangul")) return MEDIA_CATALOG.korean;
    if (t.includes("devops") || t.includes("docker") || t.includes("kubernetes") || t.includes("k8s") || t.includes("ci/cd") || t.includes("cicd") || t.includes("terraform") || t.includes("ansible") || t.includes("jenkins") || t.includes("linux") || t.includes("container")) return MEDIA_CATALOG.devops;
    if (t.includes("aws") || t.includes("azure") || t.includes("gcp") || t.includes("cloud")) return MEDIA_CATALOG.cloud;
    if (t.includes("sql") || t.includes("postgres") || t.includes("mysql") || t.includes("database")) return MEDIA_CATALOG.sql;
    if (t.includes("react") || t.includes("next") || t.includes("frontend")) return MEDIA_CATALOG.react;
    if (t.includes("python")) return MEDIA_CATALOG.python;
    if (t.includes("type") || t.includes("ts")) return MEDIA_CATALOG.typescript;
    if (t.includes("java") && !t.includes("script")) return MEDIA_CATALOG.java;
    if (t.includes("c++") || t.includes("c & c++") || t.includes("pointers") || t.includes("system")) return MEDIA_CATALOG.cpp;
    if (t.includes("c#") || t.includes(".net") || t.includes("c sharp")) return MEDIA_CATALOG.csharp;
    if (t.includes("rust")) return MEDIA_CATALOG.rust;
    if (t.includes("go") || t.includes("golang")) return MEDIA_CATALOG.go;
    if (t.includes("script") || t.includes("js") || t.includes("web")) return MEDIA_CATALOG.javascript;

    // Default template for world or programming languages
    const isSpoken = /spanish|french|german|japanese|chinese|mandarin|italian|korean|russian|arabic|hindi|portuguese|language|speak/i.test(t);
    return isSpoken ? MEDIA_CATALOG.spanish : MEDIA_CATALOG.devops;
}

interface ResolvedVideo {
    url: string;
    thumbnailUrl?: string;
}

/**
 * Searches YouTube in real time for a given tutorial query and verifies via oEmbed
 * that the video exists and is embeddable.
 */
async function searchLiveYouTubeVideo(query: string, excludeIds: Set<string>): Promise<ResolvedVideo | null> {
    try {
        const searchUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
        const res = await fetch(searchUrl, {
            headers: { "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)" },
            cache: "no-store",
        });
        if (!res.ok) return null;

        const html = await res.text();
        const candidateIds = [...new Set([...html.matchAll(/"videoId":"([a-zA-Z0-9_-]{11})"/g)].map((m) => m[1]))];

        for (const id of candidateIds.slice(0, 8)) {
            if (excludeIds.has(id)) continue;
            try {
                const oembedRes = await fetch(
                    `https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${id}&format=json`,
                    { cache: "no-store" }
                );
                if (oembedRes.ok) {
                    const data = (await oembedRes.json()) as { thumbnail_url?: string };
                    excludeIds.add(id);
                    return {
                        url: `https://www.youtube.com/watch?v=${id}`,
                        thumbnailUrl: data.thumbnail_url,
                    };
                }
            } catch {
                // try next candidate
            }
        }
    } catch (error) {
        console.warn("Live YouTube search failed, using fallback:", error);
    }
    return null;
}

/**
 * Searches Wikipedia pageimages in real time for a topic-relevant raster banner image,
 * falling back to the first verified YouTube tutorial thumbnail if needed.
 */
async function searchLiveBannerImage(query: string, ytThumbnailFallback?: string): Promise<string | null> {
    try {
        const wikiUrl = `https://en.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(query)}&gsrlimit=6&prop=pageimages&pithumbsize=1000&format=json`;
        const res = await fetch(wikiUrl, {
            headers: { "User-Agent": "UniEd/1.0" },
            cache: "no-store",
        });
        if (res.ok) {
            const json = (await res.json()) as {
                query?: { pages?: Record<string, { thumbnail?: { source?: string } }> };
            };
            const pages = Object.values(json.query?.pages || {});
            for (const page of pages) {
                const src = page.thumbnail?.source;
                if (src && /\.(jpe?g|png|webp)(\?.*)?$/i.test(src)) {
                    return src;
                }
            }
        }
    } catch (error) {
        console.warn("Live banner search failed:", error);
    }

    return ytThumbnailFallback || null;
}

export async function generateCourseOutline(topic: string) {
    const model = getGeminiModel();
    const isSpoken = /spanish|french|german|japanese|chinese|mandarin|italian|korean|russian|arabic|hindi|portuguese|language|speak/i.test(topic);

    let outline: GeneratedCourseOutline | null = null;

    if (model) {
        const prompt = `
            You are an expert curriculum designer for UniEd, a modern learning academy covering:
            - World Spoken Languages (Spanish, Japanese, French, German, Mandarin, etc.)
            - Programming Languages & Software Engineering (Python, Java, C++, TypeScript, etc.)
            - Tech, DevOps, Cloud, Data, and any other requested subject.

            Topic requested: "${topic}".
            Generate a comprehensive, structured course outline with a course name, description, category ("World Languages", "Programming Languages", or a concise 1-2 word category matching the topic such as "DevOps & Cloud"), level (Beginner, Intermediate, Advanced), a concise "bannerSearchQuery" (2-4 words describing a photo/topic for the course banner), and 4 structured lessons.
            For each lesson, also include a "videoSearchQuery" (a specific YouTube tutorial search query that matches that exact lesson).
            
            Format the output strictly as a JSON object:
            {
              "name": "Course Name",
              "description": "Course Description",
              "category": "Category Name",
              "level": "Beginner | Intermediate | Advanced",
              "bannerSearchQuery": "short visual topic query",
              "lessons": [
                {
                  "title": "Lesson 1 Title",
                  "description": "Lesson 1 Description",
                  "duration": "18:00",
                  "videoSearchQuery": "specific youtube tutorial query for lesson 1"
                }
              ]
            }
        `;

        try {
            const result = await model.generateContent(prompt);
            const response = await result.response;
            let text = response.text().trim();

            if (text.startsWith("```json")) {
                text = text.replace(/^```json\s*/, "").replace(/```$/, "").trim();
            } else if (text.startsWith("```")) {
                text = text.replace(/^```\s*/, "").replace(/```$/, "").trim();
            }

            const jsonMatch = text.match(/\{[\s\S]*\}/);
            if (jsonMatch) {
                outline = JSON.parse(jsonMatch[0]);
            }
        } catch (error) {
            console.error("Gemini API call failed, using fallback curriculum generation:", error);
        }
    }

    // If Gemini wasn't available or failed to respond, generate full curriculum
    if (!outline) {
        outline = {
            name: `${topic.trim()} Comprehensive Mastery`,
            description: isSpoken
                ? `An immersive language journey for ${topic}. Master native pronunciation, grammar foundations, vocabulary, and conversational fluency with video lessons.`
                : `A hands-on course for ${topic}. Master core concepts, practical workflows, architecture, and real-world implementation with video tutorials.`,
            category: isSpoken ? "World Languages" : "Programming Languages",
            level: "Beginner",
            bannerSearchQuery: topic.trim(),
            lessons: isSpoken
                ? [
                    {
                        title: `${topic} Phonetics, Alphabet & Native Pronunciation`,
                        description: `Master vowel sounds, tones, and core phonetic rules for authentic speech.`,
                        duration: "15:00",
                        videoSearchQuery: `${topic} alphabet pronunciation tutorial for beginners`,
                    },
                    {
                        title: `Essential Greetings & Daily Conversational Etiquette`,
                        description: `Practical phrases, polite vocabulary, and self-introductions for everyday situations.`,
                        duration: "18:30",
                        videoSearchQuery: `${topic} basic greetings conversation lesson`,
                    },
                    {
                        title: `Sentence Construction & Core Grammar Rules`,
                        description: `Word order, high-frequency verbs, and building confidence in basic conversations.`,
                        duration: "22:00",
                        videoSearchQuery: `${topic} grammar sentence structure tutorial`,
                    },
                    {
                        title: `Real-Life Conversational Dialogues & Fluency Practice`,
                        description: `Applying vocabulary in restaurant, travel, and social situations.`,
                        duration: "20:00",
                        videoSearchQuery: `${topic} daily dialogue listening practice`,
                    },
                ]
                : [
                    {
                        title: `Introduction to ${topic} Fundamentals & Setup`,
                        description: `Core concepts, tooling setup, and your first working workflow.`,
                        duration: "15:00",
                        videoSearchQuery: `${topic} full tutorial for beginners`,
                    },
                    {
                        title: `Core Patterns & Practical Workflows in ${topic}`,
                        description: `Building modular, maintainable workflows and real-world patterns.`,
                        duration: "20:00",
                        videoSearchQuery: `${topic} core concepts practical tutorial`,
                    },
                    {
                        title: `Architecture, Best Practices & Scalability`,
                        description: `Deep dive into structure, reliability, automation, and performance.`,
                        duration: "25:00",
                        videoSearchQuery: `${topic} architecture best practices tutorial`,
                    },
                    {
                        title: `Real-World Project & Production Implementation`,
                        description: `Putting it all together: building and deploying a complete production project.`,
                        duration: "28:00",
                        videoSearchQuery: `${topic} real world project deployment tutorial`,
                    },
                ],
        };
    }

    const fallbackMedia = resolveMediaForTopic(`${topic} ${outline.name || ""}`);
    const usedVideoIds = new Set<string>();
    let firstYtThumbnail: string | undefined;

    // Resolve live, verified YouTube tutorials for every lesson in real time
    if (outline.lessons && Array.isArray(outline.lessons)) {
        const resolvedLessons: GeneratedLesson[] = [];
        for (let index = 0; index < outline.lessons.length; index++) {
            const lesson = outline.lessons[index];
            const searchQuery = lesson.videoSearchQuery || `${topic} ${lesson.title} tutorial`;
            const liveVideo = await searchLiveYouTubeVideo(searchQuery, usedVideoIds);

            if (liveVideo?.thumbnailUrl && !firstYtThumbnail) {
                firstYtThumbnail = liveVideo.thumbnailUrl;
            }

            const lessonFallbackMedia = resolveMediaForTopic(`${lesson.title} ${topic}`);
            const fallbackVideo = lessonFallbackMedia.videos[index % lessonFallbackMedia.videos.length];

            resolvedLessons.push({
                ...lesson,
                videoUrl: liveVideo?.url || lesson.videoUrl || fallbackVideo.url,
                duration: lesson.duration || fallbackVideo.duration || "15:00",
            });
        }
        outline.lessons = resolvedLessons;
    }

    // Resolve a topic-relevant banner image in real time (Wikipedia raster image -> YouTube thumbnail -> fallback catalog)
    const liveBanner = await searchLiveBannerImage(
        outline.bannerSearchQuery || topic,
        firstYtThumbnail
    );
    outline.image = liveBanner || fallbackMedia.image;

    return outline;
}

export async function getAITutorResponse(lessonContext: string, userQuery: string) {
    const model = getGeminiModel();

    if (!model) {
        return `Hello! I am your UniEd AI Language Companion. For live interactive conversational practice, add \`GOOGLE_GENERATIVE_AI_API_KEY\` to your \`.env.local\`. In the meantime, regarding "${lessonContext.split("\n")[0]}": practice speaking the phrases aloud or testing the syntax in your editor!`;
    }

    const prompt = `
        You are an encouraging, friendly, and expert AI Language Tutor & Polyglot Companion for UniEd.
        UniEd teaches both World Spoken Languages (Spanish, Japanese, French, German, Mandarin, etc.) and Software Programming Languages (Python, Java, C, C++, C#, .NET, JavaScript, TypeScript).

        Current Lesson Context:
        "${lessonContext}"

        Student Question / Message:
        "${userQuery}"

        Guidelines:
        - If the lesson is a World Language: provide clear translations, pronunciation tips (phonetic approximations or romaji/pinyin if applicable), grammar explanations, cultural nuance, and encourage the student to practice speaking.
        - If the lesson is a Programming Language: provide clean code examples, syntax explanations, memory/compilation tips, and best practices.
        - Keep the tone encouraging, concise, structured, and easy to digest.
    `;

    try {
        const result = await model.generateContent(prompt);
        const response = await result.response;
        return response.text();
    } catch (error) {
        console.error("Error getting AI tutor response:", error);
        return "I'm having a brief connection hiccup. Please try asking your language question again!";
    }
}

/**
 * Generates lesson-specific practice phrases/code snippets and quiz questions
 * using Gemini 2.5 Flash. Returns null if Gemini is unavailable so the UI can
 * gracefully keep its local language dataset.
 */
export async function generateLessonPractice(
    courseName: string,
    courseCategory: string,
    lessonTitle: string,
    lessonDescription: string
): Promise<GeneratedPracticeData | null> {
    const model = getGeminiModel();
    if (!model) return null;

    const isWorld = courseCategory.toLowerCase().includes("world");

    const prompt = `
        You are an expert curriculum designer for UniEd Learning Academy.
        Course: "${courseName}"
        Category: "${courseCategory}"
        Lesson Title: "${lessonTitle}"
        Lesson Description: "${lessonDescription}"

        Generate targeted interactive practice specifically for this exact lesson.
        - Provide exactly 4 "items":
          ${isWorld
            ? `For a spoken language: real phrases in the target language ("phrase"), phonetic guide / romaji / pinyin ("pinyin"), and English translation ("meaning").`
            : `For a programming / engineering topic: concise, real code/CLI/config snippets ("phrase"), short concept label ("pinyin"), and one-sentence explanation ("meaning").`}
        - Provide exactly 3 multiple-choice "quiz" questions testing comprehension of this exact lesson. Each has "question", "options" (array of 3 concise choices), "correct" (0-based index 0..2), and "explanation".

        Return strictly valid JSON only (no markdown fences):
        {
          "items": [{ "phrase": "...", "pinyin": "...", "meaning": "..." }],
          "quiz": [{ "question": "...", "options": ["...", "...", "..."], "correct": 0, "explanation": "..." }]
        }
    `;

    try {
        const result = await model.generateContent(prompt);
        const response = await result.response;
        let text = response.text().trim();
        if (text.startsWith("```json")) {
            text = text.replace(/^```json\s*/, "").replace(/```$/, "").trim();
        } else if (text.startsWith("```")) {
            text = text.replace(/^```\s*/, "").replace(/```$/, "").trim();
        }
        const match = text.match(/\{[\s\S]*\}/);
        if (!match) return null;

        const parsed = JSON.parse(match[0]) as {
            items?: GeneratedPracticeData["items"];
            quiz?: GeneratedPracticeData["quiz"];
        };

        if (!Array.isArray(parsed.items) || !Array.isArray(parsed.quiz) || parsed.items.length === 0 || parsed.quiz.length === 0) {
            return null;
        }

        return {
            items: parsed.items.slice(0, 4),
            quiz: parsed.quiz.slice(0, 3).map((q) => ({
                ...q,
                correct: typeof q.correct === "number" && q.correct >= 0 && q.correct < q.options.length ? q.correct : 0,
            })),
            isAiGenerated: true,
        };
    } catch (error) {
        console.error("Failed to generate AI lesson practice:", error);
        return null;
    }
}



