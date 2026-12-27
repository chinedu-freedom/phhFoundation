"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Pagination({ currentPage, totalItems, pageSize, onPageChange }) {
  const totalPages = Math.ceil(totalItems / pageSize);
  if (totalItems <= pageSize || totalPages <= 1) return null;

  const hasPrevPage = currentPage > 1;
  const hasNextPage = currentPage < totalPages;

  const start = (currentPage - 1) * pageSize + 1;
  const end = Math.min(currentPage * pageSize, totalItems);
  const pad = (n) => n.toString().padStart(2, "0");

  return (
    <div className="flex items-center justify-between pt-6 border-t border-zinc-200 dark:border-zinc-800 text-sm text-zinc-700 dark:text-zinc-300">
      <p className="text-sm text-zinc-500 dark:text-zinc-400">
        Showing{" "}
        <span className="font-bold text-zinc-900 dark:text-zinc-100">
          {pad(start)}-{pad(end)} of {totalItems}
        </span>
      </p>

      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={!hasPrevPage}
          className="h-9 w-9 flex items-center justify-center border border-zinc-200 dark:border-zinc-800 rounded-full bg-white dark:bg-zinc-900 hover:bg-zinc-50 dark:hover:bg-zinc-800 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors"
          aria-label="Previous page"
        >
          <ChevronLeft size={16} />
        </button>

        <button
          type="button"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={!hasNextPage}
          className="h-9 w-9 flex items-center justify-center border border-zinc-200 dark:border-zinc-800 rounded-full bg-white dark:bg-zinc-900 hover:bg-zinc-50 dark:hover:bg-zinc-800 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors"
          aria-label="Next page"
        >
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}
