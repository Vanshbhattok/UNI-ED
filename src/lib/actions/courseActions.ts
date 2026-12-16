"use server";

import { db } from "@/lib/db";
import { Course, Enrollment, UserProgress } from "@/lib/schema";
import { isAdminUser, requireAuth, requireCourseOwnerOrAdmin } from "@/lib/auth";
import { auth } from "@clerk/nextjs/server";
import { eq, and, ilike, or } from "drizzle-orm";
import { revalidatePath } from "next/cache";

async function getCourseVisibilityFilter() {
    const { userId } = await auth();
    if (!userId) {
        return eq(Course.createdBy, "system");
    }
    return or(eq(Course.createdBy, "system"), eq(Course.createdBy, userId));
}

export async function getAllCourses() {
    try {
        const visibility = await getCourseVisibilityFilter();
        return visibility
            ? await db.select().from(Course).where(visibility)
            : await db.select().from(Course);
    } catch (error) {
        console.error("Error fetching courses:", error);
        return [];
    }
}

export async function getManageableCourses() {
    try {
        const userId = await requireAuth();
        const isAdmin = isAdminUser(userId);
        const courses = isAdmin
            ? await db.select().from(Course)
            : await db.select().from(Course).where(eq(Course.createdBy, userId));
        return { courses, isAdmin };
    } catch (error) {
        console.error("Error fetching manageable courses:", error);
        return { courses: [], isAdmin: false };
    }
}

export async function searchCourses(query: string) {
    try {
        const visibility = await getCourseVisibilityFilter();
        if (!query.trim()) {
            return visibility
                ? await db.select().from(Course).where(visibility)
                : await db.select().from(Course);
        }
        const term = `%${query.trim()}%`;
        const searchCondition = or(
            ilike(Course.name, term),
            ilike(Course.description, term),
            ilike(Course.category, term),
            ilike(Course.instructor, term)
        );
        return await db.select().from(Course).where(
            visibility ? and(visibility, searchCondition) : searchCondition
        );
    } catch (error) {
        console.error("Error searching courses:", error);
        return [];
    }
}

export async function isUserEnrolled(userId: string, courseId: number) {
    try {
        const enrollment = await db.query.Enrollment.findFirst({
            where: and(
                eq(Enrollment.userId, userId),
                eq(Enrollment.courseId, courseId)
            ),
        });
        return !!enrollment;
    } catch (error) {
        console.error("Error checking enrollment status:", error);
        return false;
    }
}

export async function getCourseById(id: number) {
    try {
        const course = await db.query.Course.findFirst({
            where: eq(Course.id, id),
            with: {
                lessons: {
                    orderBy: (lessons, { asc }) => [asc(lessons.order)],
                },
            },
        });
        if (!course) return null;

        if (course.createdBy !== "system") {
            const { userId } = await auth();
            if (!userId || (course.createdBy !== userId && !isAdminUser(userId))) {
                return null;
            }
        }
        return course;
    } catch (error) {
        console.error(`Error fetching course ${id}:`, error);
        return null;
    }
}

export async function createCourse(data: {
    name: string;
    description: string;
    category: string;
    level: string;
    price?: number;
    createdBy: string;
    instructor?: string;
    image?: string;
}) {
    try {
        const userId = await requireAuth();
        const values = {
            name: data.name,
            description: data.description,
            category: data.category,
            level: data.level,
            price: data.price || 0,
            createdBy: userId,
            instructor: data.instructor || "UniED Learning Academy",
            image: data.image,
        };

        let newCourse;
        try {
            [newCourse] = await db.insert(Course).values(values).returning();
        } catch {
            // Retry once on transient Neon serverless HTTP/DNS hiccup
            [newCourse] = await db.insert(Course).values(values).returning();
        }

        revalidatePath("/admin");
        revalidatePath("/browse");
        return newCourse;
    } catch (error) {
        console.error("Error creating course:", error);
        throw new Error(error instanceof Error ? error.message : "Failed to create course");
    }
}

export async function updateCourse(id: number, data: Partial<typeof Course.$inferInsert>) {
    try {
        await requireCourseOwnerOrAdmin(id);
        const [updatedCourse] = await db.update(Course)
            .set(data)
            .where(eq(Course.id, id))
            .returning();

        revalidatePath("/admin");
        revalidatePath(`/course/${id}`);
        return updatedCourse;
    } catch (error) {
        console.error(`Error updating course ${id}:`, error);
        throw new Error("Failed to update course");
    }
}

export async function deleteCourse(id: number) {
    try {
        await requireCourseOwnerOrAdmin(id);
        await db.delete(Course).where(eq(Course.id, id));
        revalidatePath("/admin");
        revalidatePath("/browse");
    } catch (error) {
        console.error(`Error deleting course ${id}:`, error);
        throw new Error("Failed to delete course");
    }
}

export async function enrollInCourse(userId: string, courseId: number) {
    try {
        // Check if already enrolled
        const existing = await db.select().from(Enrollment).where(
            and(
                eq(Enrollment.userId, userId),
                eq(Enrollment.courseId, courseId)
            )
        );

        if (existing.length > 0) return existing[0];

        const [enrollment] = await db.insert(Enrollment).values({
            userId,
            courseId,
        }).returning();

        revalidatePath("/dashboard");
        revalidatePath(`/course/${courseId}`);
        return enrollment;
    } catch (error) {
        console.error("Error enrolling in course:", error);
        throw new Error("Failed to enroll");
    }
}

export async function getUserEnrollments(userId: string) {
    try {
        const enrollments = await db.query.Enrollment.findMany({
            where: eq(Enrollment.userId, userId),
            with: {
                course: {
                    with: {
                        lessons: true,
                    },
                },
            },
        });

        const progressList = await db.query.UserProgress.findMany({
            where: eq(UserProgress.userId, userId),
            with: {
                lesson: {
                    columns: { courseId: true },
                },
            },
        });

        return enrollments.map((e) => {
            const course = e.course;
            const totalLessons = course.lessons?.length || 0;
            const completedCount = progressList.filter(
                (p) => p.lesson.courseId === course.id && p.completed
            ).length;
            const progress = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;

            return {
                ...course,
                progress,
                completedCount,
                totalLessons,
            };
        });
    } catch (error) {
        console.error("Error fetching user enrollments:", error);
        return [];
    }
}
