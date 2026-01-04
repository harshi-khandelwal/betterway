# BETTERWAY

A mini e-commerce application built using React functional components and Vite. The app implements product listing, filtering, sorting, cart management, and debounced search without using any UI libraries.

## Features

- Product listing using an external API (with fallback support)
- Display of product name, price, category, and stock status
- Search products by name (debounced)
- Filter products by category
- Sort products by price (low to high, high to low)
- Clear all filters functionality
- Add, remove, and update cart items
- Quantity capped by available stock
- Cart persistence using localStorage
- Total price displayed with two decimal places
- Clean and responsive UI using plain CSS

## Tech Stack

- React (Functional Components, Hooks)
- Vite
- JavaScript (ES6+)
- CSS (No UI libraries)


## Setup Instructions

1. Clone the repository  
   `git clone <repository-url>`

2. Install dependencies  
   `npm install`

3. Run the application  
   `npm run dev`

4. Open the app at  
   `http://localhost:5173`

## Notes

- The application uses a primary API with an automatic fallback mechanism.
- Filters are implemented as controlled components to keep UI and state in sync.
- Performance optimizations include debounced search and memoized filtering.

## Author

Harshi Khandelwal


