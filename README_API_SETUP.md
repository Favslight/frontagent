# API Setup Guide

## Environment Variables

Create a `.env.local` file in the root of your project and add:

```env
NEXT_PUBLIC_API_BASE_URL=https://api.yourdomain.com
```

Replace `https://api.yourdomain.com` with your actual API base URL.

**Note**: The `NEXT_PUBLIC_` prefix is required for Next.js to expose the variable to the client-side code.

## Installation

Install the required dependencies:

```bash
npm install axios js-cookie
npm install --save-dev @types/js-cookie
```

## API Endpoints

The auth API is set up to consume the following endpoints:

### Authentication
- `POST /auth/login` - User login
- `POST /auth/signup` - User registration
- `POST /auth/logout` - User logout
- `POST /auth/refresh-token` - Refresh access token
- `GET /auth/me` - Get current user profile

### Two-Factor Authentication
- `POST /auth/setup-2fa` - Setup 2FA (returns QR code)
- `POST /auth/verify-2fa` - Verify 2FA code

### Password Reset
- `POST /auth/forgot-password` - Request password reset
- `POST /auth/reset-password` - Reset password with token

## File Structure

```
lib/
├── api/
│   └── auth.ts          # Auth API functions
├── types/
│   └── auth.ts           # TypeScript types for auth
└── utils/
    └── api.ts            # Axios client and token management
```

## Usage

The API client automatically:
- Adds the base URL from `NEXT_PUBLIC_API_BASE_URL`
- Attaches auth token to requests from localStorage
- Handles 401 errors by redirecting to login
- Manages token storage

## Token Management

Tokens are stored in **cookies** (instead of localStorage) for better security. The API client automatically:
- Retrieves the token from cookies for authenticated requests
- Sets the token in a cookie after successful login/signup
- Clears the cookie on logout or 401 errors

### Cookie Configuration

- **Cookie Name**: `auth_token`
- **Default Expiration**: 7 days
- **Remember Me**: If user checks "Remember me" during login, cookie expires in 30 days
- **Security**: 
  - `secure: true` in production (HTTPS only)
  - `sameSite: strict` for CSRF protection
  - Accessible via `/` path

