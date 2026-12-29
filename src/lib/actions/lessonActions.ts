"use server";

import { db } from "@/lib/db";
import { Lesson, LessonNote, UserProgress } from "@/lib/schema";
import { requireAuth, requireCourseOwnerOrAdmin } from "@/lib/auth";
import { LearningActivityStats } from "@/lib/types";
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

export async function getLessonNote(lessonId: number): Promise<string> {
    try {
        const userId = await requireAuth();
        const note = await db.query.LessonNote.findFirst({
            where: and(eq(LessonNote.userId, userId), eq(LessonNote.lessonId, lessonId)),
            columns: { content: true },
        });
        return note?.content || "";
    } catch (error) {
        console.error("Error fetching lesson note:", error);
        return "";
    }
}

export async function saveLessonNote(lessonId: number, content: string): Promise<{ success: boolean }> {
    try {
        const userId = await requireAuth();
        const existing = await db.query.LessonNote.findFirst({
            where: and(eq(LessonNote.userId, userId), eq(LessonNote.lessonId, lessonId)),
            columns: { id: true },
        });

        if (existing) {
            await db
                .update(LessonNote)
                .set({ content, updatedAt: new Date() })
                .where(eq(LessonNote.id, existing.id));
        } else {
            await db.insert(LessonNote).values({
                userId,
                lessonId,
                content,
                updatedAt: new Date(),
            });
        }

        return { success: true };
    } catch (error) {
        console.error("Error saving lesson note:", error);
        throw new Error("Failed to save note");
    }
}

export async function getLearningActivity(): Promise<LearningActivityStats> {
    const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const last7Days = Array.from({ length: 7 }, (_, i) => {
        const d = new Date(today);
        d.setDate(today.getDate() - (6 - i));
        const key = d.toISOString().slice(0, 10);
        return { date: key, label: dayNames[d.getDay()], count: 0 };
    });

    try {
        const userId = await requireAuth();
        const rows = await db
            .select({ completed: UserProgress.completed, completedAt: UserProgress.completedAt })
            .from(UserProgress)
            .where(eq(UserProgress.userId, userId));

        const completedRows = rows.filter((r) => r.completed && r.completedAt);
        const dayCounts = new Map<string, number>();
        for (const row of completedRows) {
            const key = new Date(row.completedAt!).toISOString().slice(0, 10);
            dayCounts.set(key, (dayCounts.get(key) || 0) + 1);
        }

        for (const day of last7Days) {
            day.count = dayCounts.get(day.date) || 0;
        }

        // Compute consecutive daily streak ending today or yesterday
        let streak = 0;
        const cursor = new Date(today);
        if (!dayCounts.has(cursor.toISOString().slice(0, 10))) {
            cursor.setDate(cursor.getDate() - 1);
        }
        while (dayCounts.has(cursor.toISOString().slice(0, 10))) {
            streak++;
            cursor.setDate(cursor.getDate() - 1);
        }

        return {
            streak,
            last7Days,
            totalCompleted: completedRows.length,
        };
    } catch (error) {
        console.error("Error computing learning activity:", error);
        return { streak: 0, last7Days, totalCompleted: 0 };
    }
}
