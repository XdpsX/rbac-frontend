# Project Specification: Secure RBAC & Identity System

This document defines the technical requirements and design decisions for the RBAC learning project.

## 1. Authentication Strategy (Phase 1)
- **Mechanism**: Custom JWT-based authentication.
- **Access Token**: Stored in **Memory** (Redux/State) to mitigate XSS.
- **Refresh Token**: Stored in **Secure HttpOnly Cookies** (simulated via MSW/LocalStorage in mock mode).
- **Silent Refresh**: App automatically recovers the session on reload/initial load using the Refresh Token.
- **Tab Management**: Each tab maintains its own Access Token (Independent session state).
    - *Future Upgrade*: Use `BroadcastChannel` or `SharedWorker` for cross-tab synchronization.

## 2. Authorization Model (RBAC Level 3)
- **Structure**: Permission-based access control.
- **Permission Format**: Simple Strings (e.g., `user:read`, `post:delete`).
    - *Future Upgrade*: Move to Object-based/Attribute-based (ABAC) for complex logic (e.g., `isOwner`).
- **Inheritance**: Users -> Roles -> Permissions. A User can have multiple Roles.

## 3. Security Hardening Goals
- **XSS**: Prevent token theft by avoiding LocalStorage for sensitive tokens.
- **CSRF**: Protect state-changing operations (simulating SameSite cookies and Anti-CSRF tokens).
- **Brute Force**: Implement account lockout or progressive delays (Mock logic).
- **Session Hijacking**: Implement Token Rotation and fingerprinting (UA/IP checking).

## 4. Identity Integration (Phases 2 & 3)
- **OAuth2**: Support Social Login (Google, GitHub) and Google One Tap.
- **OIDC & PKCE**: Implement the full OpenID Connect flow manually to understand the handshake.
- **External Provider**: After self-building, integrate Keycloak to compare architecture.

## 5. Advanced Features (Phase 4)
- **Multi-Factor Authentication (MFA)**: TOTP (Google Authenticator).
- **Token Revocation**: Ability to logout from all devices (Server-side session tracking).
- **Audit Logs**: Track every sensitive action with timestamp and actor details.
