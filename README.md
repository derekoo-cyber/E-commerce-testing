# E-commerce Testing API

A small, RESTful backend API for managing a product catalog. This project serves as a testing ground for e-commerce backend functionality, supporting full CRUD operations and category-based filtering.

## Technology Stack
- **Node.js**: JavaScript runtime environment powering the backend.
- **Express.js**: Lightweight and fast web framework used for setting up the API routes and middleware.

## Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Run the server
```bash
# Production
npm start

# Development (auto-reload)
npm run dev
```

The server will run on `http://localhost:3000`.

## Features
- **In-memory data store**: Uses a simple JavaScript array to mock a database for quick testing.
- **CRUD Operations**: Create, Read, Update, and Delete endpoints for products.
- **Filtering**: Fetch products based on specific categories.
- **Custom Middleware**: Includes a custom request logger to monitor incoming API traffic.

## Project Structure
```
├── data/
│   └── products.js      # In-memory data store
├── middleware/
│   └── logger.js        # Custom request logger
├── routes/
│   └── products.js      # Product CRUD routes (Express Router)
├── server.js            # App entry point
└── package.json         # Project metadata and scripts
```
