"use client";

import { useState } from "react";
import { CheckCircle2, Circle, Trash2, MoreHorizontal } from "lucide-react";

interface Todo {
  id: number;
  todoName: string;
  todoDescription: string;
  todoIcon: string;
  todoStatus: boolean;
  userId: number;
}

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: number, status: boolean) => void;
  onDelete: (id: number) => void;
}

interface IconProps {
  size?: number;
  strokeWidth?: number;
  className?: string;
}

const CheckSquare = ({ size = 20, strokeWidth = 2 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
    <polyline points="9 11 12 14 22 4" />
    <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
  </svg>
);

const ShoppingCart = ({ size = 20, strokeWidth = 2 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
    <circle cx="9" cy="21" r="1" />
    <circle cx="20" cy="21" r="1" />
    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
  </svg>
);

const BookOpen = ({ size = 20, strokeWidth = 2 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
  </svg>
);

const Dumbbell = ({ size = 20, strokeWidth = 2 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 6v12" />
    <path d="M18 6v12" />
    <path d="M6 6h12" />
    <path d="M6 18h12" />
  </svg>
);

const Heart = ({ size = 20, strokeWidth = 2 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
  </svg>
);

const Star = ({ size = 20, strokeWidth = 2 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

const iconMap: Record<string, React.FC<IconProps>> = {
  "check-square": CheckSquare,
  "shopping-cart": ShoppingCart,
  "book-open": BookOpen,
  dumbbell: Dumbbell,
  heart: Heart,
  star: Star,
};

export default function TodoItem({ todo, onToggle, onDelete }: TodoItemProps) {
  const [isDeleting, setIsDeleting] = useState(false);
  const [isToggling, setIsToggling] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);

  const IconComponent = iconMap[todo.todoIcon] || iconMap["check-square"];

  const handleToggle = async () => {
    const newStatus = !todo.todoStatus;
    setIsToggling(true);
    try {
      await onToggle(todo.id, newStatus);
    } finally {
      setIsToggling(false);
    }
  };

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await onDelete(todo.id);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="group relative bg-white border border-[#E5E7EB] rounded-xl p-4 transition-all hover:shadow-md">
      <div className="flex items-start gap-3">
        <button
          onClick={handleToggle}
          disabled={isToggling}
          className={`flex-shrink-0 mt-1 transition-colors ${
            todo.todoStatus
              ? "text-[#4F46F5] hover:text-[#4338CA]"
              : "text-[#D1D5DB] hover:text-[#4F46F5]"
          } disabled:opacity-50`}
          aria-label={todo.todoStatus ? "Mark as incomplete" : "Mark as complete"}
        >
          {todo.todoStatus ? (
            <CheckCircle2 size={24} strokeWidth={2.5} />
          ) : (
            <Circle size={24} strokeWidth={2} />
          )}
        </button>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <IconComponent size={20} strokeWidth={2} className="text-[#4F46F5] flex-shrink-0" />
            <h4 className={`font-medium text-[#111827] truncate ${todo.todoStatus ? "line-through text-[#9CA3AF]" : ""}`}>
              {todo.todoName}
            </h4>
          </div>
          <p className={`mt-1 text-sm truncate ${todo.todoStatus ? "text-[#9CA3AF]" : "text-[#6B7280]"}`}>
            {todo.todoDescription}
          </p>
        </div>

        <div className="relative">
          <button
            onClick={() => setShowDropdown(!showDropdown)}
            className="p-1.5 text-[#9CA3AF] hover:text-[#6B7280] hover:bg-[#F3F5FB] rounded-lg transition-colors"
            aria-label="More options"
          >
            <MoreHorizontal size={20} strokeWidth={2} />
          </button>

          {showDropdown && (
            <>
              <div
                className="fixed inset-0 z-10"
                onClick={() => setShowDropdown(false)}
                aria-hidden="true"
              />
              <div className="absolute right-0 top-full mt-1 z-20 w-36 bg-white border border-[#E5E7EB] rounded-lg shadow-lg py-1">
                <button
                  onClick={handleDelete}
                  disabled={isDeleting}
                  className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors disabled:opacity-50"
                >
                  <Trash2 size={16} strokeWidth={2} />
                  <span>Delete</span>
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}