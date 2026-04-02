import { useTodo } from "@/hooks/useTodo"
import { useState } from "react"

export default function TodoForm() {
    const [text, setText] = useState("")
    const {createTodo, loading} = useTodo()

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (text.trim()) {
            createTodo(text.trim());
            setText("");
        }
    }

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-3">
        <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            disabled={loading}
            placeholder="Add new task..."
            className="flex-1 px-4 py-2 border border-gray-300 rounded-xl 
                    focus:outline-none focus:ring-2 focus:ring-blue-400 
                    disabled:bg-gray-100 disabled:cursor-not-allowed"
        />

        <button
            type="submit"
            disabled={loading}
            className="px-4 py-2 bg-blue-500 text-white rounded-xl 
                    hover:bg-blue-600 transition 
                    disabled:bg-blue-300 disabled:cursor-not-allowed"
        >
            {loading ? "Adding..." : "Add"}
        </button>
    </form>
  )
}