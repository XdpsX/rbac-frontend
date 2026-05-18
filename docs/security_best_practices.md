# Security Best Practices

Key security principles applied within this project.

## 1. Token Management
- Never store sensitive data (like passwords) on the Frontend.
- Implement Token Rotation to minimize the risk of token theft.

## 2. XSS Protection
- Always sanitize user input before rendering (React handles this by default for most cases).
- Use a robust Content Security Policy (CSP) to restrict untrusted script execution.

## 3. Data Validation
- Use **Zod** for schema-based validation of both Form data and API responses.
- Ensure strict type alignment between the Frontend and Backend.

## 4. Least Privilege
- Enforce the "Principle of Least Privilege" (PoLP) in our RBAC model.
- All routes and features are locked by default; access is granted only through specific permissions.
