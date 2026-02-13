# AI SaaS Platform

A production-ready Enterprise AI Platform built with Next.js 14, Supabase, and Tailwind CSS.

## 🚀 Features

-   **Next.js 14 App Router**: Modern, server-first architecture.
-   **Authentication**: Secure Email/Password & OAuth via Supabase.
-   **AI Integration**: Chat interface ready for OpenAI/LLM connection.
-   **Dashboard**: Protected user workspace with sidebar navigation.
-   **Styling**: Beautiful UI with Tailwind CSS & Shadcn components.
-   **Type Safety**: Full TypeScript support.

## 🛠️ Tech Stack

-   **Frontend**: Next.js 14, React 18, Tailwind CSS v4.
-   **Backend**: Next.js API Routes (Serverless/Edge).
-   **Database**: Supabase (PostgreSQL).
-   **Auth**: Supabase Auth (SSR).
-   **Icons**: Lucide React.
-   **Validation**: Zod + React Hook Form.

## 🏁 Getting Started

### 1. Prerequisites

-   Node.js 18+ installed.
-   A free [Supabase](https://supabase.com/) account.

### 2. Environment Setup

Copy the example env file:
```bash
cp .env.local.example .env.local
```
Update `.env.local` with your Supabase credentials:
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

### 3. Installation

```bash
npm install
```

### 4. Run Locally

```bash
npm run dev
```
Visit `http://localhost:3000` to see the app.

---

## 📦 Deployment Guide

### Deploy Frontend (Vercel)

1.  Push your code to **GitHub**.
2.  Go to [Vercel Dashboard](https://vercel.com/new).
3.  Import your repository.
4.  In "Environment Variables", add:
    -   `NEXT_PUBLIC_SUPABASE_URL`
    -   `NEXT_PUBLIC_SUPABASE_ANON_KEY`
5.  Click **Deploy**.

### Database Setup (Supabase)

1.  Create a new project on Supabase.
2.  Go to **Authentication** -> **Providers** -> Enable **Email/Password**.
3.  (Optional) Enable Google/GitHub OAuth.
4.  Copy the URL and Key to your `.env` and Vercel.

---

## 🔒 Security

-   **Middleware**: Protected routes (`/dashboard`) leverage Next.js Middleware.
-   **RLS Policies**: Ensure you enable Row Level Security (RLS) on your Supabase tables.

## 📂 Project Structure

```
/src
  /app
    /(auth)       # Public auth routes (login/signup)
    /(dashboard)  # Protected app routes
    /api          # Backend API endpoints
  /components
    /ui           # Reusable UI components
    /layout       # Global layout components (Navbar, Sidebar)
  /lib            # Utilities and Clients (Supabase)
```

## 🤝 Contributing

Contributions are welcome! Please fork the repository and submit a pull request.
