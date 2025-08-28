// server.js
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const todoRoutes = require('./routes/todoRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors()); // Allow requests from Flutter app
app.use(express.json()); // Parse JSON bodies

// Routes
app.use('/api', todoRoutes);

// Test route
app.get('/', (req, res) => {
  res.send('✅ Todo API is running!');
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});