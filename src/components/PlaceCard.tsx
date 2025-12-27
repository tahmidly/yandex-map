"use client";

import { Place } from "@/data/places";

interface PlaceCardProps {
    place: Place;
    isSelected?: boolean;
    onClick: (place: Place) => void;
}

export default function PlaceCard({ place, isSelected, onClick }: PlaceCardProps) {
    return (
        <div
            onClick={() => onClick(place)}
            className={`p-4 border-b border-gray-100 hover:bg-blue-50 cursor-pointer transition-colors ${isSelected ? "bg-blue-50 border-l-4 border-l-blue-500" : ""
                }`}
        >
            <div className="flex justify-between items-start">
                <h3 className="font-semibold text-gray-900 line-clamp-1">{place.name}</h3>
                {place.rating && (
                    <span className="flex items-center text-xs font-medium text-amber-500 bg-amber-50 px-1.5 py-0.5 rounded">
                        ★ {place.rating}
                    </span>
                )}
            </div>
            <p className="text-sm text-gray-500 mt-1 capitalize">{place.category}</p>
            {place.address && (
                <p className="text-xs text-gray-400 mt-2 line-clamp-1">📍 {place.address}</p>
            )}
        </div>
    );
}
