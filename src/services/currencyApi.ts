import type { Currency } from '../types';

const API_BASE = 'https://api.currencyapi.com/v3';
// const API_KEY = import.meta.env.VITE_CURRENCY_API_KEY;

// API Response Types
interface CurrencyApiResponse {
  data: Record<string, CurrencyInfo>;
}

interface CurrencyInfo {
  name: string;
  symbol_native: string;
  code: string;
}

interface ConversionRateApiResponse {
  data: Record<string, { value: number }>;
}

interface ConversionRateResponse {
  rate: number;
}

/**
 * Fetch all available currencies.
 */
export async function fetchCurrencies(): Promise<Currency[]> {
  try {
    const response = await fetch(`${API_BASE}/currencies?apikey=${API_KEY}`);
    if (!response.ok) throw new Error('Failed to fetch currencies.');

    const data: CurrencyApiResponse = await response.json();

    // The API returns an object; convert it into an array
    return Object.entries(data.data).map(([code, info]: [string, CurrencyInfo]) => ({
      code,
      name: info.name,
      symbol: info.symbol_native || '',
    }));
  } catch (error) {
    console.error('Error fetching currencies:', error);
    throw error;
  }
}

/**
 * Fetch the conversion rate between two currencies.
 * @param from - Source currency
 * @param to - Target currency
 * @param date - Optional date (YYYY-MM-DD)
 */
export async function fetchConversionRate(
  from: string,
  to: string,
  date?: string
): Promise<ConversionRateResponse> {
  try {
    const endpoint = date
      ? `${API_BASE}/historical?apikey=${API_KEY}&date=${date}&base_currency=${from}&currencies=${to}`
      : `${API_BASE}/latest?apikey=${API_KEY}&base_currency=${from}&currencies=${to}`;

    const response = await fetch(endpoint);
    if (!response.ok) throw new Error('Failed to fetch conversion rate.');

    const data: ConversionRateApiResponse = await response.json();
    const rate = data.data[to]?.value;

    if (!rate) throw new Error('Conversion rate not found.');
    return { rate };
  } catch (error) {
    console.error('Error fetching conversion rate:', error);
    throw error;
  }
}
