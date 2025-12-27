"use client";

import { useState, useEffect } from "react";
import MapComponent from "@/components/MapComponent";
import Sidebar from "@/components/Sidebar";
import { places as fallbackPlaces, Place, PlaceCategory } from "@/data/places";
import LanguageSelector from "@/components/LanguageSelector";
import { searchByCategories } from "@/services/yandexPlacesService";

export default function Home() {
    const [places, setPlaces] = useState<Place[]>(fallbackPlaces);
    const [loading, setLoading] = useState(true);
    const [usingFallback, setUsingFallback] = useState(false);
    const [selectedCategories, setSelectedCategories] = useState<Set<PlaceCategory>>(
        new Set()
    );
    const [selectedPlaceId, setSelectedPlaceId] = useState<string | undefined>();
    const [currentLang, setCurrentLang] = useState<string>("en");
    const [isLoaded, setIsLoaded] = useState(false);

    // Initialize language from localStorage on client mount
    useEffect(() => {
        const storedLang = localStorage.getItem("app_lang");
        if (storedLang && storedLang !== "ar") {
            setCurrentLang(storedLang);
        } else if (storedLang === "ar") {
            setCurrentLang("en");
            localStorage.setItem("app_lang", "en");
        }
        setIsLoaded(true);
    }, []);

    // Fetch places from Yandex API
    useEffect(() => {
        async function fetchPlaces() {
            try {
                setLoading(true);

                const categories = [
                    'restaurant',
                    'hospital',
                    'shopping mall',
                    'tourist attraction',
                    'school',
                    'hotel',
                    'park',
                    'museum'
                ];

                const fetchedPlaces = await searchByCategories(categories);

                if (fetchedPlaces.length > 0) {
                    setPlaces(fetchedPlaces);
                    setUsingFallback(false);
                    console.log(`✅ Loaded ${fetchedPlaces.length} places from Yandex API`);
                } else {
                    // Fallback to hardcoded data
                    setPlaces(fallbackPlaces);
                    setUsingFallback(true);
                    console.warn('⚠️ No places from API, using fallback data');
                }
            } catch (err) {
                console.error('Error fetching places:', err);
                setPlaces(fallbackPlaces);
                setUsingFallback(true);
            } finally {
                setLoading(false);
            }
        }

        if (isLoaded) {
            fetchPlaces();
        }
    }, [isLoaded]);

    // Filter places based on selected categories
    const visiblePlaces =
        selectedCategories.size === 0
            ? places
            : places.filter((place) => selectedCategories.has(place.category));

    const toggleCategory = (category: PlaceCategory) => {
        setSelectedCategories((prev) => {
            const newSet = new Set(prev);
            if (newSet.has(category)) {
                newSet.delete(category);
            } else {
                newSet.add(category);
            }
            return newSet;
        });
    };

    const handleLanguageChange = (lang: string) => {
        if (lang === currentLang) return;
        localStorage.setItem("app_lang", lang);
        window.location.reload();
    };

    if (!isLoaded) return null;

    return (
        <main className="flex h-screen w-screen overflow-hidden relative">
            {/* Loading Overlay */}
            {loading && (
                <div className="absolute inset-0 bg-white/80 backdrop-blur-sm z-50 flex items-center justify-center">
                    <div className="text-center">
                        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
                        <p className="text-gray-700 text-lg font-medium">Loading places from Yandex Maps...</p>
                    </div>
                </div>
            )}

            {/* Fallback Notice */}
            {usingFallback && !loading && (
                <div className="absolute top-4 left-1/2 transform -translate-x-1/2 z-50 bg-yellow-100 border border-yellow-400 text-yellow-800 px-4 py-2 rounded-lg shadow-lg flex items-center gap-2">
                    <span>⚠️</span>
                    <span className="text-sm">Using sample data (API unavailable)</span>
                </div>
            )}

            {/* Sidebar */}
            <Sidebar
                visiblePlaces={visiblePlaces}
                selectedCategories={selectedCategories}
                onToggleCategory={toggleCategory}
                onPlaceClick={(place) => setSelectedPlaceId(place.id)}
                selectedPlaceId={selectedPlaceId}
            />

            {/* Map Area */}
            <div className="flex-1 relative h-full">
                {/* Language Selector Overlay */}
                <div className="absolute top-4 right-16 z-50">
                    <LanguageSelector
                        currentLang={currentLang}
                        onLanguageChange={handleLanguageChange}
                    />
                </div>

                <MapComponent
                    key={currentLang}
                    lang={currentLang as any}
                    visiblePlaces={visiblePlaces}
                    selectedPlaceId={selectedPlaceId}
                    onPlaceClick={(place) => setSelectedPlaceId(place.id)}
                />
            </div>
        </main>
    );
}
