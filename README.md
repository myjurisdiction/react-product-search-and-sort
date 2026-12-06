# React Product Search and Sort

A React and TypeScript application that demonstrates product search, sorting, and efficient API request management using the DummyJSON public API.

The project focuses on implementing common frontend engineering patterns without relying on third-party data-fetching libraries.

## Features

- Fetch and display products from a public REST API.
- Search products by keyword.
- Debounced search input to reduce unnecessary API calls.
- Conditional API fetching based on search input length.
- Sort products by price in ascending and descending order.
- Combine search and sorting parameters.
- Display the total number of matching products.
- Minimal and responsive user interface using inline styling.

## Tech Stack

- React
- TypeScript
- JavaScript (ES6+)
- Fetch API
- DummyJSON REST API
- CSS (Inline Styling)
- Vite

## Core Engineering Concepts

- Debouncing
- Conditional API fetching
- React state management
- Controlled components
- React hooks
- Effect dependency management
- Asynchronous data fetching
- Server-side search and sorting
- Separation of concerns

## API Endpoints

Base URL: `https://dummyjson.com`

| Operation           | Endpoint                                          |
| ------------------- | ------------------------------------------------- |
| Fetch products      | `/products`                                       |
| Search products     | `/products/search?q=phone`                        |
| Ascending sort      | `/products?sortBy=price&order=asc`                |
| Descending sort     | `/products?sortBy=price&order=desc`               |
| Search with sorting | `/products/search?q=phone&sortBy=price&order=asc` |

API Documentation: https://dummyjson.com/docs/products

## Search Behaviour

- Fetch the default product list on initial render.
- Avoid unnecessary API calls when the search input is below the minimum character threshold.
- Execute the search request after the debounce interval.
- Reset the debounce timer whenever the user continues typing.
- Fetch the default product list when the search input is cleared.
- Apply sorting to the current search results.

## Getting Started

Clone the repository:

```bash
git clone https://github.com/<username>/react-product-search-and-sort.git
```

Navigate to the project directory:

```bash
cd react-product-search-and-sort
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

## Future Enhancements

- Request cancellation using AbortController.
- Race condition handling.
- Client-side response caching with TTL.
- Server-side pagination.
- Loading, error, and empty states.
- URL-based search and sorting parameters.
- Reusable custom hooks for data fetching.
- Unit and integration testing.

## Learning Objectives

The objective of this project is to understand how production-grade search interfaces manage user input, optimise network requests, synchronise application state, and handle asynchronous operations efficiently using native React and browser APIs.
