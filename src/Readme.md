# Currency Converter

A simple currency converter app originally built with HTML, CSS, and JavaScript — fully migrated to **TypeScript** and bundled with **Vite** for fast modern development.

Reference: https://www.youtube.com/watch?v=kAiX0itnonM&t=31235s  
Original source: Codesistency (YouTube tutorial)

## Overview

This app fetches real-time exchange rates from the ExchangeRate API and allows users to convert between currencies. It dynamically populates `<select>` dropdowns with available currencies, and performs live conversions using `fetch` and TypeScript DOM typings.

## Tech Stack

- Vite (TypeScript template)
- HTML
- CSS
- TypeScript
- Fetch API

## TypeScript Migration Notes

- Strict DOM typing used (`as HTMLInputElement`, `as HTMLFormElement`, etc.)
- Error handling with `unknown` type and `instanceof Error` guards
- All logic written in `main.ts` using modern ES modules
- Modular and scalable structure for future feature additions

## Folder Structure

- `index.html` — App layout and form
- `src/style.css` — Custom styles
- `src/main.ts` — Core TypeScript logic

## API Used

https://api.exchangerate-api.com/v4/latest/USD  
Provides exchange rates for base currency conversion.

## How to Run Locally

1. Clone the repository
2. Navigate into the project folder
3. Run `npm install` to install dependencies
4. Run `npm run dev` to start the Vite development server
5. Open `http://localhost:5173` in your browser

## Scripts

- `npm run dev` — Start local dev server
- `npm run build` — Create production build
- `npm run preview` — Preview production build locally

## License

For learning and practice purposes only. Original inspiration from Codesistency.

# Currency Converter

A simple currency converter app originally built with HTML, CSS, and JavaScript — fully migrated to **TypeScript** and bundled with **Vite** for fast modern development.

Reference: https://www.youtube.com/watch?v=kAiX0itnonM&t=31235s  
Original source: Codesistency (YouTube tutorial)

## Overview

This app fetches real-time exchange rates from the ExchangeRate API and allows users to convert between currencies. It dynamically populates `<select>` dropdowns with available currencies, and performs live conversions using `fetch` and TypeScript DOM typings.

## Tech Stack

- Vite (TypeScript template)
- HTML
- CSS
- TypeScript
- Fetch API

## TypeScript Migration Notes

- Strict DOM typing used (`as HTMLInputElement`, `as HTMLFormElement`, etc.)
- Error handling with `unknown` type and `instanceof Error` guards
- All logic written in `main.ts` using modern ES modules
- Modular and scalable structure for future feature additions

## Folder Structure

- `index.html` — App layout and form
- `src/style.css` — Custom styles
- `src/main.ts` — Core TypeScript logic

## API Used

https://api.exchangerate-api.com/v4/latest/USD  
Provides exchange rates for base currency conversion.

## How to Run Locally

1. Clone the repository
2. Navigate into the project folder
3. Run `npm install` to install dependencies
4. Run `npm run dev` to start the Vite development server
5. Open `http://localhost:5173` in your browser

## Scripts

- `npm run dev` — Start local dev server
- `npm run build` — Create production build
- `npm run preview` — Preview production build locally

## License

For learning and practice purposes only. Original inspiration from Codesistency.
