import type { HealthResponse } from '@link-shortener/shared';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export async function getHealth(): Promise<HealthResponse> {
  const response = await fetch(`${API_BASE}/health`);

  if (!response.ok) {
    throw new Error(`Failed to fetch health status`);
  }

  return response.json();
}
