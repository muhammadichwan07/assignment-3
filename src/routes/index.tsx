import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useState } from "react";
import { createTodo, getTodos } from "../server/todos";

export const Route = createFileRoute("/")({
	loader: () => getTodos(),
	component: HomePage,
});

function HomePage() {
	const todos = Route.useLoaderData();
	const [title, setTitle] = useState("");
	const router = useRouter();
	return (
		<main className="p-8">
			<h1 className="text-4xl font-bold">My Todos</h1>
			<form
				onSubmit={async (event) => {
					event.preventDefault();

					if (!title.trim()) return;

					await createTodo({
						data: { title },
					});
					setTitle("");
					await router.invalidate();
				}}
			>
				<input
					type="text"
					value={title}
					onChange={(event) => setTitle(event.target.value)}
					placeholder="Enter a todo..."
				/>
				<button type="submit">Add</button>
			</form>

			<ul className="mt-4 space-y-2">
				{todos.map((todo) => (
					<li key={todo.id}>{todo.title}</li>
				))}
			</ul>
		</main>
	);
}
