import { relations } from "drizzle-orm";
import {
  pgTable as table,
  serial,
  text,
  timestamp,
  boolean,
  integer,
} from "drizzle-orm/pg-core";

export const users = table("users", {
  id: serial().primaryKey(),
  userName: text().notNull(),
  email: text().notNull().unique(),
  createdAt: timestamp().defaultNow().notNull(),
});

export const tasks = table("tasks", {
  id: serial().primaryKey(),
  userId: integer()
    .notNull()
    .references(() => users.id, {
      onDelete: "cascade", //親が消えると自分も消える
    }),
  title: text().notNull(),
  description: text(),
  isCompleted: boolean().default(false).notNull(),
  createdAt: timestamp().defaultNow().notNull(),
});

export const usersRelations = relations(users, ({ many }) => ({
  tasks: many(tasks), // usersは多数のtasksを有している。
}));

export const tasksRelations = relations(tasks, ({ one }) => ({
  users: one(users, { // タスク目線の持ち主は1つだけ。
    fields: [tasks.userId], // tasksのuserIdが
    references: [users.id], // usersのuserIdに紐づく
  }),
}));
