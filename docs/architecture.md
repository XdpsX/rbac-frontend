# System Architecture

This document outlines the high-level architecture of the RBAC application.

## 1. Overview
The application is a Single Page Application (SPA) built with React, communicating with a Backend (or Mock Server) via RESTful APIs.

## 2. Authentication Flow (JWT)
1.  **Login**: User submits credentials -> Server returns an `accessToken` and a `refreshToken`.
2.  **Request**: The `accessToken` is attached to the `Authorization: Bearer <token>` header.
3.  **Expired**: When the `accessToken` expires (401 error), an Axios Interceptor automatically uses the `refreshToken` to obtain a new set of tokens.
4.  **Initial Load (Silent Refresh)**: When the user refreshes the page, the app automatically calls the `/refresh` endpoint using the stored `refreshToken` to recover the `accessToken` without requiring a manual login.
5.  **Storage**: 
    - `accessToken`: Stored in memory (Redux state) to mitigate XSS risks.
    - `refreshToken`: Stored in a Secure HttpOnly Cookie (Production) or LocalStorage (Mock Environment). JavaScript cannot access HttpOnly cookies, providing protection against XSS.

## 3. Component Hierarchy
- **Providers**: Manages Global State (Redux), Theme, and Auth Context.
- **Guards**: Wrapper components that check authorization before rendering content.
- **Layouts**: Core application structure (Sidebar, Header, Content).
- **Screens**: Feature-specific pages.

## 4. Mocking Strategy
**MSW (Mock Service Worker)** is used to simulate the Network Layer. This allows for independent Frontend development and facilitates security testing without a live backend.
