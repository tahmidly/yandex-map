// Service to fetch places from Yandex Maps API via our Next.js API route
import { Place, PlaceCategory } from '@/data/places';

interface YandexFeature {
  type: string;
  geometry: {
    type: string;
    coordinates: [number, number]; // [lon, lat]
  };
  properties: {
    name?: string;
    description?: string;
    CompanyMetaData?: {
      id: string;
      name: string;
      Categories?: Array<{ name: string; class?: string }>;
      address?: string;
      Phones?: Array<{ formatted: string }>;
    };
    GeocoderMetaData?: {
      text?: string;
      kind?: string;
    };
  };
}

interface YandexResponse {
  features: YandexFeature[];
}

/**
 * Fetch places from Yandex Maps API via our server-side proxy
 */
export async function searchPlaces(
  text: string,
  ll?: string,
  spn?: string,
  results: number = 50
): Promise<Place[]> {
  try {
    const params = new URLSearchParams({
      text,
      results: String(results),
      type: 'biz',
      lang: 'en_US',
    });

    if (ll) params.set('ll', ll);
    if (spn) params.set('spn', spn);

    const response = await fetch(`/api/yandex-search?${params}`);

    if (!response.ok) {
      const error = await response.json();
      console.error('API error:', error);
      throw new Error(error.error || 'Failed to fetch places');
    }

    const data: YandexResponse = await response.json();

    return transformYandexData(data.features || []);
  } catch (error) {
    console.error('Error fetching places:', error);
    return [];
  }
}

/**
 * Transform Yandex API response to our Place format
 */
function transformYandexData(features: YandexFeature[]): Place[] {
  return features.map((feature, index) => {
    const props = feature.properties;
    const coords = feature.geometry.coordinates;
    const companyData = props.CompanyMetaData;

    // Get name
    const name = companyData?.name || props.name || 'Unknown Place';

    // Get category
    const category = mapYandexCategory(companyData?.Categories);

    // Get address
    const address = props.description || companyData?.address || '';

    // Generate ID
    const id = companyData?.id || `place-${index}-${Date.now()}`;

    return {
      id,
      name,
      category,
      coordinates: [coords[1], coords[0]] as [number, number], // Convert [lon,lat] to [lat,lon]
      address,
      rating: generateRating(), // Yandex API doesn't always provide ratings
    };
  });
}

/**
 * Map Yandex categories to our PlaceCategory types
 */
function mapYandexCategory(categories?: Array<{ name: string; class?: string }>): PlaceCategory {
  if (!categories || categories.length === 0) return 'restaurant';

  const categoryName = categories[0].name.toLowerCase();
  const categoryClass = categories[0].class?.toLowerCase() || '';

  // Map to our categories
  if (categoryName.includes('restaurant') || categoryName.includes('cafe') || categoryName.includes('food')) {
    return 'restaurant';
  }
  if (categoryName.includes('hospital') || categoryName.includes('clinic') || categoryName.includes('medical')) {
    return 'hospital';
  }
  if (categoryName.includes('shop') || categoryName.includes('mall') || categoryName.includes('store')) {
    return 'shopping';
  }
  if (categoryName.includes('museum') || categoryName.includes('gallery')) {
    return 'museum';
  }
  if (categoryName.includes('hotel') || categoryName.includes('accommodation')) {
    return 'hotel';
  }
  if (categoryName.includes('school') || categoryName.includes('university') || categoryName.includes('education')) {
    return 'school';
  }
  if (categoryName.includes('park') || categoryName.includes('garden')) {
    return 'park';
  }
  if (categoryName.includes('tourist') || categoryName.includes('attraction') || categoryName.includes('monument')) {
    return 'tourist';
  }

  // Default to restaurant for businesses
  return 'restaurant';
}

/**
 * Generate a random rating (since Yandex doesn't always provide it)
 */
function generateRating(): number {
  return Number((4.0 + Math.random() * 1.0).toFixed(1));
}

/**
 * Search for multiple categories in Moscow
 */
export async function searchByCategories(categories: string[]): Promise<Place[]> {
  const moscowCenter = '37.573856,55.751574'; // lon,lat
  const searchSpan = '0.5,0.3';

  const promises = categories.map(category =>
    searchPlaces(category, moscowCenter, searchSpan, 20)
  );

  const results = await Promise.all(promises);
  const allPlaces = results.flat();

  // Deduplicate by ID
  const uniquePlaces = Array.from(
    new Map(allPlaces.map(place => [place.id, place])).values()
  );

  return uniquePlaces;
}
