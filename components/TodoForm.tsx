"use client";

import { useState } from "react";
import { Plus, X } from "lucide-react";

const ICONS = [
  { name: "CheckSquare", icon: "check-square" },
  { name: "ShoppingCart", icon: "shopping-cart" },
  { name: "BookOpen", icon: "book-open" },
  { name: "Dumbbell", icon: "dumbbell" },
  { name: "Heart", icon: "heart" },
  { name: "Star", icon: "star" },
];

interface TodoFormProps {
  onSubmit: (data: { todoName: string; todoDescription: string; todoIcon: string }) => void;
  isLoading?: boolean;
}

export default function TodoForm({ onSubmit, isLoading = false }: TodoFormProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [selectedIcon, setSelectedIcon] = useState(ICONS[0].icon);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!name.trim()) newErrors.name = "Todo name is required";
    if (!description.trim()) newErrors.description = "Description is required";
    if (description.trim().length > 50) newErrors.description = "Description must be 50 characters or less";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({ todoName: name.trim(), todoDescription: description.trim(), todoIcon: selectedIcon });
    setName("");
    setDescription("");
    setSelectedIcon(ICONS[0].icon);
    setIsOpen(false);
  };

  const IconComponent = ({ icon }: { icon: string }) => {
    const icons: Record<string, React.ComponentType<{ size?: number; strokeWidth?: number }>> = {
      "check-square": () => <CheckSquare />,
      "shopping-cart": () => <ShoppingCart />,
      "book-open": () => <BookOpen />,
      dumbbell: () => <Dumbbell />,
      heart: () => <Heart />,
      star: () => <Star />,
    };
    const Comp = icons[icon] || icons["check-square"];
    return <Comp size={20} strokeWidth={2} />;
  };

  return (
    <div>
      {!isOpen ? (
        <button
          onClick={() => setIsOpen(true)}
          className="w-full flex items-center justify-center gap-2 rounded-xl border-2 border-dashed border-[#E5E7EB] bg-white p-4 text-[#6B7280] hover:border-[#4F46F5] hover:bg-[#E8EAFE] hover:text-[#4F46F5] transition-colors"
        >
          <Plus size={20} strokeWidth={2} />
          <span className="font-medium">Add New Todo</span>
        </button>
      ) : (
        <form onSubmit={handleSubmit} className="bg-white border border-[#E5E7EB] rounded-xl p-4 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-[#111827]">New Todo</h3>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="p-1 text-[#6B7280] hover:text-[#111827] hover:bg-[#F3F5FB] rounded-lg transition-colors"
            >
              <X size={20} strokeWidth={2} />
            </button>
          </div>

          <div>
            <label className="block mb-1 text-sm font-medium text-[#374151]">Icon</label>
            <div className="flex flex-wrap gap-2">
              {ICONS.map(({ icon }) => (
                <button
                  key={icon}
                  type="button"
                  onClick={() => setSelectedIcon(icon)}
                  className={`flex items-center justify-center w-10 h-10 rounded-lg border-2 transition-colors ${
                    selectedIcon === icon
                      ? "border-[#4F46F5] bg-[#E8EAFE] text-[#4F46F5]"
                      : "border-[#E5E7EB] text-[#6B7280] hover:border-[#4F46F5] hover:text-[#4F46F5]"
                  }`}
                >
                  <IconComponent icon={icon} />
                </button>
              ))}
            </div>
          </div>

          <div>
            <label htmlFor="todo-name" className="block mb-1 text-sm font-medium text-[#374151]">
              Name
            </label>
            <input
              id="todo-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter todo name"
              className={`w-full px-4 py-2.5 rounded-lg border text-sm text-[#111827] placeholder-[#9CA3AF] transition-colors ${
                errors.name
                  ? "border-red-500 focus:border-red-500 focus:ring-red-500"
                  : "border-[#E5E7EB] focus:border-[#4F46F5] focus:ring-[#4F46F5]"
              } focus:ring-2 focus:ring-offset-0 focus:outline-none`}
            />
            {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name}</p>}
          </div>

          <div>
            <label htmlFor="todo-description" className="block mb-1 text-sm font-medium text-[#374151]">
              Description
            </label>
            <textarea
              id="todo-description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter description (max 50 characters)"
              maxLength={50}
              rows={3}
              className={`w-full px-4 py-2.5 rounded-lg border text-sm text-[#111827] placeholder-[#9CA3AF] resize-none transition-colors ${
                errors.description
                  ? "border-red-500 focus:border-red-500 focus:ring-red-500"
                  : "border-[#E5E7EB] focus:border-[#4F46F5] focus:ring-[#4F46F5]"
              } focus:ring-2 focus:ring-offset-0 focus:outline-none`}
            />
            {errors.description && <p className="mt-1 text-sm text-red-500">{errors.description}</p>}
            <p className="mt-1 text-xs text-[#9CA3AF] text-right">
              {description.length}/50
            </p>
          </div>

          <div className="flex gap-2 pt-2">
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="flex-1 px-4 py-2.5 rounded-lg border border-[#E5E7EB] text-[#374151] font-medium hover:bg-[#F3F5FB] transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="flex-1 px-4 py-2.5 rounded-lg bg-[#4F46F5] text-white font-medium hover:bg-[#4338CA] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {isLoading ? "Creating..." : "Create"}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

// Icon components (inline to avoid extra imports)
function CheckSquare({ size = 20, strokeWidth = 2 }: { size?: number; strokeWidth?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
      <polyline points="9 11 12 14 22 4" />
      <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
    </svg>
  );
}
function ShoppingCart({ size = 20, strokeWidth = 2 }: { size?: number; strokeWidth?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
      <circle cx="9" cy="21" r="1" />
      <circle cx="20" cy="21" r="1" />
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
    </svg>
  );
}
function BookOpen({ size = 20, strokeWidth = 2 }: { size?: number; strokeWidth?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
    </svg>
  );
}
function Dumbbell({ size = 20, strokeWidth = 2 }: { size?: number; strokeWidth?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 6v12" />
      <path d="M18 6v12" />
      <path d="M6 6h12" />
      <path d="M6 18h12" />
    </svg>
  );
}
function Heart({ size = 20, strokeWidth = 2 }: { size?: number; strokeWidth?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </svg>
  );
}
function Star({ size = 20, strokeWidth = 2 }: { size?: number; strokeWidth?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}