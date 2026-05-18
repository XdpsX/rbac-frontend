import { http, HttpResponse } from 'msw';

const BASE_URL = 'http://localhost:8000/api';

export const handlers = [
  // Mock Login
  http.post(`${BASE_URL}/auth/login`, async ({ request }) => {
    const { email } = (await request.json()) as { email: string };

    return HttpResponse.json({
      accessToken: 'mock-access-token',
      refreshToken: 'mock-refresh-token',
      user: {
        id: '1',
        email,
        name: 'Mock User',
        role: 'ADMIN',
      },
    });
  }),

  // Mock Refresh Token
  http.post(`${BASE_URL}/auth/refresh`, async ({ request }) => {
    const { refreshToken } = (await request.json()) as { refreshToken: string };

    if (refreshToken === 'mock-refresh-token') {
      return HttpResponse.json({
        accessToken: 'new-mock-access-token',
      });
    }

    return new HttpResponse(null, { status: 401 });
  }),

  // Mock Get Me
  http.get(`${BASE_URL}/auth/me`, ({ request }) => {
    const authHeader = request.headers.get('Authorization');

    if (
      authHeader === 'Bearer mock-access-token' ||
      authHeader === 'Bearer new-mock-access-token'
    ) {
      return HttpResponse.json({
        id: '1',
        email: 'user@example.com',
        name: 'Mock User',
        role: 'ADMIN',
      });
    }

    return new HttpResponse(null, { status: 401 });
  }),
];
