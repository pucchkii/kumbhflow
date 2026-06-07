const express = require('express');
const cors = require('cors');
const { getTransitStatus, updateTransitMetrics } = require('../controllers/transitController');

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(express.json());

// API Endpoints
app.get('/api/transit/status', getTransitStatus);
app.post('/api/transit/update', updateTransitMetrics);

app.listen(PORT, () => {
  console.log(`====================================================`);
  console.log(`🚀 KUMBHFLOW REAL-TIME TRANSIT BACKEND RUNNING ON PORT: ${PORT}`);
  console.log(`====================================================`);
});