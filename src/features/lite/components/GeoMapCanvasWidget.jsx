import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import {
  Layers,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  PenTool,
  Trash2,
  Eye,
  EyeOff,
  CheckCircle2,
  AlertCircle,
  Volume2,
} from 'lucide-react';

const AERIAL_TILES =
  'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}';
const STREET_TILES =
  'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}';
const BLIND_TILES =
  'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}';

const TILE_CONFIGS = {
  aerial: {
    url: AERIAL_TILES,
    label: 'Aerial',
    attribution: 'Tiles &copy; Esri World Imagery',
  },
  street: {
    url: STREET_TILES,
    label: 'Street',
    attribution: 'Tiles &copy; Esri World Street Map',
  },
  blind: {
    url: BLIND_TILES,
    label: 'No Labels',
    attribution: 'Tiles &copy; Esri Light Gray Canvas',
  },
};

/**
 * GeoMapCanvasWidget — Generalizable spatial / aerial learning canvas for ANY MMMAAP mode.
 * Supports:
 *   - Aerial (Esri World Imagery, zero API key), Street, and Blind (no-labels) base layers
 *   - Optional Google Hybrid tile override via `googleMapsTileUrl` when an educator supplies a restricted key
 *   - Placeable/clickable labeled pins (`pins`)
 *   - Animated vector routes & polygons (`paths`: polyline or polygon with animated highlight)
 *   - Guided narrated camera steps (`steps`: flyTo center/zoom, highlight pins/paths, synced TTS narration)
 *   - Interactive learner drawing mode (`allowDraw`: tap points on map to trace a route/corridor)
 *   - Target pin check mode (`targetPinId`) for Active/Applied spatial assessments
 *   - Full AODA keyboard-accessible controls synced below the map
 */
export default function GeoMapCanvasWidget({
  center = { lat: 43.5453, lng: -80.2482 },
  zoom = 16,
  defaultLayer = 'aerial',
  googleMapsTileUrl = null,
  pins = [],
  paths = [],
  steps = [],
  allowDraw = false,
  drawPrompt = 'Tap points on the map to trace a route.',
  targetPinId = null,
  onStepChange,
  onSelectPin,
  onDrawChange,
  onSpeakText,
}) {
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const tileLayerRef = useRef(null);
  const overlayGroupRef = useRef(null);
  const drawGroupRef = useRef(null);
  const timerRef = useRef(null);

  const [layer, setLayer] = useState(
    TILE_CONFIGS[defaultLayer] ? defaultLayer : 'aerial'
  );
  const [showLabels, setShowLabels] = useState(defaultLayer !== 'blind');
  const [activeStepIdx, setActiveStepIdx] = useState(steps.length > 0 ? 0 : -1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedPinId, setSelectedPinId] = useState(null);
  const [drawMode, setDrawMode] = useState(false);
  const [drawnPoints, setDrawnPoints] = useState([]);

  const activeStep =
    activeStepIdx >= 0 && activeStepIdx < steps.length
      ? steps[activeStepIdx]
      : null;

  const activateStep = (idx, speak = true) => {
    if (idx < 0 || idx >= steps.length) return;
    setActiveStepIdx(idx);
    const step = steps[idx];
    if (mapRef.current && step?.center) {
      mapRef.current.flyTo(
        [step.center.lat, step.center.lng],
        typeof step.zoom === 'number' ? step.zoom : zoom,
        { duration: 0.9 }
      );
    }
    if (speak && step?.narrationText && onSpeakText) {
      onSpeakText(step.narrationText);
    }
    onStepChange?.({ index: idx, step });
  };

  // Auto-advance guided tour playback
  useEffect(() => {
    if (!isPlaying || steps.length <= 1) return undefined;
    timerRef.current = setInterval(() => {
      setActiveStepIdx((prev) => {
        const next = prev + 1;
        if (next >= steps.length) {
          setIsPlaying(false);
          return prev;
        }
        const step = steps[next];
        if (mapRef.current && step?.center) {
          mapRef.current.flyTo(
            [step.center.lat, step.center.lng],
            typeof step.zoom === 'number' ? step.zoom : zoom,
            { duration: 0.9 }
          );
        }
        if (step?.narrationText && onSpeakText) {
          onSpeakText(step.narrationText);
        }
        onStepChange?.({ index: next, step });
        return next;
      });
    }, 6500);
    return () => clearInterval(timerRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPlaying, steps.length]);

  // Initialize Leaflet map once
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;
    const initCenter = steps[0]?.center || center;
    const initZoom = typeof steps[0]?.zoom === 'number' ? steps[0].zoom : zoom;
    const map = L.map(containerRef.current, {
      center: [initCenter.lat, initCenter.lng],
      zoom: initZoom,
      scrollWheelZoom: false,
    });
    const cfg = TILE_CONFIGS[layer] || TILE_CONFIGS.aerial;
    tileLayerRef.current = L.tileLayer(
      layer === 'aerial' && googleMapsTileUrl ? googleMapsTileUrl : cfg.url,
      { attribution: cfg.attribution, maxZoom: 19 }
    ).addTo(map);

    overlayGroupRef.current = L.layerGroup().addTo(map);
    drawGroupRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;

    return () => {
      clearInterval(timerRef.current);
      map.remove();
      mapRef.current = null;
      tileLayerRef.current = null;
      overlayGroupRef.current = null;
      drawGroupRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Swap base layer
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    if (tileLayerRef.current) map.removeLayer(tileLayerRef.current);
    const cfg = TILE_CONFIGS[layer] || TILE_CONFIGS.aerial;
    tileLayerRef.current = L.tileLayer(
      layer === 'aerial' && googleMapsTileUrl ? googleMapsTileUrl : cfg.url,
      { attribution: cfg.attribution, maxZoom: 19 }
    ).addTo(map);
  }, [layer, googleMapsTileUrl]);

  // Handle learner drawing clicks
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return undefined;
    const handleClick = (e) => {
      if (!drawMode) return;
      const pt = [Number(e.latlng.lat.toFixed(6)), Number(e.latlng.lng.toFixed(6))];
      setDrawnPoints((prev) => {
        const next = [...prev, pt];
        onDrawChange?.(next);
        return next;
      });
    };
    map.on('click', handleClick);
    return () => map.off('click', handleClick);
  }, [drawMode, onDrawChange]);

  // Render learner drawn path
  useEffect(() => {
    const group = drawGroupRef.current;
    if (!group) return;
    group.clearLayers();
    if (drawnPoints.length >= 2) {
      L.polyline(drawnPoints, {
        color: '#f59e0b',
        weight: 4,
        dashArray: '8 6',
      }).addTo(group);
    }
    drawnPoints.forEach((pt, idx) => {
      L.circleMarker(pt, {
        radius: 6,
        color: '#ffffff',
        weight: 2,
        fillColor: '#f59e0b',
        fillOpacity: 1,
      })
        .bindTooltip(`Pt ${idx + 1}`, { direction: 'top', offset: [0, -6] })
        .addTo(group);
    });
  }, [drawnPoints]);

  // Render curated pins & paths with active-step highlighting
  useEffect(() => {
    const group = overlayGroupRef.current;
    if (!group) return;
    group.clearLayers();

    const hlPins = new Set(activeStep?.highlightPinIds || []);
    const hlPaths = new Set(activeStep?.highlightPathIds || []);

    paths.forEach((path) => {
      if (!Array.isArray(path.points) || path.points.length < 2) return;
      const isHighlighted = hlPaths.size === 0 || hlPaths.has(path.id);
      const color = path.color || '#14b8a6';
      const style = {
        color,
        weight: isHighlighted ? (path.weight || 5) : 2.5,
        opacity: isHighlighted ? 0.95 : 0.35,
        dashArray: path.dashed ? '10 8' : isHighlighted ? undefined : '4 6',
        fillColor: color,
        fillOpacity: path.kind === 'polygon' ? (isHighlighted ? 0.28 : 0.08) : 0,
      };
      const layerObj =
        path.kind === 'polygon'
          ? L.polygon(path.points, style)
          : L.polyline(path.points, style);

      if (path.label && showLabels) {
        layerObj.bindTooltip(path.label, { sticky: true });
      }
      layerObj.addTo(group);
    });

    pins.forEach((pin) => {
      const isSelected = selectedPinId === pin.id;
      const isCorrect = targetPinId ? pin.id === targetPinId : false;
      const isHighlighted = hlPins.has(pin.id);
      const fillColor = isSelected && targetPinId
        ? isCorrect
          ? '#059669'
          : '#d97706'
        : isHighlighted
          ? '#f59e0b'
          : '#0f766e';

      const marker = L.circleMarker([pin.lat, pin.lng], {
        radius: isSelected || isHighlighted ? 12 : 8,
        color: '#ffffff',
        weight: isHighlighted ? 3 : 2,
        fillColor,
        fillOpacity: 0.95,
      });

      if (showLabels || isHighlighted || isSelected) {
        marker.bindTooltip(pin.label, {
          permanent: isHighlighted || isSelected || showLabels,
          direction: 'top',
          offset: [0, -10],
        });
      }

      marker.on('click', () => {
        if (drawMode) return;
        setSelectedPinId(pin.id);
        const ok = targetPinId ? pin.id === targetPinId : true;
        if (ok && targetPinId) setShowLabels(true);
        onSelectPin?.({ pinId: pin.id, isCorrect: ok, pin });
      });

      marker.addTo(group);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pins, paths, showLabels, selectedPinId, targetPinId, activeStep, drawMode]);

  const pickedPin = pins.find((p) => p.id === selectedPinId);
  const isPickedCorrect = targetPinId ? selectedPinId === targetPinId : true;

  return (
    <div className="space-y-3">
      {/* Top Toolbar: Layer Switcher, Labels, Draw */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-50 p-0.5">
          {Object.entries(TILE_CONFIGS).map(([key, cfg]) => (
            <button
              key={key}
              type="button"
              onClick={() => {
                setLayer(key);
                if (key === 'blind') setShowLabels(false);
              }}
              className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-semibold transition ${
                layer === key
                  ? 'bg-white text-teal-800 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {key === 'aerial' && <Layers className="h-3 w-3" />}
              {cfg.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            aria-pressed={showLabels}
            onClick={() => setShowLabels((v) => !v)}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-50"
          >
            {showLabels ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
            {showLabels ? 'Hide Labels' : 'Show Labels'}
          </button>

          {allowDraw && (
            <>
              <button
                type="button"
                aria-pressed={drawMode}
                onClick={() => setDrawMode((v) => !v)}
                className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition ${
                  drawMode
                    ? 'border-amber-500 bg-amber-50 text-amber-900'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <PenTool className="h-3 w-3" />
                {drawMode ? 'Drawing ON' : 'Draw Route'}
              </button>
              {drawnPoints.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setDrawnPoints([]);
                    onDrawChange?.([]);
                  }}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2 py-1 text-[11px] font-semibold text-slate-600 hover:bg-slate-50"
                >
                  <Trash2 className="h-3 w-3" />
                  Clear ({drawnPoints.length})
                </button>
              )}
            </>
          )}
        </div>
      </div>

      {drawMode && (
        <p className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-1.5 text-[11px] font-medium text-amber-900">
          {drawPrompt} ({drawnPoints.length} point{drawnPoints.length === 1 ? '' : 's'} placed)
        </p>
      )}

      {/* Map Canvas */}
      <div
        ref={containerRef}
        aria-label="Interactive aerial and spatial learning map"
        className={`h-72 sm:h-80 w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-900 z-0 ${
          drawMode ? 'cursor-crosshair' : ''
        }`}
      />

      {/* Narrated Guided Camera Steps */}
      {steps.length > 0 && (
        <div className="rounded-xl border border-teal-200 bg-teal-50/60 p-3 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={activeStepIdx <= 0}
                onClick={() => {
                  setIsPlaying(false);
                  activateStep(activeStepIdx - 1);
                }}
                aria-label="Previous map step"
                className="rounded-lg border border-teal-200 bg-white p-1.5 text-teal-800 hover:bg-teal-50 disabled:opacity-40"
              >
                <SkipBack className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => {
                  const next = !isPlaying;
                  setIsPlaying(next);
                  if (next && activeStepIdx < 0) activateStep(0);
                  else if (next && activeStep?.narrationText && onSpeakText) {
                    onSpeakText(activeStep.narrationText);
                  }
                }}
                className="inline-flex items-center gap-1.5 rounded-lg bg-teal-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-teal-800"
              >
                {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                {isPlaying ? 'Pause Tour' : 'Play Aerial Tour'}
              </button>
              <button
                type="button"
                disabled={activeStepIdx >= steps.length - 1}
                onClick={() => {
                  setIsPlaying(false);
                  activateStep(activeStepIdx + 1);
                }}
                aria-label="Next map step"
                className="rounded-lg border border-teal-200 bg-white p-1.5 text-teal-800 hover:bg-teal-50 disabled:opacity-40"
              >
                <SkipForward className="h-3.5 w-3.5" />
              </button>
            </div>
            <span className="text-[11px] font-semibold uppercase tracking-wide text-teal-800">
              Stop {Math.max(activeStepIdx + 1, 1)} / {steps.length}
            </span>
          </div>

          {activeStep && (
            <div className="space-y-1">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-bold text-teal-950">{activeStep.label}</p>
                {activeStep.narrationText && onSpeakText && (
                  <button
                    type="button"
                    onClick={() => onSpeakText(activeStep.narrationText)}
                    className="inline-flex items-center gap-1 rounded-md border border-teal-200 bg-white px-2 py-0.5 text-[10px] font-semibold text-teal-800 hover:bg-teal-50"
                  >
                    <Volume2 className="h-3 w-3" /> Read
                  </button>
                )}
              </div>
              {activeStep.narrationText && (
                <p className="text-xs leading-relaxed text-slate-700">{activeStep.narrationText}</p>
              )}
            </div>
          )}

          <div className="flex flex-wrap gap-1.5">
            {steps.map((s, idx) => (
              <button
                key={s.id || idx}
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  activateStep(idx);
                }}
                className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition ${
                  idx === activeStepIdx
                    ? 'bg-teal-700 text-white'
                    : 'bg-white text-teal-800 border border-teal-200 hover:bg-teal-100'
                }`}
              >
                {idx + 1}. {s.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Keyboard-Accessible Landmark Selector */}
      {pins.length > 0 && (
        <div className="grid gap-1.5 sm:grid-cols-2" role="group" aria-label="Map landmarks">
          {pins.map((pin) => {
            const isSelected = selectedPinId === pin.id;
            const isCorrect = targetPinId ? pin.id === targetPinId : false;
            return (
              <button
                key={pin.id}
                type="button"
                onClick={() => {
                  setSelectedPinId(pin.id);
                  if (mapRef.current) {
                    mapRef.current.flyTo([pin.lat, pin.lng], Math.max(zoom, 16), { duration: 0.6 });
                  }
                  const ok = targetPinId ? pin.id === targetPinId : true;
                  if (ok && targetPinId) setShowLabels(true);
                  onSelectPin?.({ pinId: pin.id, isCorrect: ok, pin });
                }}
                className={`rounded-lg border px-2.5 py-1.5 text-left text-xs font-semibold transition ${
                  isSelected && targetPinId
                    ? isCorrect
                      ? 'border-emerald-600 bg-emerald-50 text-emerald-950'
                      : 'border-amber-500 bg-amber-50 text-amber-950'
                    : isSelected
                      ? 'border-teal-600 bg-teal-50 text-teal-950'
                      : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50'
                }`}
              >
                {pin.label}
              </button>
            );
          })}
        </div>
      )}

      {/* Pin Note / Check Feedback */}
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
            <strong>{pickedPin.label}:</strong>{' '}
            {targetPinId && !isPickedCorrect
              ? `Not the target landmark — try another pin on the map.`
              : pickedPin.note || 'Highlighted on the map above.'}
          </span>
        </div>
      )}
    </div>
  );
}
