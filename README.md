# RBAC & Security Lab (Frontend)

This project is a dedicated environment for mastering Role-Based Access Control (RBAC), OAuth2, and modern security standards in a React frontend.

## 🚀 Learning Roadmap

| Phase               | Focus                                                   |
| :------------------ | :------------------------------------------------------ |
| **1. The Core**     | JWT, Refresh Tokens (HttpOnly), Password Hashing logic. |
| **2. The Client**   | OAuth2 Flow, Social Login, Google One Tap.              |
| **3. The Provider** | OIDC Standard, PKCE, Discovery Endpoints.               |
| **4. The Guardian** | MFA, Token Revocation, SSO, Audit Logs.                 |

## 🛠 Tech Stack

- **Framework**: React 19 + Vite + TypeScript
- **State Management**: Redux Toolkit
- **Styling**: Tailwind CSS + Shadcn/ui
- **Testing**: Vitest + React Testing Library
- **Routing**: Wouter

## 🧪 Testing

Run unit tests to verify security logic:

```bash
npm run test      # Run tests in watch mode
npm run test:ui   # Open Vitest UI
```

## 📂 Project Structure

- `src/services/api`: Axios instance with interceptors for token management.
- `src/redux`: Global state for authentication and permissions.
- `src/routes`: Protected routes and RBAC-aware navigation.
- `src/providers`: Theme and Global State providers.
