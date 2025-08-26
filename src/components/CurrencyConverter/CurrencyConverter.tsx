import React from 'react';
import './CurrencyConverter.scss';
import { useCurrencyConverter } from '../../hooks';

export const CurrencyConverter: React.FC = () => {
  const {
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
  } = useCurrencyConverter();

  /**
   * Handles the form submission for currency conversion.
   * Prevents default form behavior and triggers the conversion process.
   *
   * @param e - The form submission event
   */
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    convertCurrency();
  };

  /**
   * Swaps the selected currencies between "From" and "To" fields.
   * Only works when both currencies are selected and they are different.
   * Clears any previous conversion results and errors.
   */
  const handleSwap = () => {
    if (
      form.fromCurrency &&
      form.toCurrency &&
      form.fromCurrency !== form.toCurrency
    ) {
      swapCurrencies();
    }
  };

  /**
   * Formats a number to display with exactly 2 decimal places.
   * This ensures consistent display format for currency values,
   * even if the original number has more or fewer decimal places.
   *
   * @param num - The number to format
   * @returns The formatted number with exactly 2 decimal places
   *
   * @example
   * formatNumber(123.456) // returns 123.46
   * formatNumber(123.4)   // returns 123.40
   * formatNumber(123)     // returns 123.00
   */
  const formatNumber = (num: number) => {
    return Number(num.toFixed(2));
  };

  /**
   * Gets the current date in YYYY-MM-DD format for the date input.
   * This ensures that users cannot select future dates for historical conversions.
   * The date is used as the maximum allowed value in the date input field.
   *
   * @returns The current date in YYYY-MM-DD format
   *
   * @example
   * getMaxDate() // returns "2024-01-15" (current date)
   */
  const getMaxDate = () => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  };

  /**
   * Filters the available currencies to exclude a specific currency.
   * This prevents users from selecting the same currency in both "From" and "To" fields.
   * The function is used to dynamically update the "To Currency" dropdown options.
   *
   * @param excludeCurrency - The currency code to exclude from the list
   * @returns An array of currencies excluding the specified currency
   *
   * @example
   * // If USD is selected in "From Currency"
   * getFilteredCurrencies("USD") // returns all currencies except USD
   */
  const getFilteredCurrencies = (excludeCurrency: string) => {
    return currencies.filter((currency) => currency.code !== excludeCurrency);
  };

  return (
    <div className="currency-converter">
      <h1>Currency Converter</h1>

      <form onSubmit={handleSubmit} className="converter-form">
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="fromCurrency">From Currency *</label>
            <select
              id="fromCurrency"
              value={form.fromCurrency}
              onChange={(e) => updateForm('fromCurrency', e.target.value)}
              required
              className={
                form.fromCurrency &&
                form.toCurrency &&
                form.fromCurrency === form.toCurrency
                  ? 'error'
                  : ''
              }
            >
              <option value="">Select currency</option>
              {currencies.map((currency) => (
                <option key={currency.code} value={currency.code}>
                  {currency.code} - {currency.name}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={handleSwap}
            className="swap-btn"
            disabled={
              !form.fromCurrency ||
              !form.toCurrency ||
              form.fromCurrency === form.toCurrency
            }
            title="Swap currencies"
          >
            ⇄
          </button>

          <div className="form-group">
            <label htmlFor="toCurrency">To Currency *</label>
            <select
              id="toCurrency"
              value={form.toCurrency}
              onChange={(e) => updateForm('toCurrency', e.target.value)}
              required
              className={
                form.fromCurrency &&
                form.toCurrency &&
                form.fromCurrency === form.toCurrency
                  ? 'error'
                  : ''
              }
            >
              <option value="">Select currency</option>
              {getFilteredCurrencies(form.fromCurrency).map((currency) => (
                <option key={currency.code} value={currency.code}>
                  {currency.code} - {currency.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="amount">Amount *</label>
            <input
              type="number"
              id="amount"
              value={form.amount || ''}
              onChange={(e) =>
                updateForm('amount', parseFloat(e.target.value) || 0)
              }
              step="0.01"
              min="0.01"
              required
              placeholder="Enter amount"
            />
          </div>

          <div className="form-group">
            <label htmlFor="date">Date (Optional)</label>
            <input
              type="date"
              id="date"
              value={form.date || ''}
              onChange={(e) => updateForm('date', e.target.value)}
              max={getMaxDate()}
            />
          </div>
        </div>

        {error && <div className="error-message">{error.message}</div>}

        <div className="form-actions">
          <button
            type="submit"
            className="convert-btn"
            disabled={loading || !isFormValid()}
          >
            {loading ? 'Converting...' : 'Convert'}
          </button>

          <button type="button" onClick={resetForm} className="reset-btn">
            Reset
          </button>
        </div>
      </form>

      {conversionResult && (
        <div className="conversion-result">
          <h2>Conversion Result</h2>
          <div className="result-details">
            <div className="result-row">
              <span className="label">From:</span>
              <span className="value">
                {formatNumber(conversionResult.amount)}{' '}
                {conversionResult.fromCurrency}
              </span>
            </div>
            <div className="result-row">
              <span className="label">To:</span>
              <span className="value">
                {formatNumber(conversionResult.result)}{' '}
                {conversionResult.toCurrency}
              </span>
            </div>
            <div className="result-row">
              <span className="label">Exchange Rate:</span>
              <span className="value">
                1 {conversionResult.fromCurrency} ={' '}
                {formatNumber(conversionResult.rate)}{' '}
                {conversionResult.toCurrency}
              </span>
            </div>
            {conversionResult.date && (
              <div className="result-row">
                <span className="label">Date:</span>
                <span className="value">{conversionResult.date}</span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
