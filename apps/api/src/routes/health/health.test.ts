import { getHealth } from './health';
import { Request, Response } from 'express';

// mocks
const MOCK_REQUEST: Partial<Request> = {};
const MOCK_RESPONSE: Partial<Response> = {
  status: jest.fn().mockReturnThis(),
  json: jest.fn(),
};

function act(): void {
  getHealth(MOCK_REQUEST as Request, MOCK_RESPONSE as Response);
}

// tests
it('returns a 200 status code', () => {
  act();

  expect(MOCK_RESPONSE.status).toHaveBeenCalledWith(200);
});

it('returns a JSON response with status ok', () => {
  act();

  expect(MOCK_RESPONSE.json).toHaveBeenCalledWith({ status: 'ok' });
});
