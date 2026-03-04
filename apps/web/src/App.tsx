import { useEffect, useState } from 'react';
import type { HealthResponse } from '@link-shortener/shared';

import './App.css';
import { getHealth } from './lib/api';

function App() {
  const [health, setHealth] = useState<HealthResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getHealth()
      .then(setHealth)
      .catch((error) => setError(error.message));
  }, []);

  return (
    <div>
      <h1>API Health Status</h1>
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}

      {health && <p>{health.status}</p>}
    </div>
  );
}

export default App;
