"use client";

import { useRouter } from "next/navigation";
import { ChevronRight } from "lucide-react";

interface GenteProps {
  genreName: string;
  genreId: number;
  isSelected?: boolean;
}

export const Gente = ({ genreName, genreId, isSelected }: GenteProps) => {
  const router = useRouter();

  const handleClick = () => {
 
    router.push(`/search?genreId=${genreId}`);
  };

  return (
    <button
      onClick={handleClick}
      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition ${
        isSelected
          ? "bg-black text-white dark:bg-white dark:text-black border-transparent"
          : "bg-transparent text-gray-700 dark:text-gray-300 border-gray-200 dark:border-zinc-800 hover:bg-gray-100 dark:hover:bg-zinc-800"
      }`}
    >
      <span>{genreName}</span>
      <ChevronRight className="w-3 h-3" />
    </button>
  );
};