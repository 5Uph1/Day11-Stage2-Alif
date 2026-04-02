import { useTodo } from "@/hooks/useTodo";
import { TodoItem } from "./TodoItem";

export default function TodoList() {
    const { todos, loading } = useTodo();
  return (
    <div className="mt-4">
      {loading ? (
        <p className="text-center text-gray-500 py-6 animate-pulse">
          Loading...
        </p>
      ) : todos.length === 0 ? (
        <div className="text-center text-gray-400 py-6 border border-dashed rounded-xl">
          📭 No tasks yet
        </div>
      ) : (
        <div className="space-y-3">
          {todos.map((todo) => (
            <TodoItem key={todo.id} todo={todo} />
          ))}
        </div>
      )}
    </div>
  )
}