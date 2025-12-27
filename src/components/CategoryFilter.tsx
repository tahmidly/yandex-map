"use client";

import { useState } from "react";
import { PlaceCategory, categoryLabels, categoryIcons } from "@/data/places";

interface CategoryFilterProps {
    selectedCategories: Set<PlaceCategory>;
    onToggleCategory: (category: PlaceCategory) => void;
    counts: Record<PlaceCategory, number>;
}

export default function CategoryFilter({
    selectedCategories,
    onToggleCategory,
    counts,
}: CategoryFilterProps) {
    const categories: PlaceCategory[] = [
        "hospital",
        "restaurant",
        "shopping",
        "tourist",
        "school",
        "hotel",
        "park",
        "museum",
    ];

    return (
        <div className="flex gap-2 p-2 overflow-x-auto no-scrollbar border-b border-gray-100 bg-white sticky top-0 z-10 w-full">
            {categories.map((category) => (
                <button
                    key={category}
                    onClick={() => onToggleCategory(category)}
                    className={`
            flex flex-col items-center justify-center min-w-[64px] p-2 rounded-xl transition-all border
            ${selectedCategories.has(category)
                            ? "bg-blue-50 border-blue-200 text-blue-700"
                            : "bg-white border-transparent hover:bg-gray-50 text-gray-600 hover:border-gray-200"
                        }
          `}
                >
                    <span className="text-2xl mb-1">{categoryIcons[category]}</span>
                    <span className="text-[10px] font-medium text-center leading-tight mb-1 opacity-80 max-w-[80px]">
                        {categoryLabels[category]}
                    </span>
                    <span
                        className={`text-xs px-2 py-0.5 rounded-full ${selectedCategories.has(category)
                            ? "bg-blue-100 text-blue-700 font-bold"
                            : "bg-gray-100 text-gray-500"
                            }`}
                    >
                        {counts[category] || 0}
                    </span>
                </button>
            ))}
        </div>
    );
}
