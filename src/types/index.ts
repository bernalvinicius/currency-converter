export interface Currency {
  code: string;
  name: string;
  symbol: string;
}

export interface ConversionForm {
  fromCurrency: string;
  toCurrency: string;
  amount: number;
  date?: string;
}

export interface ConversionResult {
  fromCurrency: string;
  toCurrency: string;
  amount: number;
  rate: number;
  result: number;
  date?: string;
}

export interface ApiError {
  message: string;
  code?: string;
} 