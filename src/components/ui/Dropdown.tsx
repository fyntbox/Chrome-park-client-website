"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { clsx } from "clsx";

interface Option {
  value: string;
  label: string;
}

interface DropdownProps {
  label?: string;
  options: Option[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  error?: string;
  className?: string;
}

export default function Dropdown({
  label,
  options,
  value,
  onChange,
  placeholder = "Select an option...",
  error,
  className = "",
}: DropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Close dropdown on click outside
  useEffect(() => {
    if (typeof window === "undefined") return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const selectedOption = options.find((opt) => opt.value === value);

  return (
    <div ref={containerRef} className={clsx("w-full relative text-left", className)}>
      {label && (
        <label className="block text-sm font-medium text-primary-text mb-1.5">
          {label}
        </label>
      )}

      {/* Dropdown Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={clsx(
          "w-full px-4 py-2.5 rounded-md border border-border-custom bg-white text-primary-text flex items-center justify-between text-sm transition-all duration-300 focus:outline-none focus:ring-1 focus:ring-accent/50 focus:border-accent hover:border-slate-400 cursor-pointer",
          error && "border-red-500 focus:ring-red-500/50 focus:border-red-500",
          isOpen && "border-accent ring-1 ring-accent/50"
        )}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <span className={clsx(!selectedOption && "text-slate-400")}>
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDown className="w-4 h-4 text-slate-500" />
        </motion.div>
      </button>

      {/* Options Dropdown Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.ul
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="absolute z-20 w-full mt-1 bg-white border border-border-custom rounded-md shadow-xl max-h-60 overflow-y-auto focus:outline-none py-1"
            role="listbox"
          >
            {options.map((option) => {
              const isSelected = option.value === value;
              return (
                <li
                  key={option.value}
                  onClick={() => {
                    onChange(option.value);
                    setIsOpen(false);
                  }}
                  className={clsx(
                    "px-4 py-2 text-sm cursor-pointer select-none transition-colors duration-250",
                    isSelected
                      ? "bg-accent text-white font-semibold"
                      : "text-primary-text hover:bg-light-bg"
                  )}
                  role="option"
                  aria-selected={isSelected}
                >
                  {option.label}
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>

      {error && (
        <p className="mt-1.5 text-xs text-red-500 font-medium">{error}</p>
      )}
    </div>
  );
}
