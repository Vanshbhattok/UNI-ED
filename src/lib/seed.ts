import { config } from "dotenv";
config({ path: ".env.local" });

import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema";

const sql = neon(process.env.DATABASE_URL!);
const db = drizzle(sql, { schema });

const LANGUAGE_COURSES = [
    // ==========================================
    // 🌍 WORLD LANGUAGES (Human Spoken Languages)
    // ==========================================
    {
        name: "Spanish for Beginners: ¡Hola Mundo!",
        description: "Immerse yourself in Spanish! Learn native pronunciation, essential everyday greetings, café ordering, and fundamental verb conjugations with native tutor video lessons.",
        category: "World Languages",
        level: "Beginner",
        price: 0,
        image: "https://images.unsplash.com/photo-1543783207-ec64e4d95325?auto=format&fit=crop&w=800&q=80",
        createdBy: "system",
        instructor: "Elena Ruiz (Madrid, Spain)",
        lessons: [
            {
                title: "The Spanish Alphabet, Vowels & Native Pronunciation",
                description: "Master the 5 clear Spanish vowels, the rolled 'rr', 'ñ', and phonetic sounds to speak with authentic Spanish pronunciation.",
                duration: "14:20",
                videoUrl: "https://www.youtube.com/watch?v=hsLYD1Jyf3A",
                order: 1,
            },
            {
                title: "Essential Greetings, Polite Phrases & Introductions",
                description: "Learn how to greet locals, introduce yourself, ask how someone is doing, and say polite farewells across Latin America and Spain.",
                duration: "18:15",
                videoUrl: "https://www.youtube.com/watch?v=AqfQQZVmTUw",
                order: 2,
            },
            {
                title: "Ordering at a Café & Common Restaurant Vocabulary",
                description: "Vocabulary for ordering tapas, coffee, asking for the bill (la cuenta), dietary preferences, and polite restaurant customs.",
                duration: "16:40",
                videoUrl: "https://www.youtube.com/watch?v=yG7k96rMhJQ",
                order: 3,
            },
            {
                title: "Mastering Ser vs. Estar & Present Tense Verbs",
                description: "Demystify the two verbs for 'to be' in Spanish and learn high-frequency regular verbs for daily activities.",
                duration: "21:05",
                videoUrl: "https://www.youtube.com/watch?v=X-7k7R3Ca9U",
                order: 4,
            },
        ],
    },
    {
        name: "Japanese Mastery: Hiragana & Daily Conversations",
        description: "Start your Japanese journey from zero. Master reading and writing all 46 Hiragana characters, honorifics, essential greetings, and navigating Tokyo.",
        category: "World Languages",
        level: "Beginner",
        price: 39,
        image: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=800&q=80",
        createdBy: "system",
        instructor: "Kenji Sato (Tokyo, Japan)",
        lessons: [
            {
                title: "Learn All 46 Hiragana Characters & Stroke Order",
                description: "Comprehensive visual guide to reading and pronouncing every Hiragana phonetic symbol from あ to ん.",
                duration: "24:10",
                videoUrl: "https://www.youtube.com/watch?v=6p9Il_j0zjc",
                order: 1,
            },
            {
                title: "Japanese Greetings, Bowing Etiquette & Daily Aisatsu",
                description: "Konnichiwa, Arigatou gozaimasu, and situational greetings: morning, evening, and respectful workplace manners.",
                duration: "15:30",
                videoUrl: "https://www.youtube.com/watch?v=-x6OIvYuhAA",
                order: 2,
            },
            {
                title: "Basic Japanese Sentence Structure: Subject + Object + Verb",
                description: "Understanding the SOV grammatical order and essential particles (は, を, に, で) to form your first complete Japanese sentences.",
                duration: "20:45",
                videoUrl: "https://www.youtube.com/watch?v=rGrBHiuPlT0",
                order: 3,
            },
        ],
    },
    {
        name: "French Essentials: From Bonjour to Fluent Dialogues",
        description: "Discover the beauty of French. Master tricky French nasal sounds, silent letters, everyday conversational dialogues, numbers, and travel phrases.",
        category: "World Languages",
        level: "Beginner",
        price: 29,
        image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80",
        createdBy: "system",
        instructor: "Camille Laurent (Paris, France)",
        lessons: [
            {
                title: "French Pronunciation Secrets & Silent Letters",
                description: "How to pronounce French vowels (u, ou, eu), liaisons, and silent endings with native French clarity.",
                duration: "16:50",
                videoUrl: "https://www.youtube.com/watch?v=7bjno3LPyfA",
                order: 1,
            },
            {
                title: "Essential French Greetings & Polite Conversational Phrases",
                description: "Learn 'Tu' vs 'Vous', formal introductions, asking for directions, and polite Parisian conversational norms.",
                duration: "17:20",
                videoUrl: "https://www.youtube.com/watch?v=hd0_GZHHWeE",
                order: 2,
            },
            {
                title: "French Numbers, Telling Time & Ordering at a Boulangerie",
                description: "Count from 1 to 100, ask for prices, order pastries, and navigate markets across France with ease.",
                duration: "19:00",
                videoUrl: "https://www.youtube.com/watch?v=RC5OkbIcTR8",
                order: 3,
            },
        ],
    },
    {
        name: "German from Scratch: A1 Pronunciation & Conversations",
        description: "Speak German with confidence. Master the German alphabet, umlauts (ä, ö, ü), grammatical genders (der, die, das), and real-life conversational dialogues.",
        category: "World Languages",
        level: "Beginner",
        price: 0,
        image: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=800&q=80",
        createdBy: "system",
        instructor: "Maximilian Weber (Berlin, Germany)",
        lessons: [
            {
                title: "The German Alphabet, Umlauts & Compound Consonants",
                description: "Learn how to pronounce ch, sch, sp, st, and the umlauts ä, ö, ü accurately.",
                duration: "15:40",
                videoUrl: "https://www.youtube.com/watch?v=A8Q1d1PRqkc",
                order: 1,
            },
            {
                title: "Greetings, Introducing Yourself & Making Friends in Germany",
                description: "Guten Tag, Wie geht's, and sharing your hobbies, profession, and country of origin.",
                duration: "18:30",
                videoUrl: "https://www.youtube.com/watch?v=LHFvuG0DUZA",
                order: 2,
            },
            {
                title: "Der, Die, Das: Conquering German Articles & Plurals",
                description: "Practical rules and memory tricks to identify noun genders and build natural German sentences.",
                duration: "22:15",
                videoUrl: "https://www.youtube.com/watch?v=IFsEX4ZY6bc",
                order: 3,
            },
        ],
    },
    {
        name: "Mandarin Chinese: Pinyin, Tones & First Sentences",
        description: "Unlock the world's most spoken native language. Master the four tonal inflections, Pinyin Romanization, basic stroke concepts, and daily survival dialogues.",
        category: "World Languages",
        level: "Beginner",
        price: 49,
        image: "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?auto=format&fit=crop&w=800&q=80",
        createdBy: "system",
        instructor: "Mei Ling (Beijing, China)",
        lessons: [
            {
                title: "Mastering the 4 Tones & Neutral Tone in Mandarin",
                description: "Why tone pitch matters, how to distinguish mā, má, mǎ, mà, and physical vocal techniques.",
                duration: "16:10",
                videoUrl: "https://www.youtube.com/watch?v=JWM-yTU4rJc",
                order: 1,
            },
            {
                title: "Pinyin Initials, Finals & Essential Greetings",
                description: "Nǐ hǎo, xièxie, and reading Romanized Chinese characters accurately.",
                duration: "19:25",
                videoUrl: "https://www.youtube.com/watch?v=RqyoUZ4A2ag",
                order: 2,
            },
            {
                title: "Numbers, Shopping & Asking 'How Much?' (Duōshǎo qián?)",
                description: "Chinese number hand signs (1 to 10), currency vocab, and negotiating politely at local markets.",
                duration: "21:50",
                videoUrl: "https://www.youtube.com/watch?v=1p_BQncyV2E",
                order: 3,
            },
        ],
    },

    // ==========================================
    // 💻 PROGRAMMING LANGUAGES (Software Coding)
    // ==========================================
    {
        name: "Modern JavaScript & TypeScript (ES2025+)",
        description: "Master modern web development languages: from ES6+ syntax, closures, event loop, and Promises to TypeScript static typing, interfaces, and generics.",
        category: "Programming Languages",
        level: "Intermediate",
        price: 49,
        image: "https://images.unsplash.com/photo-1579468118864-ddb89ea34e56?auto=format&fit=crop&w=800&q=80",
        createdBy: "system",
        instructor: "Sarah Code (Senior Frontend Architect)",
        lessons: [
            {
                title: "Modern JavaScript Fundamentals: Scope, Closures & Async/Await",
                description: "Deep dive into JS memory model, arrow functions, destructuring, and async control flows.",
                duration: "25:30",
                videoUrl: "https://www.youtube.com/watch?v=W6NZfCO5SIk",
                order: 1,
            },
            {
                title: "TypeScript Deep Dive: Types, Interfaces & Unions",
                description: "Adding static types to JavaScript, understanding type inference, literal types, and narrowing.",
                duration: "28:15",
                videoUrl: "https://www.youtube.com/watch?v=BwuLxPH8IDs",
                order: 2,
            },
            {
                title: "Generics, Utility Types & Production TypeScript Patterns",
                description: "Writing reusable, type-safe components, Record, Pick, Omit, and advanced conditional types.",
                duration: "32:00",
                videoUrl: "https://www.youtube.com/watch?v=d56mG7DezGs",
                order: 3,
            },
        ],
    },
    {
        name: "Java & Object-Oriented Enterprise Architecture",
        description: "The enterprise workhorse. Master Java syntax, JVM internals, Object-Oriented Design (OOP), Collections Framework, Streams API, and Spring Boot foundations.",
        category: "Programming Languages",
        level: "Beginner to Intermediate",
        price: 39,
        image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80",
        createdBy: "system",
        instructor: "Vansh Gupta (Software Engineer)",
        lessons: [
            {
                title: "Java Fundamentals, Data Types & JVM Architecture",
                description: "Understanding bytecode, JDK vs JRE vs JVM, primitive types, loops, and memory heap/stack.",
                duration: "26:40",
                videoUrl: "https://www.youtube.com/watch?v=A74TOX803D0",
                order: 1,
            },
            {
                title: "Object-Oriented Programming: Inheritance, Polymorphism & Abstraction",
                description: "Designing real-world classes, interfaces, abstract classes, encapsulation, and clean SOLID principles.",
                duration: "34:20",
                videoUrl: "https://www.youtube.com/watch?v=grEKMHGYyns",
                order: 2,
            },
            {
                title: "Java Collections Framework & Lambda Streams API",
                description: "Lists, Sets, Maps, functional programming with Java Streams, filters, maps, and collectors.",
                duration: "30:10",
                videoUrl: "https://www.youtube.com/watch?v=t1-YZ6bF-g0",
                order: 3,
            },
        ],
    },
    {
        name: "C & C++: Systems & Low-Level Memory Programming",
        description: "Understand how computers really work. Master pointers, manual memory allocation (malloc/free), references, RAII, C++ STL, and high-performance algorithms.",
        category: "Programming Languages",
        level: "Intermediate to Advanced",
        price: 59,
        image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80",
        createdBy: "system",
        instructor: "Dr. Robert Vance (Systems Engineer)",
        lessons: [
            {
                title: "C Pointers, Memory Addresses & Dynamic Allocation",
                description: "Demystifying pointers, dereferencing, pointer arithmetic, stack vs heap, and avoiding memory leaks.",
                duration: "35:00",
                videoUrl: "https://www.youtube.com/watch?v=zuegQmMdy8M",
                order: 1,
            },
            {
                title: "C++ Modern Features: Classes, Constructors & RAII",
                description: "Transitioning from C to C++, understanding resource acquisition is initialization, smart pointers (unique_ptr, shared_ptr).",
                duration: "38:40",
                videoUrl: "https://www.youtube.com/watch?v=18c3MTX0PK0",
                order: 2,
            },
            {
                title: "The Standard Template Library (STL): Vectors, Maps & Algorithms",
                description: "Harnessing vectors, unordered_maps, iterators, and high-speed C++ sorting and search algorithms.",
                duration: "31:15",
                videoUrl: "https://www.youtube.com/watch?v=okhdtEk1iKk",
                order: 3,
            },
        ],
    },
    {
        name: "C# & .NET Core: Enterprise & Full-Stack Development",
        description: "Build robust backend microservices, web apps, and enterprise systems using modern C# 12, .NET 8/9, LINQ queries, and ASP.NET Core Web APIs.",
        category: "Programming Languages",
        level: "Beginner to Intermediate",
        price: 45,
        image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
        createdBy: "system",
        instructor: "Michael Zhang (Cloud Solutions Architect)",
        lessons: [
            {
                title: "C# Language Syntax, Types & Object-Oriented Basics",
                description: "Variables, nullable reference types, classes, properties, pattern matching, and record types.",
                duration: "27:50",
                videoUrl: "https://www.youtube.com/watch?v=GhQdlIFylQ8",
                order: 1,
            },
            {
                title: "Mastering LINQ (Language Integrated Query) & Collections",
                description: "Writing expressive, declarative data transformation pipelines with LINQ extension methods.",
                duration: "24:30",
                videoUrl: "https://www.youtube.com/watch?v=2qF1PRT8oWM",
                order: 2,
            },
            {
                title: "Building RESTful Web APIs with ASP.NET Core & Dependency Injection",
                description: "Setting up controllers, dependency injection, middleware pipelines, and Entity Framework Core.",
                duration: "36:10",
                videoUrl: "https://www.youtube.com/watch?v=fmvcAzHpsk8",
                order: 3,
            },
        ],
    },
    {
        name: "Python Mastery: Scripting, Data & Automation",
        description: "The world's most versatile language. Master Python 3 syntax, list comprehensions, functional idioms, file handling, and real-world task automation.",
        category: "Programming Languages",
        level: "Beginner",
        price: 0,
        image: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?auto=format&fit=crop&w=800&q=80",
        createdBy: "system",
        instructor: "Alex Rivera (Pythonista & Educator)",
        lessons: [
            {
                title: "Python Syntax, Data Structures & Pythonic Idioms",
                description: "Variables, lists, dicts, sets, list comprehensions, and clean PEP-8 code styling.",
                duration: "22:15",
                videoUrl: "https://www.youtube.com/watch?v=kqtD5dpn9C8",
                order: 1,
            },
            {
                title: "Functions, Modules & Error Handling with Try/Except",
                description: "Writing reusable functions, *args and **kwargs, creating modules, and resilient exception handling.",
                duration: "25:40",
                videoUrl: "https://www.youtube.com/watch?v=rfscVS0vtbw",
                order: 2,
            },
            {
                title: "Real-World Task Automation & File System Scripting",
                description: "Automating spreadsheet processing, file renaming, web requests, and background CLI utilities.",
                duration: "29:00",
                videoUrl: "https://www.youtube.com/watch?v=8ext9G7xspg",
                order: 3,
            },
        ],
    },
    // 🇮🇹 Italian
    {
        name: "Italian for Beginners: Ciao Mondo!",
        description: "Fall in love with la bella lingua. Master Italian pronunciation, double consonants, essential greetings, café ordering, and present-tense verb conjugations with native video lessons.",
        category: "World Languages",
        level: "Beginner",
        price: 0,
        image: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=800&q=80",
        createdBy: "system",
        instructor: "Giulia Bianchi (Florence, Italy)",
        lessons: [
            {
                title: "Italian Alphabet, Double Consonants & Vowel Sounds",
                description: "Master the open and closed vowels, tricky double consonants (ll, rr, tt), and melodic Italian intonation.",
                duration: "15:30",
                videoUrl: "https://www.youtube.com/watch?v=B4aCxTWfHJI",
                order: 1,
            },
            {
                title: "Essential Italian Greetings & Polite Social Habits",
                description: "Ciao vs Buongiorno, formal vs informal address, introducing yourself, and Italian cheek-kiss etiquette.",
                duration: "17:10",
                videoUrl: "https://www.youtube.com/watch?v=OyyPS-2L0vE",
                order: 2,
            },
            {
                title: "Ordering Food & Espresso at an Italian Bar",
                description: "Vocabulary for ordering gelato, pizza, espresso, asking for the bill (il conto), and tipping customs.",
                duration: "18:00",
                videoUrl: "https://www.youtube.com/watch?v=WiSvFKfLiRQ",
                order: 3,
            },
            {
                title: "Everyday Italian Dialogues & Present Tense Verbs",
                description: "Learn high-frequency -are, -ere, -ire verb conjugations and practice real-life conversational scenarios.",
                duration: "20:30",
                videoUrl: "https://www.youtube.com/watch?v=hl4-mPKmY3w",
                order: 4,
            },
        ],
    },
    // 🇰🇷 Korean
    {
        name: "Korean from Zero: Hangul & Daily Conversations",
        description: "Start your K-journey! Master reading and writing all Hangul characters, Korean honorific levels, essential greetings, and navigating Seoul with confidence.",
        category: "World Languages",
        level: "Beginner",
        price: 35,
        image: "https://images.unsplash.com/photo-1538485399081-7191377e8241?auto=format&fit=crop&w=800&q=80",
        createdBy: "system",
        instructor: "Jimin Park (Seoul, South Korea)",
        lessons: [
            {
                title: "Learn All Hangul Characters & Stroke Order",
                description: "Comprehensive guide to reading and writing every consonant and vowel in the Korean Hangul alphabet.",
                duration: "25:00",
                videoUrl: "https://www.youtube.com/watch?v=uNDf0V06m0w",
                order: 1,
            },
            {
                title: "Korean Greetings, Honorific Levels & Daily Aisatsu",
                description: "Annyeonghaseyo, Gamsahamnida, and understanding formal vs casual speech levels (존댓말 vs 반말).",
                duration: "16:40",
                videoUrl: "https://www.youtube.com/watch?v=fInJQYwzeXw",
                order: 2,
            },
            {
                title: "Korean Sentence Building & Essential Particles",
                description: "Understanding the SOV word order and key particles (은/는, 이/가, 을/를) to construct natural sentences.",
                duration: "22:15",
                videoUrl: "https://www.youtube.com/watch?v=fCxLNRLntc0",
                order: 3,
            },
            {
                title: "Ordering Food in Seoul & Daily Survival Phrases",
                description: "Restaurant vocabulary, counting with native Korean numbers, and practical phrases for markets and transport.",
                duration: "19:00",
                videoUrl: "https://www.youtube.com/watch?v=ZBozSnrAKZA",
                order: 4,
            },
        ],
    },
];

async function seed() {
    console.log("🌱 Resetting and seeding UniEd Language Learning Platform...");

    // Remove old courses and cascades
    await db.delete(schema.Course);
    console.log("✓ Cleared previous courses");

    for (const courseData of LANGUAGE_COURSES) {
        const { lessons, ...courseFields } = courseData;
        const [insertedCourse] = await db.insert(schema.Course).values(courseFields).returning();
        console.log(`✓ Inserted [${insertedCourse.category}] ${insertedCourse.name} (ID: ${insertedCourse.id})`);

        for (const lesson of lessons) {
            await db.insert(schema.Lesson).values({
                ...lesson,
                courseId: insertedCourse.id,
            });
            console.log(`   + Lesson ${lesson.order}: ${lesson.title}`);
        }
    }

    console.log(`🎉 Successfully seeded ${LANGUAGE_COURSES.length} World & Programming Language courses!`);
    process.exit(0);
}

seed().catch((err) => {
    console.error("❌ Seed failed:", err);
    process.exit(1);
});
