import { NextRequest, NextResponse } from 'next/server';

const YANDEX_API_KEY = '9cce2162-7f27-4961-84cb-4ba5e4bc6d89';
const YANDEX_API_URL = 'https://search-maps.yandex.ru/v1/';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const text = searchParams.get('text') || 'restaurant';
    const ll = searchParams.get('ll') || '37.573856,55.751574'; // Moscow center (lon,lat)
    const spn = searchParams.get('spn') || '0.5,0.3';
    const lang = searchParams.get('lang') || 'en_US';
    const results = searchParams.get('results') || '50';
    const type = searchParams.get('type') || 'biz'; // biz for businesses

    // Build Yandex API URL
    const yandexUrl = new URL(YANDEX_API_URL);
    yandexUrl.searchParams.set('apikey', YANDEX_API_KEY);
    yandexUrl.searchParams.set('text', text);
    yandexUrl.searchParams.set('ll', ll);
    yandexUrl.searchParams.set('spn', spn);
    yandexUrl.searchParams.set('lang', lang);
    yandexUrl.searchParams.set('results', results);
    yandexUrl.searchParams.set('type', type);

    console.log('Fetching from Yandex:', yandexUrl.toString());

    const response = await fetch(yandexUrl.toString());

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Yandex API error:', response.status, errorText);
      return NextResponse.json(
        { error: `Yandex API error: ${response.status}`, details: errorText },
        { status: response.status }
      );
    }

    const data = await response.json();

    return NextResponse.json(data);
  } catch (error) {
    console.error('Server error:', error);
    return NextResponse.json(
      { error: 'Internal server error', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}
