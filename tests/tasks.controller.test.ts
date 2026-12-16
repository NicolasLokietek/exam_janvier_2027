import request from 'supertest';
import { describe, it, expect } from '@jest/globals';
import { app } from '../src/app';

describe('GET /tasks', () => {
  it('should return three tasks', async () => {
    const response = await request(app).get('/tasks');
    expect(response.status).toBe(200);
    expect(response.body.length).toBe(3);
  });
});
