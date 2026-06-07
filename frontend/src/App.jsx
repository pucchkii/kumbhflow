import React, { useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from "react-leaflet";
import L from "leaflet";
import confetti from "canvas-confetti";
import { 
  Compass, Navigation, Bus, Bike, Clock, RefreshCw, 
  ExternalLink, Info, Map
} from "lucide-react";

const geographicalGrid = {
  sources: [
    { id: "P1", name: "Mahuabagh Terminal", region: "Varanasi Highway Entry Point", lat: 25.4984, lng: 81.9684 },
    { id: "P2", name: "Cheeni Mill Hub", region: "Jaunpur Route Transit Gate", lat: 25.4741, lng: 81.8902 },
    { id: "P3", name: "Devrakh Sector", region: "Mirzapur Road Satellite Lot", lat: 25.3905, lng: 81.8642 },
    { id: "P4", name: "Samudra Kup Outer", region: "Core Mela Peripheral Gate", lat: 25.4320, lng: 81.8985 }
  ],
  destinations: [
    { id: "G1", name: "Sangam Ghat Core", region: "Holy Confluence (Main Bathing Area)", lat: 25.4294, lng: 81.8884 },
    { id: "G2", name: "Arail Ghat", region: "Southern Bandh Sector", lat: 25.4092, lng: 81.8858 },
    { id: "G3", name: "Dashashwamedh Ghat", region: "Fort Area Walkway Access", lat: 25.4278, lng: 81.8795 },
    { id: "G4", name: "Kila Ghat", region: "Near Akbar Fort Entry Gate", lat: 25.4302, lng: 81.8762 }
  ]
};

const createCustomMarker = (color) => L.divIcon({
  html: `<span style="background-color: ${color}; width: 14px; height: 14px; display: block; border-radius: 50%; border: 2px solid white; box-shadow: 0 0 8px rgba(0,0,0,0.3);"></span>`,
  className: "custom-leaflet-icon",
  iconSize: [14, 14]
});

function MapViewportSync({ center }) {
  const map = useMap();
  useEffect(() => {
    if (center) map.setView(center, 13, { animate: true, duration: 0.6 });
  }, [center, map]);
  return null;
}

export default function App() {
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });
  const [metrics, setMetrics] = useState(null);
  const [loading, setLoading] = useState(true);

  const [startNode, setStartNode] = useState("P1");
  const [endNode, setEndNode] = useState("G1");
  const [transportMode, setTransportMode] = useState("walk");

  const syncSystemFeeds = async () => {
    try {
      const serverResponse = await fetch("http://localhost:5001/api/transit/status");
      const resultJson = await serverResponse.json();
      if (resultJson.success) setMetrics(resultJson);
      setLoading(false);
    } catch (error) {
      console.error("Telemetry server link offline.", error);
      setMetrics({ data: { parkingLots: [{ occupiedSpaces: 1420, totalSpaces: 2000 }] } });
      setLoading(false);
    }
  };

  useEffect(() => {
    syncSystemFeeds();
    const handlePointerTrack = (e) => setCursorPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", handlePointerTrack);
    return () => window.removeEventListener("mousemove", handlePointerTrack);
  }, []);

  const currentSourceData = geographicalGrid.sources.find((src) => src.id === startNode);
  const currentDestData = geographicalGrid.destinations.find((dst) => dst.id === endNode);

  const evalRouteParameters = () => {
    if (!currentSourceData || !currentDestData) return { durationMins: 15, adviceString: "", redirectUrl: "#" };
    
    let distance = Math.sqrt(Math.pow(currentSourceData.lat - currentDestData.lat, 2) + Math.pow(currentSourceData.lng - currentDestData.lng, 2)) * 100;
    let baselineSpeed = transportMode === "walk" ? 12 : transportMode === "bus" ? 4 : 3;

    let travelAdvice = "Walking tracks are open and fluid inside mela parameters.";
    if (transportMode === "bus") travelAdvice = "Free Saffron Shuttles depart continuously every 5 minutes.";
    else if (transportMode === "bike") travelAdvice = "Two-wheelers must proceed to assigned security parking rows.";

    const compiledDurationMins = Math.round(distance * baselineSpeed);
    
    // Exact structural URL configuration engine to relay spatial data parameters straight to Google Maps application instances
    const structuredGoogleMapsUrl = `https://www.google.com/maps/dir/?api=1&origin=${currentSourceData.lat},${currentSourceData.lng}&destination=${currentDestData.lat},${currentDestData.lng}&travelmode=${transportMode === "walk" ? "walking" : "driving"}`;

    return { durationMins: compiledDurationMins, adviceString: travelAdvice, redirectUrl: structuredGoogleMapsUrl };
  };

  const computedRouteDetails = evalRouteParameters();

  if (loading || !metrics) return (
    <div className="h-screen w-screen flex flex-col justify-center items-center bg-slate-50 text-indigo-600 font-mono">
      <Compass className="h-10 w-10 animate-spin mb-3" />
      <p className="text-xs uppercase tracking-widest text-slate-400">Syncing Architecture Parameters...</p>
    </div>
  );

  return (
    <div className="app-container">
      
      {/* SOLID CORE GLASS CURSOR POINTER */}
      <div className="ui-premium-cursor hidden md:block" style={{ transform: `translate3d(${cursorPos.x - 6}px, ${cursorPos.y - 6}px, 0)` }} />

      {/* HEADER ROW BAR (FULLY HIGHLIGHTED CONTRAST TEXT VISIBILITY) */}
      <header style={{ backgroundColor: '#ffffff', borderRadius: '16px' }} className="h-20 border border-slate-200/80 px-6 flex items-center justify-between shadow-xs">
        <div className="flex items-center gap-3">
          <div className="bg-indigo-600 p-2.5 rounded-xl text-white shadow-md shadow-indigo-600/10">
            <Compass className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-base font-black tracking-tight text-slate-950 uppercase">KUMBHGUIDE AI</h1>
            <p className="text-[11px] text-slate-500 font-bold tracking-wide">Smart Mahakumbh Mobility Platform</p>
          </div>
        </div>
        
        <button onClick={syncSystemFeeds} className="bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs px-4 py-2.5 rounded-xl border-none shadow-sm cursor-pointer transition-colors flex items-center gap-1.5">
          <RefreshCw className="h-3 w-3" /> Sync Feeds Array
        </button>
      </header>

      {/* OVERVIEW ANALYTICS ROW CONTAINER */}
      <section className="grid grid-cols-3 gap-4 my-4">
        <div className="glass-surface p-4 text-center">
          <h4 className="text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">Active Shuttles</h4>
          <p className="text-sm font-black text-indigo-600">127 BUS LOOPS</p>
        </div>
        <div className="glass-surface p-4 text-center">
          <h4 className="text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">Terminal Spaces</h4>
          <p className="text-sm font-black text-slate-800">
            {metrics?.data?.parkingLots?.[0]?.occupiedSpaces ?? 1420} / {metrics?.data?.parkingLots?.[0]?.totalSpaces ?? 2000}
          </p>
        </div>
        <div className="glass-surface p-4 text-center">
          <h4 className="text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">Crowd Concentration</h4>
          <p className="text-sm font-black text-emerald-600 uppercase">MODERATE</p>
        </div>
      </section>

      {/* MIDDLE CONTAINER LAYOUT INTERFACE */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        
        {/* Route Card Input Area Fields Matrix Container (Width 5) */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div className="glass-surface h-full flex flex-col justify-between space-y-4">
            <div>
              <h2 className="text-xs font-black text-slate-900 uppercase tracking-wider flex items-center gap-2 mb-3">
                <Navigation size={14} className="text-indigo-600" /> Route Configurator
              </h2>
              
              <div className="space-y-3">
                <div>
                  <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-1">Arrival Hub Terminal</label>
                  <select value={startNode} onChange={(e) => setStartNode(e.target.value)} className="custom-select-field">
                    {geographicalGrid.sources.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                  </select>
                </div>

                <div>
                  <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-1">Target Bathing Ghat Location</label>
                  <select value={endNode} onChange={(e) => setEndNode(e.target.value)} className="custom-select-field">
                    {geographicalGrid.destinations.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
                  </select>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Choose Travel Medium</label>
              <div className="transport-btn-grid">
                <button className={`transport-btn-node ${transportMode === "walk" ? "is-active" : ""}`} onClick={() => setTransportMode("walk")}><Compass size={16} /><span>Walk</span></button>
                <button className={`transport-btn-node ${transportMode === "bus" ? "is-active" : ""}`} onClick={() => setTransportMode("bus")}><Bus size={16} /><span>Bus</span></button>
                <button className={`transport-btn-node ${transportMode === "bike" ? "is-active" : ""}`} onClick={() => setTransportMode("bike")}><Bike size={16} /><span>Bike</span></button>
              </div>
            </div>
          </div>
        </div>

        {/* FREE INTERACTIVE GEOGRAPHICAL MAP DISPLAY CARD (Width 7) */}
        <div className="lg:col-span-7 flex flex-col gap-3">
          <div className="map-viewport-wrapper relative flex-grow">
            <MapContainer center={[25.4450, 81.8950]} zoom={12} zoomControl={true}>
              <TileLayer attribution='© OSM' url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager_labels_under/{z}/{x}/{y}{r}.png" />
              <MapViewportSync center={currentSourceData ? [currentSourceData.lat, currentSourceData.lng] : [25.4450, 81.8950]} />
              
              {geographicalGrid.sources.map(src => (
                <Marker key={src.id} position={[src.lat, src.lng]} icon={createCustomMarker("#f97316")}>
                  <Popup><div className="font-sans font-bold text-xs">{src.name}</div></Popup>
                </Marker>
              ))}
              {geographicalGrid.destinations.map(dst => (
                <Marker key={dst.id} position={[dst.lat, dst.lng]} icon={createCustomMarker("#4f46e5")}>
                  <Popup><div className="font-sans font-bold text-xs">{dst.name}</div></Popup>
                </Marker>
              ))}
              {currentSourceData && currentDestData && (
                <Polyline positions={[[currentSourceData.lat, currentSourceData.lng], [currentDestData.lat, currentDestData.lng]]} pathOptions={{ color: "#4f46e5", weight: 5, dashArray: "10, 10" }} eventHandlers={{ click: () => confetti({ particleCount: 40, spread: 40 }) }} />
              )}
            </MapContainer>
          </div>

          {/* ==========================================================================
             COMPACT INTERACTIVE GOOGLE MAPS REDIRECT LINK CONTAINER PANEL
             ========================================================================== */}
          <div className="border border-slate-200/90 rounded-xl bg-slate-50/80 p-3.5 flex justify-between items-center shadow-xs transition-transform transform hover:scale-[1.005]">
            <div className="flex items-center gap-2.5">
              <div className="bg-emerald-100 p-2 rounded-lg text-emerald-700">
                <Map size={14} />
              </div>
              <div>
                <h4 className="text-xs font-black text-slate-900 tracking-tight">Launch Satellite System Path Router</h4>
                <p className="text-[10px] text-slate-400 font-medium font-sans">Streams live street vectors via Google Maps framework channels.</p>
              </div>
            </div>
            
            <a 
              href={computedRouteDetails.redirectUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              onClick={() => confetti({ particleCount: 30 })}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-[10px] uppercase tracking-wider px-3.5 py-2 rounded-lg flex items-center gap-1.5 transition-all text-none shadow-sm cursor-pointer"
            >
              Launch Maps <ExternalLink size={11} />
            </a>
          </div>
        </div>

      </div>

      {/* LOWER PANEL DATA MATRIX SUMMARY */}
      <div className="glass-surface space-y-4 mt-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          
          <div className="md:col-span-4 journey-box m-0 shadow-inner">
            <Clock size={16} className="text-indigo-600 shrink-0" />
            <div className="text-xs font-bold text-slate-800 uppercase tracking-wider">
              Transit Duration: <span className="text-indigo-600 font-mono text-base font-black ml-0.5">{computedRouteDetails.durationMins} Minutes</span>
            </div>
          </div>

          <div className="md:col-span-8 p-3 bg-indigo-50/50 border border-indigo-100 rounded-xl flex gap-2.5 items-start">
            <Info className="h-4 w-4 text-indigo-600 shrink-0 mt-0.5" />
            <div className="text-xs font-semibold text-slate-700 leading-normal">
              <strong>Live Path Advisory Notice Bulletin:</strong>
              <p className="text-[11px] text-slate-500 opacity-90 mt-0.5">{computedRouteDetails.adviceString}</p>
            </div>
          </div>

        </div>

        <div className="flex flex-col sm:flex-row justify-between items-center text-[11px] gap-3 pt-2 border-t border-slate-100">
          <p className="text-slate-400 font-bold uppercase tracking-wide font-mono">Security infrastructure and clean water booths remain active 24/7 across all river nodes.</p>
          <a href="tel:112" className="bg-red-50 hover:bg-red-100 border border-red-200 text-red-700 font-bold px-4 py-2 rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer text-none">
            Emergency SOS Desk: Dial 112
          </a>
        </div>
      </div>

      {/* Advisories Footer */}
      <footer className="pt-4 text-center text-[9px] font-mono font-bold text-gray-400 uppercase tracking-widest relative">
        <p>© 2026 Mahakumbh Transit Digital Advisory Group. Safe journey to all pilgrims.</p>
      </footer>

    </div>
  );
}