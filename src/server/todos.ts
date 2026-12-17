import { createServerFn } from "@tanstack/react-start";
import { db } from "../db";
import { todos } from "../db/schema";

export const getTodos = createServerFn({ method: "GET" }).handler(async () => {
	return await db.select().from(todos);
});

export const createTodo = createServerFn({ method: "POST" })
	.validator((data: { title: string }) => data)
	.handler(async ({ data }) => {
		await db.insert(todos).values({
			title: data.title,
		});
	});
