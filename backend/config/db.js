// Mocking live data feeds from IoT sensors, satellite parking inputs, and ANPR cameras.
const transitSectors = {
    parkingLots: [
      { id: "P1", name: "Mahuabagh (Varanasi Route)", totalSpaces: 15000, occupiedSpaces: 14200, status: "Critical" },
      { id: "P2", name: "Cheeni Mill (Jaunpur Route)", totalSpaces: 12000, occupiedSpaces: 6100, status: "Normal" },
      { id: "P3", name: "Devrakh (Mirzapur Route)", totalSpaces: 20000, occupiedSpaces: 8900, status: "Normal" },
      { id: "P4", name: "Samudra Kup (Core Mela Outer)", totalSpaces: 8000, occupiedSpaces: 7950, status: "Critical" }
    ],
    routes: [
      { id: "R1", name: "Jawaharlal Nehru Marg", capacityPerHour: 25000, currentFlow: 24100, transitType: "Pedestrian Zone" },
      { id: "R2", name: "Triveni Marg (Exit-Only Corridor)", capacityPerHour: 30000, currentFlow: 11500, transitType: "Vehicular Route" },
      { id: "R3", name: "Pontoon Bridge 4 & 5 (Jhunsi Link)", capacityPerHour: 15000, currentFlow: 14800, transitType: "Pontoon Bridge" },
      { id: "R4", name: "Arail Bandh Road", capacityPerHour: 18000, currentFlow: 5200, transitType: "Shuttle/E-Rickshaw Lane" }
    ]
  };
  
  // Simulated AI Analytics Layer running heuristics for recommendations
  const runAIInference = (data) => {
    const recommendations = [];
    
    data.parkingLots.forEach(lot => {
      const occupancyRate = (lot.occupiedSpaces / lot.totalSpaces) * 100;
      if (occupancyRate > 85) {
        recommendations.push(`[AI ALERT] ${lot.name} is reaching full capacity (${occupancyRate.toFixed(1)}%). Activating diversion matrices to peripheral lots.`);
      }
    });
  
    data.routes.forEach(route => {
      const utilization = (route.currentFlow / route.capacityPerHour) * 100;
      if (utilization > 90) {
        recommendations.push(`[AI OPTIMIZATION] Extreme bottleneck detected on ${route.name}. Activating dynamic hold zones and dispatching 15 additional Saffron Shuttle Buses.`);
      }
    });
  
    if (recommendations.length === 0) {
      recommendations.push("[AI INSIGHT] System processing normal. Traffic distributed evenly across all sectors.");
    }
  
    return recommendations;
  };
  
  module.exports = { transitSectors, runAIInference };