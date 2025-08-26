import { useState, useEffect, useCallback } from 'react';
import { fetchCurrencies, fetchConversionRate } from '../services/currencyApi';

interface Currency {
  code: string;
  name: string;
  symbol: string;
}

interface ConversionForm {
  fromCurrency: string;
  toCurrency: string;
  amount: number;
  date?: string;
}

interface ConversionResult {
  fromCurrency: string;
  toCurrency: string;
  amount: number;
  rate: number;
  result: number;
  date?: string;
}

interface ApiError {
  message: string;
  code?: string;
}

/**
 * Custom hook for managing currency conversion functionality.
 *
 * This hook provides state management and business logic for:
 * - Loading available currencies from the API
 * - Managing form state for currency conversion
 * - Handling currency conversion requests
 * - Managing loading states and error handling
 * - Form validation and currency swapping
 *
 * @returns {Object} Object containing all hook functionality and state
 * @returns {Currency[]} returns.currencies - Array of available currencies
 * @returns {ConversionForm} returns.form - Current form state
 * @returns {boolean} returns.loading - Loading state for API requests
 * @returns {ApiError | null} returns.error - Current error state
 * @returns {ConversionResult | null} returns.conversionResult - Last conversion result
 * @returns {Function} returns.convertCurrency - Function to convert currencies
 * @returns {Function} returns.swapCurrencies - Function to swap selected currencies
 * @returns {Function} returns.updateForm - Function to update form fields
 * @returns {Function} returns.resetForm - Function to reset form to initial state
 * @returns {Function} returns.isFormValid - Function to check if form is valid
 *
 * @example
 * ```tsx
 * const {
 *   currencies,
 *   form,
 *   loading,
 *   error,
 *   conversionResult,
 *   convertCurrency,
 *   swapCurrencies,
 *   updateForm,
 *   resetForm,
 *   isFormValid
 * } = useCurrencyConverter();
 * ```
 */
export const useCurrencyConverter = () => {
  const [currencies, setCurrencies] = useState<Currency[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<ApiError | null>(null);
  const [conversionResult, setConversionResult] =
    useState<ConversionResult | null>(null);
  const [form, setForm] = useState<ConversionForm>({
    fromCurrency: '',
    toCurrency: '',
    amount: 0,
    date: undefined,
  });

  /**
   * Loads available currencies from the API when the component mounts.
   * Sets loading state and handles any errors that occur during the request.
   */
  useEffect(() => {
    const loadCurrencies = async () => {
      try {
        setLoading(true);
        const currenciesData = await fetchCurrencies();
        setCurrencies(currenciesData);
        setError(null);
      } catch {
        setError({ message: 'Failed to load currencies' });
      } finally {
        setLoading(false);
      }
    };

    loadCurrencies();
  }, []);

  /**
   * Converts currencies based on the current form state.
   *
   * This function:
   * - Validates that all required fields are filled
   * - Ensures selected currencies are different
   * - Makes API request to get conversion rate
   * - Calculates the final conversion result
   * - Updates state with results or error
   *
   * @throws {Error} When API request fails or validation fails
   */
  const convertCurrency = useCallback(async () => {
    if (!form.fromCurrency || !form.toCurrency || form.amount <= 0) {
      setError({
        message: 'Please fill all required fields with valid values',
      });
      return;
    }

    // Validate that currencies are different
    if (form.fromCurrency === form.toCurrency) {
      setError({
        message: 'Please select different currencies for conversion',
      });
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const rateResponse = await fetchConversionRate(
        form.fromCurrency,
        form.toCurrency,
        form.date
      );

      const result: ConversionResult = {
        fromCurrency: form.fromCurrency,
        toCurrency: form.toCurrency,
        amount: form.amount,
        rate: rateResponse.rate,
        result: form.amount * rateResponse.rate,
        date: form.date,
      };

      setConversionResult(result);
    } catch {
      setError({ message: 'Failed to convert currency' });
    } finally {
      setLoading(false);
    }
  }, [form]);

  /**
   * Swaps the selected currencies between "From" and "To" fields.
   *
   * This function:
   * - Only works when both currencies are selected and different
   * - Swaps the currency values in the form state
   * - Clears any previous conversion results
   * - Clears any previous errors
   *
   * @example
   * // If form has USD -> EUR, calling this will make it EUR -> USD
   * swapCurrencies();
   */
  const swapCurrencies = useCallback(() => {
    if (
      form.fromCurrency &&
      form.toCurrency &&
      form.fromCurrency !== form.toCurrency
    ) {
      setForm((prev) => ({
        ...prev,
        fromCurrency: prev.toCurrency,
        toCurrency: prev.fromCurrency,
      }));
      setConversionResult(null);
      setError(null);
    }
  }, [form]);

  /**
   * Updates a specific field in the conversion form.
   *
   * This function:
   * - Updates the specified form field with the new value
   * - Clears errors when currency selections change
   * - Clears previous conversion results when form changes
   * - Maintains form state immutability
   *
   * @param field - The form field to update (fromCurrency, toCurrency, amount, or date)
   * @param value - The new value for the field
   *
   * @example
   * updateForm('fromCurrency', 'USD');
   * updateForm('amount', 100);
   * updateForm('date', '2024-01-15');
   */
  const updateForm = useCallback(
    (field: keyof ConversionForm, value: string | number) => {
      setForm((prev) => {
        const newForm = { ...prev, [field]: value };

        // Clear error when user changes selection
        if (field === 'fromCurrency' || field === 'toCurrency') {
          setError(null);
        }

        return newForm;
      });
      setConversionResult(null);
    },
    []
  );

  /**
   * Resets the form to its initial state.
   *
   * This function:
   * - Clears all form fields (currencies, amount, date)
   * - Clears any conversion results
   * - Clears any error messages
   * - Returns form to pristine state
   *
   * @example
   * resetForm(); // Form is now empty and ready for new input
   */
  const resetForm = useCallback(() => {
    setForm({
      fromCurrency: '',
      toCurrency: '',
      amount: 0,
      date: undefined,
    });
    setConversionResult(null);
    setError(null);
  }, []);

  /**
   * Checks if the current form state is valid for conversion.
   *
   * A form is considered valid when:
   * - Both currencies are selected (not empty strings)
   * - Amount is greater than 0
   * - Selected currencies are different from each other
   *
   * @returns {boolean} True if form is valid, false otherwise
   *
   * @example
   * if (isFormValid()) {
   *   // Form is ready for conversion
   *   convertCurrency();
   * }
   */
  const isFormValid = useCallback(() => {
    return (
      form.fromCurrency &&
      form.toCurrency &&
      form.amount > 0 &&
      form.fromCurrency !== form.toCurrency
    );
  }, [form]);

  return {
    currencies,
    form,
    loading,
    error,
    conversionResult,
    convertCurrency,
    swapCurrencies,
    updateForm,
    resetForm,
    isFormValid,
  };
};
