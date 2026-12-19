import React, { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { FoodListing } from '../../types';

interface RescueRadarMapProps {
  listings: FoodListing[];
  selectedListing: FoodListing | null;
  onSelectListing: (listing: FoodListing) => void;
}

// Custom Map Panner
function MapController({ selectedListing }: { selectedListing: FoodListing | null }) {
  const map = useMap();
  useEffect(() => {
    if (selectedListing) {
      map.flyTo([selectedListing.donor.lat, selectedListing.donor.lng], 14, {
        duration: 1.2,
      });
    }
  }, [selectedListing, map]);
  return null;
}

// Function to generate sleek custom SVG markers with pulsing rings
function createMarkerIcon(category: string, isUrgent: boolean, isSelected: boolean) {
  let color = '#10B981'; // Emerald for produce
  if (category === 'COOKED_MEALS') color = '#F97316'; // Orange
  if (category === 'BAKERY_BREAD') color = '#F59E0B'; // Amber
  if (category === 'DAIRY_PERISHABLE') color = '#06B6D4'; // Cyan

  const pulseHtml = isUrgent
    ? `<div class="absolute -inset-2 rounded-full bg-red-500/40 animate-ping"></div>`
    : '';

  const selectedRing = isSelected
    ? `<div class="absolute -inset-1.5 rounded-full border-2 border-white animate-pulse"></div>`
    : '';

  const html = `
    <div class="relative flex items-center justify-center w-8 h-8">
      ${pulseHtml}
      ${selectedRing}
      <div class="w-8 h-8 rounded-full border-2 border-zinc-900 shadow-xl flex items-center justify-center text-xs font-bold text-black" style="background-color: ${color}">
        <span class="text-white text-[10px] font-black tracking-tighter">FW</span>
      </div>
    </div>
  `;

  return L.divIcon({
    html,
    className: 'custom-radar-pin',
    iconSize: [32, 32],
    iconAnchor: [16, 16],
    popupAnchor: [0, -18],
  });
}

export const RescueRadarMap: React.FC<RescueRadarMapProps> = ({
  listings,
  selectedListing,
  onSelectListing,
}) => {
  const defaultCenter: [number, number] = [37.7749, -122.4194]; // San Francisco hub
  const mapRef = useRef<L.Map | null>(null);

  return (
    <div className="relative w-full h-full min-h-[420px] rounded-xl overflow-hidden border border-zinc-800 shadow-2xl bg-[#090D10]">
      {/* Tactical Radar Overlay HUD */}
      <div className="absolute top-3 left-3 z-[1000] flex items-center gap-2 px-3 py-1.5 rounded-lg bg-zinc-950/85 backdrop-blur-md border border-zinc-800 text-xs font-mono text-zinc-300">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
        </span>
        <span className="font-semibold text-emerald-400 tracking-wider">RADAR ACTIVE</span>
        <span className="text-zinc-600">|</span>
        <span className="text-zinc-400">{listings.filter(l => l.status === 'AVAILABLE').length} Live Signals</span>
      </div>

      {/* Map Legend */}
      <div className="absolute bottom-3 left-3 z-[1000] hidden sm:flex items-center gap-3 px-3 py-1.5 rounded-lg bg-zinc-950/90 backdrop-blur-md border border-zinc-800 text-[11px] font-mono text-zinc-300">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-orange-500"></span>
          <span>Hot Cooked</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
          <span>Bakery</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
          <span>Fresh Produce</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-cyan-500"></span>
          <span>Chilled Dairy</span>
        </div>
      </div>

      <MapContainer
        center={defaultCenter}
        zoom={13}
        scrollWheelZoom={true}
        className="w-full h-full"
        ref={mapRef}
      >
        <MapController selectedListing={selectedListing} />
        {/* CartoDB Dark Matter High-End Tiles */}
        <TileLayer
          attribution='&copy; <a href="https://carto.com/">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          maxZoom={19}
        />

        {listings.map((item) => {
          const isUrgent =
            new Date(item.expiresAt).getTime() - Date.now() < 90 * 60 * 1000 &&
            item.status === 'AVAILABLE';
          const isSelected = selectedListing?.id === item.id;
          const icon = createMarkerIcon(item.category, isUrgent, isSelected);

          return (
            <Marker
              key={item.id}
              position={[item.donor.lat, item.donor.lng]}
              icon={icon}
              eventHandlers={{
                click: () => onSelectListing(item),
              }}
            >
              <Popup>
                <div className="p-1 min-w-[200px]">
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-[10px] font-mono uppercase px-1.5 py-0.5 rounded bg-zinc-800 text-zinc-300">
                      {item.batchCode}
                    </span>
                    <span
                      className={`text-[10px] font-semibold uppercase px-1.5 py-0.5 rounded ${
                        item.status === 'AVAILABLE'
                          ? 'bg-emerald-500/20 text-emerald-400'
                          : item.status === 'CLAIMED'
                          ? 'bg-amber-500/20 text-amber-400'
                          : 'bg-blue-500/20 text-blue-400'
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                  <h4 className="text-xs font-semibold text-zinc-100 line-clamp-1 mb-1">
                    {item.title}
                  </h4>
                  <p className="text-[11px] text-zinc-400 mb-2">
                    {item.donor.name} • {item.servingsCount} portions
                  </p>
                  <button
                    onClick={() => onSelectListing(item)}
                    className="w-full py-1 text-xs font-medium bg-emerald-600 hover:bg-emerald-500 text-white rounded transition"
                  >
                    Inspect & Claim
                  </button>
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
};
