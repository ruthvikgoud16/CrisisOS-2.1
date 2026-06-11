import { useState } from 'react';
import { MapContainer, TileLayer, Circle } from 'react-leaflet';

export default function IncidentMap() {
  const [showHazard, setShowHazard] = useState(true);
  
  return (
    <div className="relative h-[600px] w-full rounded-lg overflow-hidden border border-[#333333]">
      <button 
        onClick={() => setShowHazard(!showHazard)}
        className="absolute z-[1000] top-4 right-4 bg-[#111827] p-3 rounded border border-red-500 text-white font-bold"
      >
        {showHazard ? 'Hide AI Hazard Projection' : 'Show AI Hazard Projection'}
      </button>
      
      <MapContainer center={[51.505, -0.09]} zoom={13} className="h-full w-full">
        <TileLayer url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" />
        {showHazard && (
            <Circle center={[51.505, -0.09]} radius={500} pathOptions={{ color: 'red', fillColor: 'red', fillOpacity: 0.3 }} />
        )}
      </MapContainer>
    </div>
  );
}
