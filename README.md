# MediCare+ Landing Page

This project is a React-based landing page built with Vite, TypeScript, Tailwind CSS, and shadcn/ui. It also integrates with Supabase.

## Prerequisites

Make sure you have the following installed on your machine:
- [Node.js](https://nodejs.org/) (Version 18 or higher recommended)
- [npm](https://www.npmjs.com/) (comes with Node.js) or [Bun](https://bun.sh/)

## 🚀 Getting Started

Follow these steps to set up and run the project locally:

### 1. Install Dependencies

You can install the required dependencies using `npm`.

```bash
npm install
```

*(Note: A `bun.lockb` file is present, so you can alternatively use `bun install` if you prefer).*

### 2. Environment Variables

The project requires environment variables to connect to services like Supabase.
Ensure that the `.env` file is present in the root directory and contains the necessary keys. 

```env
# Example of what your .env might need (check your Supabase project settings):
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 3. Run the Development Server

Start the local development server with the following command:

```bash
npm run dev
```

Once the server starts, open your browser and navigate to the URL provided in your terminal (typically `http://localhost:5173`). The page will automatically reload if you make any edits.

## 🛠️ Build and Production

To build the application for production:

```bash
npm run build
```
This command bundles the application into the `dist` folder, optimizing it for the best performance.

To preview the production build locally:

```bash
npm run preview
```

## 🧪 Other Available Commands

- **`npm run lint`**: Runs ESLint to identify and report on patterns found in ECMAScript/JavaScript code.
- **`npm run test`**: Runs the test suite using Vitest.
- **`npm run test:watch`**: Runs the test suite in watch mode.

## 📦 Tech Stack

- **Framework:** [React 18](https://react.dev/)
- **Bundler:** [Vite](https://vitejs.dev/)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **UI Components:** [shadcn/ui](https://ui.shadcn.com/)
- **Backend/Database:** [Supabase](https://supabase.com/)
- **Icons:** [Lucide React](https://lucide.dev/)
