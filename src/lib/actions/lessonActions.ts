"use server";

import { db } from "@/lib/db";
import { Lesson, UserProgress } from "@/lib/schema";
import { requireCourseOwnerOrAdmin } from "@/lib/auth";
import { eq, and } from "drizzle-orm";
import { revalidatePath } from "next/cache";

export async function getLessonsByCourseId(courseId: number) {
    try {
        return await db.select().from(Lesson).where(eq(Lesson.courseId, courseId)).orderBy(Lesson.order);
    } catch (error) {
        console.error(`Error fetching lessons for course ${courseId}:`, error);
        return [];
    }
}

export async function getLessonById(id: number) {
    try {
        return await db.query.Lesson.findFirst({
            where: eq(Lesson.id, id),
        });
    } catch (error) {
        console.error(`Error fetching lesson ${id}:`, error);
        return null;
    }
}

export async function updateLessonProgress(userId: string, lessonId: number, completed: boolean) {
    try {
        const existing = await db.select().from(UserProgress).where(
            and(
                eq(UserProgress.userId, userId),
                eq(UserProgress.lessonId, lessonId)
            )
        );

        if (existing.length > 0) {
            await db.update(UserProgress)
                .set({ completed, completedAt: new Date() })
                .where(eq(UserProgress.id, existing[0].id));
        } else {
            await db.insert(UserProgress).values({
                userId,
                lessonId,
                completed,
            });
        }

        // Fetch lesson to get courseId for revalidation
        const lesson = await db.query.Lesson.findFirst({
            where: eq(Lesson.id, lessonId),
            columns: { courseId: true }
        });

        if (lesson) {
            revalidatePath(`/course/${lesson.courseId}/lesson/${lessonId}`);
            revalidatePath("/dashboard");
        }
    } catch (error) {
        console.error("Error updating lesson progress:", error);
        throw new Error("Failed to update progress");
    }
}

export async function getUserProgress(userId: string, courseId: number) {
    try {
        const progress = await db.query.UserProgress.findMany({
            where: eq(UserProgress.userId, userId),
            with: {
                lesson: {
                    columns: { id: true, courseId: true }
                }
            }
        });

        // Filter progress for the specific course
        return progress.filter(p => p.lesson.courseId === courseId);
    } catch (error) {
        console.error("Error fetching user progress:", error);
        return [];
    }
}

export async function getCourseProgressStats(userId: string, courseId: number) {
    try {
        const lessons = await db.select().from(Lesson).where(eq(Lesson.courseId, courseId));
        if (lessons.length === 0) return { completedCount: 0, totalCount: 0, percentage: 0 };

        const progress = await getUserProgress(userId, courseId);
        const completedCount = progress.filter(p => p.completed).length;
        const percentage = Math.round((completedCount / lessons.length) * 100);

        return {
            completedCount,
            totalCount: lessons.length,
            percentage,
        };
    } catch (error) {
        console.error("Error calculating course progress:", error);
        return { completedCount: 0, totalCount: 0, percentage: 0 };
    }
}

export async function createLesson(data: typeof Lesson.$inferInsert) {
    try {
        await requireCourseOwnerOrAdmin(data.courseId);
        const [newLesson] = await db.insert(Lesson).values(data).returning();
        revalidatePath(`/course/${data.courseId}`);
        return newLesson;
    } catch (error) {
        console.error("Error creating lesson:", error);
        throw new Error("Failed to create lesson");
    }
}

export async function updateLesson(id: number, data: Partial<typeof Lesson.$inferInsert>) {
    try {
        const existing = await db.query.Lesson.findFirst({
            where: eq(Lesson.id, id),
            columns: { courseId: true },
        });
        if (!existing) {
            throw new Error("Lesson not found");
        }
        await requireCourseOwnerOrAdmin(existing.courseId);

        const [updatedLesson] = await db.update(Lesson)
            .set(data)
            .where(eq(Lesson.id, id))
            .returning();

        if (updatedLesson) {
            revalidatePath(`/course/${updatedLesson.courseId}`);
        }
        revalidatePath("/admin");
        return updatedLesson;
    } catch (error) {
        console.error(`Error updating lesson ${id}:`, error);
        throw new Error("Failed to update lesson");
    }
}

export async function deleteLesson(id: number) {
    try {
        const lesson = await db.query.Lesson.findFirst({
            where: eq(Lesson.id, id),
            columns: { courseId: true },
        });
        if (!lesson) {
            throw new Error("Lesson not found");
        }
        await requireCourseOwnerOrAdmin(lesson.courseId);
        await db.delete(Lesson).where(eq(Lesson.id, id));
        revalidatePath(`/course/${lesson.courseId}`);
        revalidatePath("/admin");
    } catch (error) {
        console.error(`Error deleting lesson ${id}:`, error);
        throw new Error("Failed to delete lesson");
    }
}
