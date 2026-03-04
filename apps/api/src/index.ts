import { app } from './app';

// Globals
const PORT = process.env.PORT || 3000;

// Start the server
app.listen(PORT, () => {
  console.log(`API running on port ${PORT} 🚀`);
});
