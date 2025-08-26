# Hays Assessment - Currency Converter

A simple and modern currency converter built with React, TypeScript, and Vite, using the free API from [Currencyapi](https://currencyapi.com/).

## Why?

This project is part of the selection process for [Hays](https://www.hays.com.br/). It involves developing a frontend application currency Converter using ReactJS and TypeScript.

![Application Screenshots](https://i.imgur.com/SNIeFQ8.png)

## Features

- **Currency Selection**: Choose from over 170 available currencies
- **Real-time Conversion**: Get current exchange rates
- **Historical Conversion**: Option to convert currencies on specific dates
- **Responsive Interface**: Modern design that works on all devices
- **Form Validation**: Clear error messages and real-time validation
- **Swap Button**: Easily swap source and target currencies

## Technologies Used

- **React 18** with TypeScript
- **Vite** for build and development
- **SCSS** for advanced styling
- **Currencyapi** for currency data and exchange rates

## Prerequisites

- Node.js 16+ 
- npm or yarn
- API key from [Currencyapi](https://currencyapi.com/)

## Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/bernalvinicius/currency-converter.git
   cd currency-converter
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Configure the API key**
   - Create a `.env` file in the project root
   - Add your API key:
   ```env
   VITE_CURRENCY_API_KEY=your_api_key_here
   ```

4. **Run the project**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

5. **Open in browser**
   - Access `http://localhost:5173`

## How to get the API key

1. Visit [Currencyapi](https://currencyapi.com/)
2. Create a free account
3. Get your API key
4. Add the key to the `.env` file

## How to use

1. **Select the source currency** in the "From Currency" field
2. **Select the target currency** in the "To Currency" field
3. **Enter the amount** you want to convert
4. **Optional**: Select a specific date for historical conversion
5. **Click "Convert"** to perform the conversion
6. **Use the "⇄" button** to quickly swap currencies

## Project Structure

```
src/
├── components/
│   ├── CurrencyConverter.tsx    # Main component
│   └── CurrencyConverter.scss   # SCSS styles for the component
├── hooks/
│   └── useCurrencyConverter.ts  # Custom hook for logic
├── services/
│   └── currencyApi.ts           # API services
├── types/
│   └── index.ts                 # TypeScript type definitions
├── App.tsx                      # Root component
└── main.tsx                     # Entry point
```

## Available Scripts

- `npm run dev` - Starts development server
- `npm run build` - Creates production build
- `npm run preview` - Previews production build
- `npm run lint` - Runs the linter

## Technical Features

- **TypeScript**: Static typing for greater security
- **Custom Hooks**: Reusable and organized logic
- **Validation**: Real-time form validation
- **Error Handling**: Clear and informative error messages
- **Responsive**: Design that adapts to different screen sizes
- **Accessibility**: Appropriate labels and semantic structure

## Test Requirements

✅ **Built with React + TypeScript**  
✅ **"From" and "To" currency selectors**  
✅ **Required amount field with validation**  
✅ **Optional date field (no future dates)**  
✅ **Conversion button with validation**  
✅ **Clear error messages**  
✅ **Currency swap button**  
✅ **Result with 2 decimal places**  
✅ **API error handling**  
✅ **Responsive and modern interface**  
✅ **No component libraries used**  
