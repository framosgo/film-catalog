# Film Catalog

A React + Vite project with **Server-Side Rendering (SSR)** that fetches movies from **The Movie Database (TMDb)** API. The project includes a home page with movie carousels and a detailed movie page, along with a wishlist feature.

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Project Setup](#project-setup)
3. [Environment Variables](#environment-variables)
4. [Running the Project](#running-the-project)
5. [Testing](#testing)
6. [Project Structure](#project-structure)
7. [SSR Implementation](#ssr-implementation)
8. [Routes](#routes)

## Prerequisites

Make sure you have installed:

- Node.js >= 22
- npm >= 10
- TMDb API account

## Project Setup

1. Use Node version (NVM)

```bash
nvm use
```

2. Install dependencies

```bash
npm i
```

## Environment Variables

Create a .env file in the root folder and add your TMDb API credentials:

```bash
VITE_TMDB_READ_ACCESS_TOKEN=<YOUR_TMDB_ACCESS_TOKEN>
```

## Running the Project

### Development Mode

Starts the Express server with Vite in middleware mode at `localhost:5173` by default. The server supports SSR.

```bash
npm run dev
```

### Production Mode

1. Build the project

```bash
npm run build
```

2. Serve the production server:

```bash
npm run serve
```

## Testing

The project uses Vitest and React Testing Library.

```bash
npm run test
```

## Project Structure

```bash
src/
├─ components/            # Shared UI components (Carousel, Layout, etc.)
├─ constants/             # Shared constants
├─ contexts/              # React context (AppContext, WishListContext)
├─ features/              # Domain features (FilmCarousel, FilmWishlist)
├─ pages/                 # React pages (HomePage, FilmDetailsPage)
├─ router/                # React Router configuration
├─ styles/                # Base styles
├─ types/                 # Shared types
├─ utils/                 # Helpers and transformations
├─ entry-client.tsx       # Client-side entry point
├─ entry-server.tsx       # Server-side entry point (SSR)
server.tsx                # Server with Express to support SSR

```

## SSR Implementation

The server is built with **Express**, and pages are rendered on the server using `renderToString` from `react-dom/server`.  
Routing during SSR is handled with `StaticRouter` from React Router.

Then, to hydrate the client with server-rendered data, the server injects it into the HTML using a global variable: `window.__SSR_DATA__`.  
This allows the client-side React app to reuse the preloaded data without making duplicate API calls.

## Routes

The application uses React Router for routing. These routes are:

| Route                  | Description                          |
| ---------------------- | ------------------------------------ |
| `/`                    | Home page with 3 carousels of films  |
| `/films/:category/:id` | Film details page by category and ID |
