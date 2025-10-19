# Tiny Todo App ( used route API & imitated react-query )

Mini Todo application built with Next.js API routes, React, and TypeScript.  
Data fetching is handled via API routes and a custom reactive cache inspired by React Query, allowing components to auto-update without making the parent component client-only.  
Server Actions could simplify this, but implementing a subscription-based cache demonstrates the underlying mechanics more explicitly.

## Features

- Add and view todos
- Reactive cache with subscriptions for auto-updating components
- Type-safe server-client data flow with Prisma

## Tech Stack

- Next.js 15
- React & TypeScript
- Prisma (SQLite/Postgres)