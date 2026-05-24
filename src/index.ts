import { drizzle } from "drizzle-orm/node-postgres";
import { users, tasks } from "./db/schema";
import * as schema from "./db/schema";
import { eq } from "drizzle-orm";

const db = drizzle(process.env.DATABASE_URL!, {
  casing: "snake_case",
  schema,
});

// ユーザー作成
async function createUser(userName: string, email: string) {
  const newUsers = await db
    .insert(users)
    .values({
      userName,
      email,
    })
    .returning();

  console.log(newUsers[0]);
}

// ユーザ取得
async function fetchAllUsers() {
  const result = await db.select().from(users);
  console.log(result);
}
async function fetchUserById(userId: number) {
  // where + eqを用いて条件をつける
  const result = await db.select().from(users).where(eq(users.id, userId));
  console.log(result);
}

// リレーショナルクエリ (関連データも一緒に取得)
async function fetchUserWithTasks(userId: number) {
  const result = await db.query.users.findFirst({
    where: eq(users.id, userId),
    with: {
      tasks: true,
    },
  });
  console.log(JSON.stringify(result, null, 2));
}

// ユーザー削除
async function deleteUsers(userId: number) {
  const result = await db.delete(users).where(eq(users.id, userId));
  console.log(result);
}

// タスク作成
async function createTasks(
  userId: number,
  title: string,
  description?: string,
) {
  const newTasks = await db
    .insert(tasks)
    .values({
      userId,
      title,
      description,
    })
    .returning();

  console.log(newTasks);
}

// タスク更新
async function updateTasks(taskId: number, isCompleted: boolean = true) {
  const result = await db
    .update(tasks)
    .set({
      isCompleted,
    })
    .where(eq(tasks.id, taskId))
    .returning();

  console.log(result);
}

// タスク削除
async function deleteTasks(taskId: number) {
  const result = await db.delete(tasks).where(eq(tasks.id, taskId));
  console.log(result);
}

// createUser("takeshi", "takeshi@example.com")
// createTasks(2, "2つ目のタスク", "タスクの説明！");
// fetchUserById(2);
fetchUserWithTasks(1);
// updateTasks(1);
// deleteUsers(5);
