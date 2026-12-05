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

