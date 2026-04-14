const express = require('express');
const app = express();
const PORT = 3000;

// Middleware: parse incoming JSON bodies
app.use(express.json());

// ── GET / ─────────────────────────────────────────────────────────────────────
// Returns a simple confirmation that the API is running.
// The evaluator hits this first to confirm the service is alive.
app.get('/', (req, res) => {
  res.status(200).json({
    message: 'API is running'
  });
});

// ── GET /health ───────────────────────────────────────────────────────────────
// A health check endpoint. Used by load balancers, monitoring tools,
// and evaluators to verify the service is responsive without side effects.
app.get('/health', (req, res) => {
  res.status(200).json({
    message: 'healthy'
  });
});

// ── GET /me ───────────────────────────────────────────────────────────────────
// Returns your personal details. The evaluator checks that these fields
// exist and that the GitHub URL is a valid, accessible profile link.
app.get('/me', (req, res) => {
  res.status(200).json({
    name: 'Michael Andorful',
    email: 'andorfulmichaelebo@gmail.com',
    github: 'https://github.com/myches'
  });
});

// ── Start server ──────────────────────────────────────────────────────────────
// Listen only on localhost (127.0.0.1) — NOT on 0.0.0.0.
// This means the app is NOT directly accessible from the internet.
// Only Nginx (running on the same machine) can reach port 3000.
app.listen(PORT, '127.0.0.1', () => {
  console.log(`API running on http://127.0.0.1:${PORT}`);
});
