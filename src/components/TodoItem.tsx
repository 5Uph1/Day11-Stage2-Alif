import { useTodo } from "@/hooks/useTodo";
import type { Todo } from "@/types/todo";
import { useState } from "react";

export const TodoItem = ({todo}: {todo: Todo}) => {
    const { updateTodo, deleteTodo, toogleComplete, loading } = useTodo();
    const [ isEditing, setIsEditing] = useState(false);
    const [ text, setText ] = useState(todo.text);

    const handleUpdate = () => {
        updateTodo(todo.id, text.trim());
        setIsEditing(false);
    }

    return (
        <div className="flex items-center justify-between bg-white border rounded-xl px-4 py-3 shadow-sm hover:shadow-md transition">
  
            {/* LEFT SIDE */}
            <div className="flex items-center gap-3 flex-1 min-w-0">
                <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => toogleComplete(todo.id)}
                    className="w-4 h-4 cursor-pointer shrink-0"
                />

                {isEditing ? (
                    <input
                    type="text"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    disabled={loading}
                    className="flex-1 min-w-0 px-3 py-1 border rounded-lg 
                                focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
                ) : (
                    <span
                    className={`flex-1 truncate ${
                        todo.completed
                        ? "line-through text-gray-400"
                        : "text-gray-700"
                    }`}
                    >
                    {todo.text}
                    </span>
                )}
            </div>


            {/* RIGHT SIDE BUTTONS */}
            <div className="flex items-center gap-2 ml-4">
                {isEditing ? (
                <button
                    onClick={handleUpdate}
                    disabled={loading}
                    className="px-3 py-1 bg-green-500 text-white rounded-lg hover:bg-green-600 transition disabled:bg-green-300"
                >
                    {loading ? "Saving..." : "Save"}
                </button>
                ) : (
                <button
                    onClick={() => setIsEditing(true)}
                    disabled={loading}
                    className="px-3 py-1 bg-yellow-400 text-white rounded-lg hover:bg-yellow-500 transition disabled:bg-yellow-200"
                >
                    Edit
                </button>
                )}

                <button
                onClick={() => deleteTodo(todo.id)}
                disabled={loading}
                className="px-3 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600 transition disabled:bg-red-300"
                >
                Delete
                </button>
            </div>
        </div>
    )
}