export const MOCK_COURSES = [
    {
        id: 1,
        name: "Mastering Next.js 15 & AI",
        description: "Learn how to build modern AI platforms from scratch using the latest Next.js 15 features and AI integrations.",
        category: "Development",
        level: "Advanced",
        price: 49,
        image: null,
        instructor: "Vansh Gupta",
        lessons: [
            { id: 1, title: "Introduction to Next.js 15", duration: "10:30", order: 1, videoUrl: "https://www.youtube.com/watch?v=utInDVvTbWg" },
            { id: 2, title: "Setting up Clerk Auth", duration: "15:45", order: 2, videoUrl: "https://www.youtube.com/watch?v=utInDVvTbWg" },
            { id: 3, title: "Drizzle ORM & Neon Postgres", duration: "20:20", order: 3, videoUrl: "https://www.youtube.com/watch?v=utInDVvTbWg" },
        ]
    },
    {
        id: 2,
        name: "UX/UI Design Fundamentals",
        description: "Design beautiful and highly functional user interfaces with modern design principles.",
        category: "Design",
        level: "Beginner",
        price: 0,
        image: null,
        instructor: "Sarah Design",
        lessons: [
            { id: 4, title: "What is UX/UI?", duration: "05:00", order: 1 },
            { id: 5, title: "Color Theory & Typography", duration: "12:00", order: 2 },
        ]
    },
];
