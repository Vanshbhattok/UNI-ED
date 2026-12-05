import { auth } from "@clerk/nextjs/server";
import { db } from "@/lib/db";
import { Course } from "@/lib/schema";
import { eq } from "drizzle-orm";

export function isAdminUser(userId: string): boolean {
    const adminUserIds = (process.env.ADMIN_USERS || "")
        .split(",")
        .map((id) => id.trim())
        .filter(Boolean);

    return adminUserIds.length > 0 && adminUserIds.includes(userId);
}

/**
 * Verifies the current request is signed in via Clerk and returns the userId.
 */
export async function requireAuth(): Promise<string> {
    const { userId } = await auth();
    if (!userId) {
        throw new Error("Unauthorized: Please sign in.");
    }
    return userId;
}

/**
 * Verifies the current user is either an admin (in ADMIN_USERS) or the creator
 * of the target course.
 */
export async function requireCourseOwnerOrAdmin(courseId: number): Promise<string> {
    const userId = await requireAuth();
    if (isAdminUser(userId)) {
        return userId;
    }

    const course = await db.query.Course.findFirst({
        where: eq(Course.id, courseId),
        columns: { createdBy: true },
    });

    if (!course) {
        throw new Error("Course not found.");
    }

    if (course.createdBy !== userId) {
        throw new Error("Forbidden: You can only modify your own courses.");
    }

    return userId;
}
