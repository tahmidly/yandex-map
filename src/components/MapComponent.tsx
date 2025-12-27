"use client";

import { useEffect, useRef } from "react";
import { Place, categoryColors, categoryIcons } from "@/data/places";

declare global {
    interface Window {
        ymaps: any;
    }
}

interface MapComponentProps {
    visiblePlaces: Place[];
    selectedPlaceId?: string;
    onPlaceClick: (place: Place) => void;
    lang?: "en_US" | "ru_RU";
}

// Map Yandex locales
const LOCALE_MAP: Record<string, string> = {
    en: "en_US",
    ru: "ru_RU",
};

export default function MapComponent({
    visiblePlaces,
    selectedPlaceId,
    onPlaceClick,
    lang = "en", // Default to English
}: MapComponentProps) {
    const mapRef = useRef<HTMLDivElement>(null);
    const mapInstanceRef = useRef<any>(null);
    const objectManagerRef = useRef<any>(null);
    const currentLangRef = useRef<string>(lang);

    // Initialize Map
    useEffect(() => {
        // If language changed, we need to fully reload the API?
        // Yandex Maps API doesn't support dynamic language switching without reload.
        // However, reloading the script on a SPA is tricky.
        // Best approach: If we detect a language change that requires a DIFFERENT API script, we might need to refresh or handle it carefully.
        // For now, let's allow the prop to control the INITIAL load.
        // True hot-swapping requires destroying the instance and the script tag.

        // Check if we need to reload
        if (currentLangRef.current !== lang) {
            // This is complex. For simplicity in this demo, we might just reload the page or warn.
            // But let's try to handle it if possible.
            // Actually, simpler: Just use the prop for the URL generation.
        }
        currentLangRef.current = lang;

        const loadYandexMaps = () => {
            // Check if ANY ymaps is loaded. If loaded with wrong lang, we have a problem.
            // But we can check window.ymaps.meta (if available) or generic check.

            // Force reload if we want hot switching?
            // Let's stick to standard loading for now.

            if (window.ymaps) {
                // Should check alignment of lang, but assuming consistent environment for now
                initMap();
                return;
            }

            // Determine locale.
            // If user wants Arabic, Yandex Maps API supports 'en_US' (English is often used in Gulf/Arabic regions for business maps if native AR isn't main priority on Yandex).
            // NOTE: Yandex DOES support 'tr_TR' and 'he_IL', but 'ar_AE' is not in standard list.
            // We'll use 'en_US' for "ar" for map tiles text unless we find better.
            // However, we can use "lang=en_US" and maybe rely on browser preferences?
            // Let's map 'ar' -> 'en_US' based on standard Yandex docs availability, unless user insists on Arabic tiles (which may not exist).
            // Wait, 'en_US' is safest fallback.

            const yandexLang = LOCALE_MAP[lang] || "en_US";

            const script = document.createElement("script");
            script.src = `https://api-maps.yandex.ru/2.1/?apikey=9cce2162-7f27-4961-84cb-4ba5e4bc6d89&lang=${yandexLang}`;
            script.async = true;
            script.onload = () => {
                window.ymaps.ready(initMap);
            };
            document.head.appendChild(script);
        };

        const initMap = () => {
            if (!mapRef.current || mapInstanceRef.current) return;

            mapInstanceRef.current = new window.ymaps.Map(mapRef.current, {
                center: [55.751574, 37.573856],
                zoom: 11,
                controls: ["zoomControl", "fullscreenControl"],
            });

            // Initialize ObjectManager
            objectManagerRef.current = new window.ymaps.ObjectManager({
                clusterize: true,
                gridSize: 32,
                clusterDisableClickZoom: false,
            });

            // Define default options
            // We use 'default#image' because we bake the icon into the SVG image itself
            objectManagerRef.current.objects.options.set({
                iconLayout: "default#image",
                iconImageSize: [50, 50],
                iconImageOffset: [-25, -25],
            });

            objectManagerRef.current.clusters.options.set({
                preset: 'islands#invertedBlueClusterIcons',
                groupByCoordinates: false,
            });

            mapInstanceRef.current.geoObjects.add(objectManagerRef.current);

            // Handle object clicks
            objectManagerRef.current.objects.events.add(["click"], (e: any) => {
                const objectId = e.get("objectId");
                const object = objectManagerRef.current.objects.getById(objectId);
                if (object) {
                    const place = visiblePlaces.find(p => p.id === object.properties.placeId);
                    if (place) {
                        onPlaceClick(place);
                    }
                }
            });

            // Initial render - slight delay to ensure OM is ready
            setTimeout(() => {
                updateMarkers();
            }, 100);
        };

        loadYandexMaps();

        return () => {
            if (mapInstanceRef.current) {
                mapInstanceRef.current.destroy();
                mapInstanceRef.current = null;
            }
        };
    }, []);

    // Update Markers whenever visiblePlaces changes
    useEffect(() => {
        updateMarkers(); // This calls the function that uses the ref
    }, [visiblePlaces]); // React to prop changes

    // Handle Selection Change
    useEffect(() => {
        if (selectedPlaceId && mapInstanceRef.current && objectManagerRef.current) {
            const selectedPlace = visiblePlaces.find((p) => p.id === selectedPlaceId);

            // Reset all objects to default size
            objectManagerRef.current.objects.each((obj: any) => {
                // Standard size
                objectManagerRef.current.objects.setObjectOptions(obj.id, {
                    iconImageSize: [50, 50],
                    iconImageOffset: [-25, -25],
                    zIndex: 1,
                });
            });

            // Find and highlight selected
            let selectedObjectId = null;
            objectManagerRef.current.objects.each((obj: any) => {
                if (obj.properties.placeId === selectedPlaceId) {
                    selectedObjectId = obj.id;
                }
            });

            if (selectedObjectId !== null) {
                // Larger size for selected
                objectManagerRef.current.objects.setObjectOptions(selectedObjectId, {
                    iconImageSize: [60, 60],
                    iconImageOffset: [-30, -30],
                    zIndex: 1000,
                });
            }

            if (selectedPlace) {
                mapInstanceRef.current.panTo(selectedPlace.coordinates, {
                    duration: 500,
                }).then(() => {
                    // zoom is optional
                });
            }
        }
    }, [selectedPlaceId, visiblePlaces]);


    // Robust SVG Generator with Embedded Icon
    const getSvgIcon = (color: string, iconChar: string) => {
        // SVG with circle and centered text
        // 50x50 viewbox to match size
        const svgString = `
        <svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" viewBox="0 0 50 50">
          <circle cx="25" cy="25" r="23" fill="${color}" stroke="white" stroke-width="3"/>
          <style>
             .emoji { font: 24px Arial, sans-serif; fill: white; dominant-baseline: central; text-anchor: middle; }
          </style>
          <text x="50%" y="54%" class="emoji">${iconChar}</text>
        </svg>
      `.trim();

        return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgString)}`;
    };


    const updateMarkers = () => {
        if (!objectManagerRef.current || !window.ymaps) return;

        const features = visiblePlaces.map((place, index) => {
            const color = categoryColors[place.category];
            const iconChar = categoryIcons[place.category];
            // Pass both color and icon to generator
            const iconHref = getSvgIcon(color, iconChar);

            return {
                type: "Feature",
                id: index,
                geometry: {
                    type: "Point",
                    coordinates: place.coordinates,
                },
                properties: {
                    placeId: place.id,
                    // iconContent is no longer needed since it's in the image
                    hintContent: place.name,
                    balloonContentHeader: place.name,
                    balloonContentBody: `${place.category} - ${place.address || ''}`,
                },
                options: {
                    iconLayout: "default#image", // Simple image layout
                    iconImageHref: iconHref,
                    iconImageSize: [50, 50],
                    iconImageOffset: [-25, -25],
                }
            };
        });

        objectManagerRef.current.objects.removeAll();
        objectManagerRef.current.objects.add({
            type: "FeatureCollection",
            features: features,
        });
    };

    return <div ref={mapRef} className="w-full h-full" />;
}
