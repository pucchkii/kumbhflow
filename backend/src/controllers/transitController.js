const { transitSectors, runAIInference } = require('../../config/db');

exports.getTransitStatus = (req, res) => {
  try {
    const aiInsights = runAIInference(transitSectors);
    res.status(200).json({
      success: true,
      timestamp: new Date().toISOString(),
      data: transitSectors,
      aiInsights: aiInsights
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Error parsing real-time analytics data grid." });
  }
};

exports.updateTransitMetrics = (req, res) => {
  const { type, id, occupiedSpaces, currentFlow } = req.body;
  
  if (type === 'parking') {
    const lot = transitSectors.parkingLots.find(p => p.id === id);
    if (lot) {
      lot.occupiedSpaces = Number(occupiedSpaces);
      lot.status = (lot.occupiedSpaces / lot.totalSpaces) > 0.85 ? "Critical" : "Normal";
    }
  } else if (type === 'route') {
    const route = transitSectors.routes.find(r => r.id === id);
    if (route) route.currentFlow = Number(currentFlow);
  }

  const aiInsights = runAIInference(transitSectors);
  res.status(200).json({ success: true, data: transitSectors, aiInsights });
};