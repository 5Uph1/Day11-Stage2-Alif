import type { Todo } from "@/types/todo";
import { useState } from "react";
import { TodoContext } from "./TodoContext";

export const TodoProvider = ({ children }: { children: React.ReactNode }) => {
    const [todos, setTodos] = useState<Todo[]>([]);
    const [loading, setLoading] = useState(false);
    const [idCounter, setIdCounter] = useState(1);

    const createTodo = (text: string) => {
        setLoading(true);
        const newTodo: Todo = {
            id: idCounter,
            text,
            completed: false,
        };
        setTodos((prev)=>[newTodo, ...prev]);
        setIdCounter((prev) => prev + 1);
        setTimeout(() => {
            setLoading(false);
        }, 500);
    }

    const updateTodo = (id: number, text: string) => {
        setLoading(true);
        setTodos((prev) => prev.map((todo) => {
            if (todo.id === id) {
                return { ...todo, text };
            }
            return todo;
        }));
        setTimeout(() => {
            setLoading(false);
        }, 500);
    }

    const deleteTodo = (id: number) => {
        setLoading(true);
        setTodos((prev) => prev.filter((todo) => todo.id !== id));
        setTimeout(() => {
            setLoading(false);
        }, 500);
    }

    const toogleComplete = (id: number) => {
        setLoading(true);
        setTodos((prev) => prev.map((todo) => {
            if (todo.id === id) {
                return { ...todo, completed: !todo.completed };
            }
            return todo;
        }));
        setTimeout(() => {
            setLoading(false);
        }, 500);
    }

    return (
        <TodoContext.Provider value={{todos, createTodo, updateTodo, deleteTodo, toogleComplete, loading}}>
            {children}
        </TodoContext.Provider>
    )
}