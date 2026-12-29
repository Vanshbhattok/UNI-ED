import { pgTable, serial, text, varchar, integer, timestamp, boolean } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

export const Course = pgTable('course', {
    id: serial('id').primaryKey(),
    name: varchar('name').notNull(),
    description: text('description').notNull(),
    image: varchar('image'),
    category: varchar('category').notNull(),
    level: varchar('level').notNull(),
    price: integer('price').default(0),
    createdBy: varchar('createdBy').notNull(), // User ID from Clerk
    instructor: varchar('instructor'), // Instructor name
    createdAt: timestamp('createdAt').defaultNow(),
});

export const CourseRelations = relations(Course, ({ many }) => ({
    lessons: many(Lesson),
    enrollments: many(Enrollment),
}));

export const Lesson = pgTable('lesson', {
    id: serial('id').primaryKey(),
    courseId: integer('courseId').references(() => Course.id, { onDelete: 'cascade' }).notNull(),
    title: varchar('title').notNull(),
    description: text('description'),
    videoUrl: varchar('videoUrl'),
    duration: varchar('duration'),
    order: integer('order').notNull(),
});

export const LessonRelations = relations(Lesson, ({ one, many }) => ({
    course: one(Course, {
        fields: [Lesson.courseId],
        references: [Course.id],
    }),
    progresses: many(UserProgress),
}));

export const UserProgress = pgTable('userProgress', {
    id: serial('id').primaryKey(),
    userId: varchar('userId').notNull(),
    lessonId: integer('lessonId').references(() => Lesson.id, { onDelete: 'cascade' }).notNull(),
    completed: boolean('completed').default(false),
    completedAt: timestamp('completedAt').defaultNow(),
});

export const UserProgressRelations = relations(UserProgress, ({ one }) => ({
    lesson: one(Lesson, {
        fields: [UserProgress.lessonId],
        references: [Lesson.id],
    }),
}));

export const Enrollment = pgTable('enrollment', {
    id: serial('id').primaryKey(),
    userId: varchar('userId').notNull(),
    courseId: integer('courseId').references(() => Course.id, { onDelete: 'cascade' }).notNull(),
    enrolledAt: timestamp('enrolledAt').defaultNow(),
});

export const EnrollmentRelations = relations(Enrollment, ({ one }) => ({
    course: one(Course, {
        fields: [Enrollment.courseId],
        references: [Course.id],
    }),
}));

export const LessonNote = pgTable('lessonNote', {
    id: serial('id').primaryKey(),
    userId: varchar('userId').notNull(),
    lessonId: integer('lessonId').references(() => Lesson.id, { onDelete: 'cascade' }).notNull(),
    content: text('content').notNull().default(''),
    updatedAt: timestamp('updatedAt').defaultNow(),
});

export const LessonNoteRelations = relations(LessonNote, ({ one }) => ({
    lesson: one(Lesson, {
        fields: [LessonNote.lessonId],
        references: [Lesson.id],
    }),
}));
