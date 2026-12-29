export interface LessonItem {
    id: number;
    courseId: number;
    title: string;
    description: string | null;
    videoUrl: string | null;
    duration: string | null;
    order: number;
}

export interface CourseItem {
    id: number;
    name: string;
    description: string;
    image: string | null;
    category: string;
    level: string;
    price: number | null;
    createdBy: string;
    instructor: string | null;
    createdAt?: Date | null;
    lessons?: LessonItem[];
    progress?: number;
    completedCount?: number;
    totalLessons?: number;
}

export interface UserProgressItem {
    id?: number;
    userId?: string;
    lessonId: number;
    completed: boolean | null;
}

export interface GeneratedLesson {
    title: string;
    description?: string;
    duration?: string;
    videoUrl?: string;
    videoSearchQuery?: string;
}

export interface GeneratedCourseOutline {
    name: string;
    description: string;
    category: string;
    level: string;
    image?: string;
    bannerSearchQuery?: string;
    lessons: GeneratedLesson[];
}

export interface PracticeItem {
    phrase: string;
    pinyin: string;
    meaning: string;
}

export interface PracticeQuizQuestion {
    question: string;
    options: string[];
    correct: number;
    explanation: string;
}

export interface GeneratedPracticeData {
    items: PracticeItem[];
    quiz: PracticeQuizQuestion[];
    isAiGenerated: boolean;
}

export interface LearningActivityDay {
    date: string;
    label: string;
    count: number;
}

export interface LearningActivityStats {
    streak: number;
    last7Days: LearningActivityDay[];
    totalCompleted: number;
}

