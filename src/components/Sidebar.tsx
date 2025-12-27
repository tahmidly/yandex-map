"use client";

import { useMemo, useState } from "react";
import { Place, PlaceCategory, places } from "@/data/places";
import CategoryFilter from "./CategoryFilter";
import PlaceCard from "./PlaceCard";

interface SidebarProps {
    visiblePlaces: Place[];
    selectedCategories: Set<PlaceCategory>;
    onToggleCategory: (category: PlaceCategory) => void;
    onPlaceClick: (place: Place) => void;
    selectedPlaceId?: string;
}

export default function Sidebar({
    visiblePlaces,
    selectedCategories,
    onToggleCategory,
    onPlaceClick,
    selectedPlaceId,
}: SidebarProps) {
    const [searchQuery, setSearchQuery] = useState("");

    const filteredPlaces = useMemo(() => {
        return visiblePlaces.filter((place) =>
            place.name.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }, [visiblePlaces, searchQuery]);

    const categoryCounts = useMemo(() => {
        const counts: Record<string, number> = {};
        places.forEach((p) => {
            counts[p.category] = (counts[p.category] || 0) + 1;
        });
        return counts as Record<PlaceCategory, number>;
    }, []);

    return (
        <div className="flex flex-col h-full bg-white border-r border-gray-200 shadow-xl z-20 w-full md:w-[400px]">
            {/* Header & Search */}
            <div className="p-4 border-b border-gray-200 bg-white">
                <h1 className="text-2xl font-bold text-gray-900 mb-4">Moscow Guide</h1>
                <div className="relative">
                    <input
                        type="text"
                        placeholder="Search places..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
                    />
                    <span className="absolute left-3 top-3 text-gray-400">🔍</span>
                </div>
            </div>

            {/* Filters */}
            <CategoryFilter
                selectedCategories={selectedCategories}
                onToggleCategory={onToggleCategory}
                counts={categoryCounts}
            />

            {/* Stats */}
            <div className="px-4 py-2 bg-gray-50 border-b border-gray-200 flex justify-between items-center">
                <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                    {filteredPlaces.length} Places Found
                </span>
            </div>

            {/* Place List */}
            <div className="flex-1 overflow-y-auto">
                {filteredPlaces.length > 0 ? (
                    filteredPlaces.map((place) => (
                        <PlaceCard
                            key={place.id}
                            place={place}
                            isSelected={selectedPlaceId === place.id}
                            onClick={onPlaceClick}
                        />
                    ))
                ) : (
                    <div className="flex flex-col items-center justify-center p-8 text-gray-400">
                        <span className="text-4xl mb-2">🔭</span>
                        <p>No places found</p>
                    </div>
                )}
            </div>
        </div>
    );
}
