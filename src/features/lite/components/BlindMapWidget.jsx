import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Eye, EyeOff, CheckCircle2, AlertCircle } from 'lucide-react';

const BLIND_TILES = 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}';
const LABEL_TILES = 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}';
const ATTRIBUTION = 'Tiles &copy; Esri';

/**
 * Zero-API-key interactive Blind Map challenge built with Leaflet + CARTO No-Labels tiles.
 * Fully AODA keyboard-accessible via synced choice buttons below the map.
 *
 * @param {{
 *   center: { lat: number, lng: number },
 *   zoom?: number,
 *   prompt: string,
 *   pins: Array<{ id: string, label: string, lat: number, lng: number, note?: string }>,
 *   targetPinId: string,
 *   onSelectPin?: (payload: { pinId: string, isCorrect: boolean }) => void
 * }} props
 */
export default function BlindMapWidget({
  center = { lat: 43.545, lng: -80.248 },
  zoom = 15,
  prompt,
  pins = [],
  targetPinId,
  onSelectPin,
}) {
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const tileLayerRef = useRef(null);
  const markersRef = useRef([]);

  const [showLabels, setShowLabels] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  const handlePick = (pinId) => {
    setSelectedId(pinId);
    const isCorrect = pinId === targetPinId;
    if (isCorrect) setShowLabels(true);
    onSelectPin?.({ pinId, isCorrect });
  };

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;
    const map = L.map(containerRef.current, {
      center: [center.lat, center.lng],
      zoom,
      scrollWheelZoom: false,
    });
    tileLayerRef.current = L.tileLayer(BLIND_TILES, {
      attribution: ATTRIBUTION,
      maxZoom: 19,
    }).addTo(map);
    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
      tileLayerRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Swap blind vs labeled tiles
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    if (tileLayerRef.current) {
      map.removeLayer(tileLayerRef.current);
    }
    tileLayerRef.current = L.tileLayer(showLabels ? LABEL_TILES : BLIND_TILES, {
      attribution: ATTRIBUTION,
      maxZoom: 19,
    }).addTo(map);
  }, [showLabels]);

  // Draw interactive circle markers (avoids broken default Leaflet PNG icons)
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    markersRef.current.forEach((m) => map.removeLayer(m));
    markersRef.current = pins.map((pin) => {
      const isSelected = selectedId === pin.id;
      const isCorrect = pin.id === targetPinId;
      const color = isSelected
        ? isCorrect
          ? '#059669'
          : '#d97706'
        : '#0f766e';

      const marker = L.circleMarker([pin.lat, pin.lng], {
        radius: isSelected ? 12 : 9,
        color: '#ffffff',
        weight: 2,
        fillColor: color,
        fillOpacity: 0.9,
      }).addTo(map);

      if (showLabels) {
        marker.bindTooltip(pin.label, { permanent: true, direction: 'top', offset: [0, -10] });
      }
      marker.on('click', () => handlePick(pin.id));
      return marker;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pins, selectedId, showLabels, targetPinId]);

  const pickedPin = pins.find((p) => p.id === selectedId);
  const isPickedCorrect = selectedId === targetPinId;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-semibold text-slate-700">{prompt}</p>
        <button
          type="button"
          aria-pressed={showLabels}
          onClick={() => setShowLabels((v) => !v)}
          className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-50"
        >
          {showLabels ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
          {showLabels ? 'Hide Street Labels' : 'Reveal Street Labels'}
        </button>
      </div>

      <div
        ref={containerRef}
        aria-label="Interactive downtown Guelph blind map"
        className="h-72 w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100 z-0"
      />

      {/* Keyboard & Screen-Reader Accessible Pin Selector */}
      <div className="grid gap-2 sm:grid-cols-2" role="group" aria-label="Map location choices">
        {pins.map((pin) => {
          const isPicked = selectedId === pin.id;
          const isCorrect = pin.id === targetPinId;
          return (
            <button
              key={pin.id}
              type="button"
              onClick={() => handlePick(pin.id)}
              className={`rounded-xl border px-3 py-2 text-left text-xs font-semibold transition ${
                isPicked
                  ? isCorrect
                    ? 'border-emerald-600 bg-emerald-50 text-emerald-950'
                    : 'border-amber-500 bg-amber-50 text-amber-950'
                  : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50'
              }`}
            >
              {pin.label}
            </button>
          );
        })}
      </div>

      {pickedPin && (
        <div
          role="status"
          aria-live="polite"
          className={`flex items-start gap-2 rounded-xl border p-3 text-xs ${
            isPickedCorrect
              ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
              : 'border-amber-200 bg-amber-50 text-amber-950'
          }`}
        >
          {isPickedCorrect ? (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
          ) : (
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
          )}
          <span>
            {isPickedCorrect
              ? `Exact spot! ${pickedPin.note || ''}`
              : `Not quite — that pin is ${pickedPin.label}. Try another pin on the map!`}
          </span>
        </div>
      )}
    </div>
  );
}
