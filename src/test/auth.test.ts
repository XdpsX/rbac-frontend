import { describe, it, expect } from 'vitest';
import axios from 'axios';

describe('Auth API Mocking', () => {
  it('should return mock user on login', async () => {
    const response = await axios.post('http://localhost:8000/api/auth/login', {
      email: 'test@example.com',
      password: 'password123',
    });

    expect(response.status).toBe(200);
    expect(response.data.user.email).toBe('test@example.com');
    expect(response.data.accessToken).toBe('mock-access-token');
  });

  it('should handle token refresh', async () => {
    const response = await axios.post(
      'http://localhost:8000/api/auth/refresh',
      {
        refreshToken: 'mock-refresh-token',
      }
    );

    expect(response.status).toBe(200);
    expect(response.data.accessToken).toBe('new-mock-access-token');
  });

  it('should return 401 for invalid refresh token', async () => {
    try {
      await axios.post('http://localhost:8000/api/auth/refresh', {
        refreshToken: 'invalid-token',
      });
    } catch (error) {
      if (axios.isAxiosError(error)) {
        expect(error.response?.status).toBe(401);
      } else {
        throw error;
      }
    }
  });
});
