import request, { Response } from 'supertest';
import { app } from '../../app';

async function act(): Promise<Response> {
  return await request(app).get('/health');
}

// tests
it('sends a status code of 200', async () => {
  const res = await act();

  expect(res.statusCode).toEqual(200);
});

it('sends a JSON response with status ok', async () => {
  const res = await act();

  expect(res.body).toEqual({ status: 'ok' });
});
