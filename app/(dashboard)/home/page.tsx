"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import TodoForm from "@/components/TodoForm";
import TodoList from "@/components/TodoList";
import { AlertCircle, RefreshCw } from "lucide-react";

interface Todo {
  id: number;
  todoName: string;
  todoDescription: string;
  todoIcon: string;
  todoStatus: boolean;
  userId: number;
}

export default function HomePage() {
  const { data: session, status } = useSession();
  const [todos, setTodos] = useState<Todo[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isCreating, setIsCreating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchTodos = async () => {
    try {
      setError(null);
      const res = await fetch("/api/todo");
      if (!res.ok) {
        if (res.status === 401) {
          setError("Please sign in to view your todos");
        } else {
          setError("Failed to load todos");
        }
        return;
      }
      const data = await res.json();
      setTodos(data.todos || []);
    } catch {
      setError("Failed to load todos");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    let mounted = true;
    if (status === "authenticated") {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      fetchTodos();
    } else if (status === "unauthenticated") {
      if (mounted) {
        setIsLoading(false);
        setError("Please sign in to view your todos");
      }
    }
    return () => {
      mounted = false;
    };
  }, [status]);

  const handleCreateTodo = async (data: { todoName: string; todoDescription: string; todoIcon: string }) => {
    setIsCreating(true);
    try {
      const res = await fetch("/api/todo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message || "Failed to create todo");
      }
      fetchTodos(); // Refresh list
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create todo");
    } finally {
      setIsCreating(false);
    }
  };

  const handleToggleTodo = async (id: number, newStatus: boolean) => {
    // Optimistic update
    setTodos((prev) =>
      prev.map((todo) => (todo.id === id ? { ...todo, todoStatus: newStatus } : todo))
    );

    try {
      const res = await fetch(`/api/todo/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ todoStatus: newStatus }),
      });
      if (!res.ok) {
        throw new Error("Failed to update todo");
      }
    } catch {
      // Rollback on error
      setTodos((prev) =>
        prev.map((todo) => (todo.id === id ? { ...todo, todoStatus: !newStatus } : todo))
      );
      setError("Failed to update todo. Please try again.");
    }
  };

  const handleDeleteTodo = async (id: number) => {
    // Optimistic update
    const previousTodos = todos;
    setTodos((prev) => prev.filter((todo) => todo.id !== id));

    try {
      const res = await fetch(`/api/todo/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        throw new Error("Failed to delete todo");
      }
    } catch {
      // Rollback on error
      setTodos(previousTodos);
      setError("Failed to delete todo. Please try again.");
    }
  };

  const activeTodos = todos.filter((todo) => !todo.todoStatus);
  const completedCount = todos.filter((todo) => todo.todoStatus).length;

  if (status === "loading") {
    return (
      <div className="flex-1 p-8 bg-[#F3F5FB]">
        <div className="max-w-2xl mx-auto space-y-6">
          <div className="animate-pulse space-y-6">
            <div className="h-8 w-48 bg-[#E5E7EB] rounded" />
            <div className="h-48 bg-[#E5E7EB] rounded-xl" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 p-8 bg-[#F3F5FB]">
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-[#111827]">My Todos</h1>
            <p className="text-[#6B7280] mt-1">
              {activeTodos.length} active {completedCount > 0 ? `· ${completedCount} completed` : ""}
            </p>
          </div>
          <button
            onClick={fetchTodos}
            disabled={isLoading}
            className="p-2 text-[#6B7280] hover:text-[#4F46F5] hover:bg-[#E8EAFE] rounded-lg transition-colors"
            aria-label="Refresh"
          >
            <RefreshCw size={20} strokeWidth={2} className={isLoading ? "animate-spin" : ""} />
          </button>
        </div>

        {/* Error Message */}
        {error && (
          <div className="flex items-center gap-2 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700">
            <AlertCircle size={20} strokeWidth={2} className="flex-shrink-0" />
            <p className="text-sm">{error}</p>
          </div>
        )}

        {/* Todo Form */}
        <TodoForm onSubmit={handleCreateTodo} isLoading={isCreating} />

        {/* Todo List */}
        <TodoList
          todos={activeTodos}
          onToggle={handleToggleTodo}
          onDelete={handleDeleteTodo}
          isLoading={isLoading}
          emptyMessage="No active todos"
          emptyDescription="Create a new todo or check the Completed page"
        />
      </div>
    </div>
  );
}