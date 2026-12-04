"use client";

import TodoItem from "./TodoItem";

interface Todo {
  id: number;
  todoName: string;
  todoDescription: string;
  todoIcon: string;
  todoStatus: boolean;
  userId: number;
}

interface TodoListProps {
  todos: Todo[];
  onToggle: (id: number, status: boolean) => void;
  onDelete: (id: number) => void;
  isLoading?: boolean;
  emptyMessage?: string;
  emptyDescription?: string;
}

export default function TodoList({ 
  todos, 
  onToggle, 
  onDelete, 
  isLoading = false,
  emptyMessage = "No todos yet",
  emptyDescription = "Create your first todo to get started"
}: TodoListProps) {
  if (isLoading) {
    return (
      <div className="space-y-3" role="status" aria-label="Loading todos">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="bg-white border border-[#E5E7EB] rounded-xl p-4 animate-pulse">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#F3F5FB] flex-shrink-0" />
              <div className="flex-1 space-y-2">
                <div className="h-5 w-3/4 bg-[#F3F5FB] rounded" />
                <div className="h-4 w-full bg-[#F3F5FB] rounded" />
              </div>
              <div className="w-8 h-8 rounded-lg bg-[#F3F5FB]" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (todos.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="mx-auto w-16 h-16 rounded-full bg-[#F5F6FC] flex items-center justify-center mb-4">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 11l3 3L22 4" />
            <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
          </svg>
        </div>
        <h3 className="text-lg font-medium text-[#111827] mb-1">{emptyMessage}</h3>
        <p className="text-[#6B7280]">{emptyDescription}</p>
      </div>
    );
  }

  return (
    <div className="space-y-3" role="list" aria-label="Todo list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}