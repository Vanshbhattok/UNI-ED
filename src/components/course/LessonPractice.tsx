"use client";

import React, { useState, useMemo } from "react";
import { Volume2, CheckCircle2, XCircle, Sparkles, Copy, Check, RotateCcw, Loader2, Wand2 } from "lucide-react";
import { generateLessonPractice } from "@/lib/aiService";
import { GeneratedPracticeData } from "@/lib/types";
import { useToast } from "@/components/ui/Toast";

interface LessonPracticeProps {
    courseName: string;
    courseCategory: string;
    lessonTitle: string;
    lessonDescription?: string;
}

// ─── Language-specific practice data ───────────────────────────────────

interface VocabItem {
    phrase: string;
    pinyin: string; // pronunciation guide or pattern label
    meaning: string;
}

interface QuizQuestion {
    question: string;
    options: string[];
    correct: number;
    explanation: string;
}

// --- WORLD LANGUAGE VOCAB DATA ---
const worldLangVocab: Record<string, VocabItem[]> = {
    spanish: [
        { phrase: "¡Hola! ¿Cómo estás?", pinyin: "Oh-lah, Koh-moh ess-tahs?", meaning: "Hello! How are you?" },
        { phrase: "Mucho gusto en conocerte.", pinyin: "Moo-choh goos-toh en koh-noh-sehr-teh", meaning: "Pleased to meet you." },
        { phrase: "Una mesa para dos, por favor.", pinyin: "Oo-nah meh-sah pah-rah dohs, pohr fah-vohr", meaning: "A table for two, please." },
        { phrase: "¿Cuánto cuesta esto?", pinyin: "Kwahn-toh kwes-tah ehs-toh?", meaning: "How much does this cost?" },
    ],
    japanese: [
        { phrase: "こんにちは、元気ですか？", pinyin: "Konnichiwa, genki desu ka?", meaning: "Hello, how are you?" },
        { phrase: "すみません、トイレはどこですか？", pinyin: "Sumimasen, toire wa doko desu ka?", meaning: "Excuse me, where is the bathroom?" },
        { phrase: "お会計をお願いします。", pinyin: "Okaikei o onegai shimasu.", meaning: "The check, please." },
        { phrase: "日本語を勉強しています。", pinyin: "Nihongo o benkyou shite imasu.", meaning: "I am studying Japanese." },
    ],
    french: [
        { phrase: "Bonjour, comment allez-vous ?", pinyin: "Bohn-zhoor, koh-mohn tah-lay voo?", meaning: "Hello, how are you?" },
        { phrase: "Je voudrais un café, s'il vous plaît.", pinyin: "Zhuh voo-dreh uhn kah-fay, seel voo pleh", meaning: "I would like a coffee, please." },
        { phrase: "Enchanté(e) de faire votre connaissance.", pinyin: "Ohn-shahn-tay duh fehr voh-truh koh-neh-sahns", meaning: "Nice to meet you." },
        { phrase: "Où se trouve la gare ?", pinyin: "Oo suh troov lah gahr?", meaning: "Where is the train station?" },
    ],
    german: [
        { phrase: "Guten Tag, wie geht es Ihnen?", pinyin: "Goo-ten Tahg, vee gayt es Ee-nen?", meaning: "Good day, how are you?" },
        { phrase: "Ich möchte ein Bier bestellen.", pinyin: "Ikh merkh-tuh ine Beer beh-shtell-en", meaning: "I would like to order a beer." },
        { phrase: "Entschuldigung, wo ist der Bahnhof?", pinyin: "Ent-shool-dee-goong, voh ist dehr Bahn-hohf?", meaning: "Excuse me, where is the train station?" },
        { phrase: "Ich spreche ein bisschen Deutsch.", pinyin: "Ikh shpreh-khuh ine biss-khen Doytsh", meaning: "I speak a little German." },
    ],
    mandarin: [
        { phrase: "你好，你怎么样？", pinyin: "Nǐ hǎo, nǐ zěnme yàng?", meaning: "Hello, how are you?" },
        { phrase: "请问，洗手间在哪里？", pinyin: "Qǐng wèn, xǐshǒujiān zài nǎlǐ?", meaning: "Excuse me, where is the restroom?" },
        { phrase: "我想学中文。", pinyin: "Wǒ xiǎng xué zhōngwén.", meaning: "I want to learn Chinese." },
        { phrase: "这个多少钱？", pinyin: "Zhège duōshao qián?", meaning: "How much is this?" },
    ],
    italian: [
        { phrase: "Ciao, come stai?", pinyin: "Chow, koh-meh sty?", meaning: "Hi, how are you?" },
        { phrase: "Vorrei una pizza margherita, per favore.", pinyin: "Vohr-ray oo-nah peet-sah mar-geh-ree-tah, per fah-voh-reh", meaning: "I would like a margherita pizza, please." },
        { phrase: "Piacere di conoscerti.", pinyin: "Pee-ah-cheh-reh dee koh-noh-shehr-tee", meaning: "Nice to meet you." },
        { phrase: "Dove si trova il museo?", pinyin: "Doh-veh see troh-vah eel moo-zeh-oh?", meaning: "Where is the museum?" },
    ],
    korean: [
        { phrase: "안녕하세요, 어떻게 지내세요?", pinyin: "Annyeonghaseyo, eotteoke jinaeseyo?", meaning: "Hello, how are you?" },
        { phrase: "감사합니다.", pinyin: "Gamsahamnida.", meaning: "Thank you." },
        { phrase: "화장실이 어디에 있어요?", pinyin: "Hwajangsiri eodie isseoyo?", meaning: "Where is the restroom?" },
        { phrase: "한국어를 공부하고 있어요.", pinyin: "Hangugeoreul gongbuhago isseoyo.", meaning: "I am studying Korean." },
    ],
    portuguese: [
        { phrase: "Olá, como você está?", pinyin: "Oh-lah, koh-moo voh-seh ehs-tah?", meaning: "Hello, how are you?" },
        { phrase: "Muito prazer em conhecê-lo.", pinyin: "Mwee-too prah-zehr ehn koh-nyeh-seh-loh", meaning: "Nice to meet you." },
        { phrase: "Quanto custa isso?", pinyin: "Kwahn-too koos-tah ee-soo?", meaning: "How much does this cost?" },
        { phrase: "Eu estou aprendendo português.", pinyin: "Eh-oo ehs-toh ah-prehn-dehn-doo pohr-too-gesh", meaning: "I am learning Portuguese." },
    ],
    arabic: [
        { phrase: "مرحباً، كيف حالك؟", pinyin: "Marhaban, kayfa haluk?", meaning: "Hello, how are you?" },
        { phrase: "أين المطعم؟", pinyin: "Ayna al-mat'am?", meaning: "Where is the restaurant?" },
        { phrase: "شكراً جزيلاً.", pinyin: "Shukran jazeelan.", meaning: "Thank you very much." },
        { phrase: "أنا أتعلم العربية.", pinyin: "Ana ata'allam al-'arabiyyah.", meaning: "I am learning Arabic." },
    ],
    hindi: [
        { phrase: "नमस्ते, आप कैसे हैं?", pinyin: "Namaste, aap kaise hain?", meaning: "Hello, how are you?" },
        { phrase: "कृपया मदद कीजिए।", pinyin: "Kripaya madad kijiye.", meaning: "Please help." },
        { phrase: "यह कितने का है?", pinyin: "Yah kitne ka hai?", meaning: "How much is this?" },
        { phrase: "मैं हिंदी सीख रहा/रही हूँ।", pinyin: "Main Hindi seekh raha/rahi hoon.", meaning: "I am learning Hindi." },
    ],
};

// --- PROGRAMMING LANGUAGE CODE DATA ---
const codeLangVocab: Record<string, VocabItem[]> = {
    java: [
        { phrase: `public record User(String id, String email) {}`, pinyin: "Immutable Data Carrier (Java 16+)", meaning: "Concise Java record with auto equals, hashCode, and getters." },
        { phrase: `var list = List.of("alpha", "beta", "gamma");`, pinyin: "Immutable Collection Factory", meaning: "Creates an unmodifiable list with compile-time type inference." },
        { phrase: `stream.filter(x -> x > 0).map(String::valueOf).toList();`, pinyin: "Stream Pipeline", meaning: "Functional chain: filter → transform → collect to list." },
        { phrase: `Optional.ofNullable(user).map(User::email).orElse("N/A");`, pinyin: "Null-Safe Access", meaning: "Wraps a nullable value and applies a safe transformation chain." },
    ],
    "c++": [
        { phrase: `std::unique_ptr<Node> root = std::make_unique<Node>();`, pinyin: "RAII Smart Pointer", meaning: "Automatic memory reclamation without manual delete." },
        { phrase: `auto result = std::transform(v.begin(), v.end(), out.begin(), fn);`, pinyin: "STL Algorithm", meaning: "Applies a transformation function to every element in a range." },
        { phrase: `template<typename T> concept Addable = requires(T a, T b) { a + b; };`, pinyin: "C++20 Concept", meaning: "Constrains a template parameter to types that support addition." },
        { phrase: `auto task = std::async(std::launch::async, compute, data);`, pinyin: "Async Task Launch", meaning: "Starts a function asynchronously and returns a future." },
    ],
    python: [
        { phrase: `result = [x**2 for x in range(10) if x % 2 == 0]`, pinyin: "List Comprehension", meaning: "Creates a filtered, transformed list in a single expression." },
        { phrase: `async with aiohttp.ClientSession() as session:`, pinyin: "Async Context Manager", meaning: "Manages async HTTP connections with automatic cleanup." },
        { phrase: `@dataclass\nclass Point:\n    x: float\n    y: float`, pinyin: "Data Class Decorator", meaning: "Auto-generates __init__, __repr__, __eq__ from annotations." },
        { phrase: `from typing import TypeVar, Generic\nT = TypeVar('T')`, pinyin: "Generic Type Variable", meaning: "Enables parameterized types for type-safe generic code." },
    ],
    javascript: [
        { phrase: `const greet = (name) => \`Hello, \${name}\`;`, pinyin: "Arrow Function + Template Literal", meaning: "Concise function with string interpolation." },
        { phrase: `const { data, error } = await fetch(url).then(r => r.json());`, pinyin: "Destructured Async Fetch", meaning: "Awaits a network request and destructures the JSON response." },
        { phrase: `const unique = [...new Set(array)];`, pinyin: "Set Deduplication", meaning: "Removes duplicates by spreading a Set back into an array." },
        { phrase: `const proxy = new Proxy(target, { get: (obj, prop) => obj[prop] ?? 'default' });`, pinyin: "Proxy Handler", meaning: "Intercepts property access with custom logic and defaults." },
    ],
    typescript: [
        { phrase: `const greet = (name: string): string => \`Hello, \${name}\`;`, pinyin: "Type-Safe Arrow Function", meaning: "Defines an explicit return type and string parameter." },
        { phrase: `type Result<T> = { ok: true; data: T } | { ok: false; error: string };`, pinyin: "Discriminated Union", meaning: "Models success/error states with compile-time exhaustiveness." },
        { phrase: `function assert(cond: unknown): asserts cond { if (!cond) throw new Error(); }`, pinyin: "Assertion Function", meaning: "Narrows types in subsequent code after a runtime check." },
        { phrase: `type DeepPartial<T> = { [K in keyof T]?: DeepPartial<T[K]> };`, pinyin: "Recursive Mapped Type", meaning: "Makes every nested property optional recursively." },
    ],
    "c#": [
        { phrase: `var activeUsers = users.Where(u => u.IsActive).ToList();`, pinyin: "LINQ Query Filter", meaning: "Declarative filter expression on enumerable collections." },
        { phrase: `public record Person(string Name, int Age);`, pinyin: "Record Type (C# 9+)", meaning: "Immutable reference type with value-based equality." },
        { phrase: `await using var conn = new SqlConnection(connStr);`, pinyin: "Async Disposable", meaning: "Asynchronous resource cleanup with the using pattern." },
        { phrase: `string greeting = name switch { null => "Hello!", _ => $"Hi, {name}!" };`, pinyin: "Switch Expression", meaning: "Pattern matching with exhaustive value-returning branches." },
    ],
    ".net": [
        { phrase: `app.MapGet("/api/items", () => Results.Ok(items));`, pinyin: "Minimal API Endpoint", meaning: "Defines a lightweight HTTP GET route in ASP.NET Core." },
        { phrase: `builder.Services.AddScoped<IUserService, UserService>();`, pinyin: "DI Service Registration", meaning: "Registers a scoped service with the dependency injection container." },
        { phrase: `[HttpPost]\npublic async Task<IActionResult> Create([FromBody] CreateDto dto)`, pinyin: "Controller Action", meaning: "Handles POST requests with model binding from the request body." },
        { phrase: `var config = builder.Configuration.GetSection("App").Get<AppSettings>();`, pinyin: "Configuration Binding", meaning: "Binds appsettings.json section to a strongly-typed object." },
    ],
    rust: [
        { phrase: `let result: Result<i32, String> = Ok(42);`, pinyin: "Result Type", meaning: "Rust's error handling type for recoverable errors." },
        { phrase: `let nums: Vec<i32> = (0..10).filter(|x| x % 2 == 0).collect();`, pinyin: "Iterator Chain", meaning: "Lazy iterator with filter and collect into a vector." },
        { phrase: `impl Display for Point {\n    fn fmt(&self, f: &mut Formatter) -> fmt::Result { ... }\n}`, pinyin: "Trait Implementation", meaning: "Implements the Display trait for custom string formatting." },
        { phrase: `async fn fetch(url: &str) -> Result<String, reqwest::Error> { ... }`, pinyin: "Async Function", meaning: "Declares an async function returning a Result." },
    ],
};

// --- WORLD LANGUAGE QUIZ DATA ---
const worldLangQuiz: Record<string, QuizQuestion[]> = {
    spanish: [
        { question: "What is the formal way to say 'you' in Spanish?", options: ["Usted", "Tú", "Yo"], correct: 0, explanation: "'Usted' is the formal second-person pronoun, used with elders, strangers, and in professional settings." },
        { question: "What does 'por favor' mean?", options: ["Please", "Thank you", "Goodbye"], correct: 0, explanation: "'Por favor' literally translates to 'as a favor' and is the standard polite request term." },
        { question: "Which verb means 'to be' for temporary states?", options: ["Estar", "Ser", "Haber"], correct: 0, explanation: "'Estar' is used for temporary conditions/states, while 'Ser' is for permanent characteristics." },
    ],
    japanese: [
        { question: "What writing system is used for native Japanese words?", options: ["Hiragana", "Katakana", "Romaji"], correct: 0, explanation: "Hiragana represents native Japanese sounds and grammatical particles." },
        { question: "What does 'すみません' (Sumimasen) mean?", options: ["Excuse me / I'm sorry", "Thank you", "Hello"], correct: 0, explanation: "Sumimasen expresses both apology and polite attention-seeking." },
        { question: "What is the polite sentence-ending particle?", options: ["です (desu)", "だ (da)", "ね (ne)"], correct: 0, explanation: "'Desu' is the polite copula, essential for formal/neutral speech." },
    ],
    french: [
        { question: "What is the difference between 'tu' and 'vous'?", options: ["Tu is informal, vous is formal/plural", "They are interchangeable", "Tu is formal, vous is informal"], correct: 0, explanation: "'Tu' is used with friends/family; 'Vous' shows respect or addresses groups." },
        { question: "What does 's'il vous plaît' mean?", options: ["Please (formal)", "Thank you", "Goodbye"], correct: 0, explanation: "Literally 'if it pleases you,' the standard polite request phrase." },
        { question: "Which article means 'the' (masculine singular)?", options: ["Le", "La", "Les"], correct: 0, explanation: "'Le' is the masculine singular definite article." },
    ],
    german: [
        { question: "How many grammatical cases does German have?", options: ["Four", "Three", "Two"], correct: 0, explanation: "German has Nominativ, Akkusativ, Dativ, and Genitiv." },
        { question: "What does 'Entschuldigung' mean?", options: ["Excuse me / Sorry", "Thank you", "Please"], correct: 0, explanation: "A polite way to get attention or apologize." },
        { question: "Where does the verb go in a main clause?", options: ["Second position", "First position", "Last position"], correct: 0, explanation: "In German declarative sentences, the conjugated verb occupies the second position (V2 rule)." },
    ],
};

// --- PROGRAMMING LANGUAGE QUIZ DATA ---
const codeLangQuiz: Record<string, QuizQuestion[]> = {
    java: [
        { question: "What is the purpose of Java's Optional class?", options: ["To handle potentially null values safely", "To make code run faster", "To create arrays"], correct: 0, explanation: "Optional wraps values that might be null, forcing explicit handling of the absent case." },
        { question: "What does 'final' mean when applied to a variable?", options: ["The variable cannot be reassigned", "The variable is deleted", "The variable becomes global"], correct: 0, explanation: "A final variable can only be assigned once; for objects, the reference is fixed but contents may change." },
        { question: "Which Java feature enables functional-style programming?", options: ["Lambda expressions and Streams", "Goto statements", "Multiple inheritance of classes"], correct: 0, explanation: "Lambdas (since Java 8) and the Stream API enable declarative data processing pipelines." },
    ],
    "c++": [
        { question: "What does RAII stand for in C++?", options: ["Resource Acquisition Is Initialization", "Random Access Is Immediate", "Return After Integer Increment"], correct: 0, explanation: "RAII ties resource lifecycle to object scope, ensuring cleanup via destructors." },
        { question: "What is a smart pointer?", options: ["An object that manages dynamic memory automatically", "A regular C-style pointer", "A pointer to a function"], correct: 0, explanation: "Smart pointers (unique_ptr, shared_ptr) prevent memory leaks by auto-deleting owned objects." },
        { question: "What are C++20 Concepts used for?", options: ["Constraining template parameters", "Creating GUI windows", "File I/O operations"], correct: 0, explanation: "Concepts specify requirements on template arguments, improving error messages and documentation." },
    ],
    python: [
        { question: "What is a list comprehension?", options: ["A concise way to create lists with filtering", "A way to delete lists", "A sorting algorithm"], correct: 0, explanation: "List comprehensions combine loops and conditionals into a single expression like [x for x in items if cond]." },
        { question: "What does the @dataclass decorator do?", options: ["Auto-generates __init__, __repr__, and __eq__", "Makes the class abstract", "Encrypts class data"], correct: 0, explanation: "The @dataclass decorator auto-generates boilerplate methods from type-annotated class fields." },
        { question: "What is the GIL in Python?", options: ["Global Interpreter Lock preventing true thread parallelism", "A graphics library", "A garbage collector"], correct: 0, explanation: "The GIL ensures only one thread executes Python bytecode at a time, simplifying memory management." },
    ],
    javascript: [
        { question: "What is the difference between let and var?", options: ["let is block-scoped, var is function-scoped", "They are identical", "var is newer than let"], correct: 0, explanation: "let (ES6) has block scope; var is hoisted to function scope and can cause unexpected behavior." },
        { question: "What does async/await do?", options: ["Makes asynchronous code read like synchronous code", "Speeds up CPU calculations", "Creates web workers"], correct: 0, explanation: "Async/await is syntactic sugar over Promises, enabling sequential-looking async flows." },
        { question: "What is a closure?", options: ["A function that remembers its outer scope variables", "A way to close the browser", "A type of loop"], correct: 0, explanation: "Closures capture and retain access to variables from their enclosing lexical scope." },
    ],
    typescript: [
        { question: "What is a discriminated union in TypeScript?", options: ["A union type with a common literal property for narrowing", "A type that cannot be used", "A class hierarchy"], correct: 0, explanation: "Discriminated unions use a shared literal field (e.g., 'kind') for exhaustive type narrowing in switch/if." },
        { question: "What does the 'unknown' type represent?", options: ["A type-safe alternative to 'any' requiring type checks", "The same as 'any'", "An undefined variable"], correct: 0, explanation: "'unknown' accepts any value but requires narrowing before use, unlike 'any' which bypasses all checks." },
        { question: "What are mapped types used for?", options: ["Transforming properties of existing types", "Mapping arrays", "Geographic mapping"], correct: 0, explanation: "Mapped types iterate over keys of a type to create new types, like Partial<T> or Readonly<T>." },
    ],
    "c#": [
        { question: "What is LINQ in C#?", options: ["Language Integrated Query for declarative data operations", "A linking library", "A logging framework"], correct: 0, explanation: "LINQ provides SQL-like query syntax directly in C# for filtering, projecting, and aggregating data." },
        { question: "What is a record type in C# 9+?", options: ["An immutable reference type with value-based equality", "A database table", "A logging entry"], correct: 0, explanation: "Records auto-generate Equals, GetHashCode, and ToString based on property values." },
        { question: "What does 'async Task' return type indicate?", options: ["An asynchronous method returning no value", "A synchronous method", "A background thread"], correct: 0, explanation: "Task represents an async operation; Task<T> returns a value upon completion." },
    ],
};

// Fallback data for unrecognized languages
const defaultWorldVocab: VocabItem[] = [
    { phrase: "Hello, how are you?", pinyin: "Common greeting", meaning: "A universal polite greeting." },
    { phrase: "Thank you very much.", pinyin: "Gratitude expression", meaning: "Shows appreciation and politeness." },
    { phrase: "Where is the restroom?", pinyin: "Essential question", meaning: "Useful in any travel scenario." },
    { phrase: "I am learning this language.", pinyin: "Self-introduction", meaning: "Establishes your learning intent." },
];

const defaultCodeVocab: VocabItem[] = [
    { phrase: `const fn = (x) => x * 2;`, pinyin: "Arrow Function", meaning: "Concise function definition." },
    { phrase: `for (const item of items) { ... }`, pinyin: "For-of Loop", meaning: "Iterates over iterable collections." },
    { phrase: `try { ... } catch (err) { ... }`, pinyin: "Error Handling", meaning: "Catches and handles runtime exceptions." },
    { phrase: `import { Module } from './module';`, pinyin: "ES Module Import", meaning: "Imports named exports from another module." },
];

const defaultWorldQuiz: QuizQuestion[] = [
    { question: "What is the primary role of polite greetings in language learning?", options: ["They show social respect and match the relationship context", "They are only used in written correspondence", "There is no distinction between formal and informal speech"], correct: 0, explanation: "Politeness levels and formal address acknowledge respect and social context." },
    { question: "What is the best habit to build natural pronunciation?", options: ["Listening to native speakers and shadowing aloud", "Only reading silently without vocalizing", "Translating every word literally"], correct: 0, explanation: "Shadowing native speaker rhythm and vocalizing sounds trains muscle memory." },
    { question: "When ordering food, which approach is universally appreciated?", options: ["Using polite request phrases in the local language", "Pointing without greeting the staff", "Speaking louder in English"], correct: 0, explanation: "Using polite markers establishes courteous rapport with service staff." },
];

const defaultCodeQuiz: QuizQuestion[] = [
    { question: "Why are static types advantageous in production software?", options: ["They catch errors at compile time and provide IDE autocomplete", "They make the software run slower", "They prevent code from being tested"], correct: 0, explanation: "Type systems detect mismatched contracts before deployment, reducing runtime bugs." },
    { question: "What is the primary goal of modular functions?", options: ["To hide implementation details and isolate side-effects", "To duplicate code across files", "To make functions as long as possible"], correct: 0, explanation: "Modularity bundles data with behavior and prevents unauthorized state mutations." },
    { question: "What is important when dealing with async operations?", options: ["Properly awaiting tasks and managing resource cleanup", "Ignoring unhandled exceptions", "Hardcoding memory addresses"], correct: 0, explanation: "Handling async flows and deterministic deallocation prevents leaks and locks." },
];

// ─── Helpers ───────────────────────────────────────────────────────────

function detectLanguage(category: string, title: string, name: string): string {
    const combined = `${category} ${title} ${name}`.toLowerCase();
    const langs = [
        "spanish", "japanese", "french", "german", "mandarin", "chinese",
        "italian", "korean", "portuguese", "arabic", "hindi",
        "java", "c++", "cpp", "python", "javascript", "typescript",
        "c#", "csharp", ".net", "dotnet", "rust",
    ];
    for (const lang of langs) {
        if (combined.includes(lang)) {
            // Normalize aliases
            if (lang === "chinese") return "mandarin";
            if (lang === "cpp") return "c++";
            if (lang === "csharp") return "c#";
            if (lang === "dotnet") return ".net";
            return lang;
        }
    }
    return "";
}

function getSpeechLang(lang: string): string {
    const map: Record<string, string> = {
        spanish: "es-ES", japanese: "ja-JP", french: "fr-FR", german: "de-DE",
        mandarin: "zh-CN", italian: "it-IT", korean: "ko-KR",
        portuguese: "pt-BR", arabic: "ar-SA", hindi: "hi-IN",
    };
    return map[lang] || "en-US";
}

function getVocab(lang: string, isWorld: boolean): VocabItem[] {
    if (isWorld) return worldLangVocab[lang] || defaultWorldVocab;
    return codeLangVocab[lang] || defaultCodeVocab;
}

function getQuiz(lang: string, isWorld: boolean): QuizQuestion[] {
    if (isWorld) return worldLangQuiz[lang] || defaultWorldQuiz;
    return codeLangQuiz[lang] || defaultCodeQuiz;
}

// ─── Component ─────────────────────────────────────────────────────────

export default function LessonPractice({
    courseName,
    courseCategory,
    lessonTitle,
    lessonDescription = "",
}: LessonPracticeProps) {
    const toast = useToast();
    const isWorldLang = courseCategory?.toLowerCase().includes("world");
    const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
    const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
    const [showResults, setShowResults] = useState(false);
    const [aiPractice, setAiPractice] = useState<GeneratedPracticeData | null>(null);
    const [generating, setGenerating] = useState(false);

    const detectedLang = useMemo(
        () => detectLanguage(courseCategory, lessonTitle, courseName),
        [courseCategory, lessonTitle, courseName]
    );

    const speechLang = getSpeechLang(detectedLang);
    const defaultVocab = useMemo(() => getVocab(detectedLang, isWorldLang), [detectedLang, isWorldLang]);
    const defaultQuiz = useMemo(() => getQuiz(detectedLang, isWorldLang), [detectedLang, isWorldLang]);
    const vocabItems = aiPractice?.items || defaultVocab;
    const quizQuestions = aiPractice?.quiz || defaultQuiz;

    const handleGenerateAiPractice = async () => {
        setGenerating(true);
        try {
            const generated = await generateLessonPractice(
                courseName,
                courseCategory,
                lessonTitle,
                lessonDescription
            );
            if (generated) {
                setAiPractice(generated);
                setSelectedAnswers({});
                setShowResults(false);
                toast.success("Custom AI practice & quiz generated for this lesson!");
            } else {
                toast.info("Gemini unavailable — showing curated language practice.");
            }
        } catch {
            toast.error("Could not generate AI practice right now.");
        } finally {
            setGenerating(false);
        }
    };

    const handleSpeak = (text: string) => {
        if (typeof window !== "undefined" && "speechSynthesis" in window) {
            window.speechSynthesis.cancel();
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.lang = speechLang;
            utterance.rate = 0.9;
            window.speechSynthesis.speak(utterance);
        }
    };

    const handleCopy = (text: string, index: number) => {
        if (typeof navigator !== "undefined") {
            navigator.clipboard.writeText(text);
            setCopiedIndex(index);
            setTimeout(() => setCopiedIndex(null), 2000);
        }
    };

    const score = Object.entries(selectedAnswers).filter(
        ([qIdx, aIdx]) => quizQuestions[Number(qIdx)]?.correct === aIdx
    ).length;

    return (
        <div className="space-y-8">
            {/* Language badge & AI generator button */}
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                    {detectedLang && (
                        <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
                            {detectedLang} Practice
                        </span>
                    )}
                    {aiPractice?.isAiGenerated && (
                        <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                            Tailored by Gemini AI
                        </span>
                    )}
                </div>
                <button
                    onClick={handleGenerateAiPractice}
                    disabled={generating}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-colors cursor-pointer disabled:opacity-50"
                >
                    {generating ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Wand2 className="h-3.5 w-3.5" />}
                    {generating ? "Generating..." : "Generate AI Practice"}
                </button>
            </div>

            {/* Pronunciation & Core Phrases Section */}
            <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-xs">
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <h3 className="font-bold text-gray-900 dark:text-white text-base">
                            {isWorldLang ? "🗣️ Pronunciation & Key Vocabulary" : "💻 Key Syntax & Architectural Snippets"}
                        </h3>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                            {isWorldLang ? "Click the speaker to hear native phonetic speech." : "Copy idiomatic patterns for your editor."}
                        </p>
                    </div>
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400">
                        Interactive Practice
                    </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {vocabItems.map((item, idx) => (
                        <div
                            key={idx}
                            className="p-4 rounded-xl bg-gray-50 dark:bg-gray-800/60 border border-gray-100 dark:border-gray-800 flex flex-col justify-between gap-2 hover:border-blue-200 dark:hover:border-blue-900 transition-all"
                        >
                            <div className="flex items-start justify-between gap-2">
                                <span className="font-bold text-sm text-gray-900 dark:text-white font-mono break-all">
                                    {item.phrase}
                                </span>
                                {isWorldLang ? (
                                    <button
                                        onClick={() => handleSpeak(item.phrase)}
                                        className="h-7 w-7 rounded-lg bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 flex items-center justify-center hover:bg-blue-100 dark:hover:bg-blue-900 transition-colors flex-shrink-0 cursor-pointer"
                                        title="Listen to native speech"
                                    >
                                        <Volume2 className="h-4 w-4" />
                                    </button>
                                ) : (
                                    <button
                                        onClick={() => handleCopy(item.phrase, idx)}
                                        className="h-7 w-7 rounded-lg bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300 flex items-center justify-center hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors flex-shrink-0 cursor-pointer"
                                        title="Copy code"
                                    >
                                        {copiedIndex === idx ? <Check className="h-3.5 w-3.5 text-green-500" /> : <Copy className="h-3.5 w-3.5" />}
                                    </button>
                                )}
                            </div>
                            <div className="text-xs space-y-0.5">
                                <p className="text-blue-600 dark:text-blue-400 font-medium">{item.pinyin}</p>
                                <p className="text-gray-500 dark:text-gray-400">{item.meaning}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Knowledge Check Quiz Section */}
            <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-xs">
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                        <Sparkles className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                        <h3 className="font-bold text-gray-900 dark:text-white text-base">Knowledge Check & Quiz</h3>
                    </div>
                    {showResults && (
                        <div className="text-xs font-bold px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400">
                            Score: {score} / {quizQuestions.length} ({Math.round((score / quizQuestions.length) * 100)}%)
                        </div>
                    )}
                </div>

                <div className="space-y-5">
                    {quizQuestions.map((q, qIdx) => {
                        const selected = selectedAnswers[qIdx];
                        const isCorrect = selected === q.correct;

                        return (
                            <div key={qIdx} className="p-4 rounded-xl bg-gray-50 dark:bg-gray-800/40 border border-gray-100 dark:border-gray-800">
                                <p className="text-sm font-semibold text-gray-900 dark:text-white mb-3">
                                    {qIdx + 1}. {q.question}
                                </p>

                                <div className="space-y-2">
                                    {q.options.map((option, optIdx) => {
                                        const isThisSelected = selected === optIdx;
                                        let btnStyle = "border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300";

                                        if (showResults) {
                                            if (optIdx === q.correct) {
                                                btnStyle = "border-green-400 bg-green-50 dark:bg-green-950/60 text-green-800 dark:text-green-300";
                                            } else if (isThisSelected && !isCorrect) {
                                                btnStyle = "border-red-400 bg-red-50 dark:bg-red-950/60 text-red-800 dark:text-red-300";
                                            }
                                        } else if (isThisSelected) {
                                            btnStyle = "border-blue-600 bg-blue-50 dark:bg-blue-950/70 text-blue-700 dark:text-blue-300 font-semibold";
                                        }

                                        return (
                                            <button
                                                key={optIdx}
                                                disabled={showResults}
                                                onClick={() => setSelectedAnswers((prev) => ({ ...prev, [qIdx]: optIdx }))}
                                                className={`w-full text-left p-3 rounded-xl border text-xs transition-all cursor-pointer flex items-center justify-between ${btnStyle}`}
                                            >
                                                <span>{option}</span>
                                                {showResults && optIdx === q.correct && (
                                                    <CheckCircle2 className="h-4 w-4 text-green-600 flex-shrink-0" />
                                                )}
                                                {showResults && isThisSelected && !isCorrect && (
                                                    <XCircle className="h-4 w-4 text-red-600 flex-shrink-0" />
                                                )}
                                            </button>
                                        );
                                    })}
                                </div>

                                {showResults && (
                                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 pl-2 border-l-2 border-blue-400">
                                        💡 {q.explanation}
                                    </p>
                                )}
                            </div>
                        );
                    })}
                </div>

                <div className="flex items-center justify-end gap-3 mt-6">
                    {showResults ? (
                        <button
                            onClick={() => {
                                setSelectedAnswers({});
                                setShowResults(false);
                            }}
                            className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer"
                        >
                            <RotateCcw className="h-3.5 w-3.5" />
                            Retake Quiz
                        </button>
                    ) : (
                        <button
                            onClick={() => setShowResults(true)}
                            disabled={Object.keys(selectedAnswers).length < quizQuestions.length}
                            className="px-5 py-2.5 rounded-xl bg-blue-600 text-white text-xs font-bold hover:bg-blue-700 transition-all shadow-md shadow-blue-100 dark:shadow-none disabled:opacity-50 cursor-pointer"
                        >
                            Submit Answers
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}
