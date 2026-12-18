import { useEffect, useMemo, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import {
  Compass,
  Navigation,
  Volume2,
  Users,
  BookOpen,
  Sparkles,
  Footprints,
  Lock,
  CheckCircle2,
  ArrowLeft,
} from 'lucide-react';
import {
  evaluateRadarProximity,
  formatDistanceMeters,
  loadDiscoveredStopIds,
  saveDiscoveredStopIds,
} from '../utils/radarDiscovery.js';

function makeCircleHoleRing(lat, lng, radiusMeters = 170, steps = 28) {
  const latDeg = radiusMeters / 111320;
  const lngDeg = radiusMeters / (111320 * Math.cos((lat * Math.PI) / 180));
  const ring = [];
  for (let i = 0; i < steps; i += 1) {
    const theta = (2 * Math.PI * i) / steps;
    ring.push([lat + latDeg * Math.sin(theta), lng + lngDeg * Math.cos(theta)]);
  }
  return ring;
}

/**
 * Virtual Exploration Radar with Fog-of-War Discovery.
 * Undiscovered stops stay hidden under the fog until the learner walks near them,
 * permanently revealing them on the map and unlocking both an in-person eyes-up
 * role-play encounter and a deep at-home/classroom MMMAAP concept module.
 */
export default function ExplorationRadarWidget({
  trail,
  onOpenUnlockedConcept,
  onBackHome,
}) {
  const mapElRef = useRef(null);
  const mapRef = useRef(null);
  const overlayLayerRef = useRef(null);
  const watchIdRef = useRef(null);

  const [discoveredIds, setDiscoveredIds] = useState(() => loadDiscoveredStopIds());
  const [userCoords, setUserCoords] = useState(null);
  const [gpsStatus, setGpsStatus] = useState('idle'); // 'idle' | 'watching' | 'simulating' | 'error'
  const [gpsMessage, setGpsMessage] = useState('');
  const [selectedStopId, setSelectedStopId] = useState(null);
  const [branchChoiceByStop, setBranchChoiceByStop] = useState({});
  const [peerDoneByStop, setPeerDoneByStop] = useState({});

  const { withDistances } = useMemo(
    () => evaluateRadarProximity(userCoords, trail?.stops || [], discoveredIds),
    [userCoords, trail?.stops, discoveredIds]
  );

  const applyUserCoords = (coords) => {
    setUserCoords(coords);
    const { newlyDiscovered } = evaluateRadarProximity(coords, trail?.stops || [], discoveredIds);
    if (newlyDiscovered.length > 0) {
      const merged = Array.from(new Set([...discoveredIds, ...newlyDiscovered]));
      setDiscoveredIds(merged);
      saveDiscoveredStopIds(merged);
      setSelectedStopId(newlyDiscovered[0]);
      setGpsMessage(`Discovered ${newlyDiscovered.length} nearby placard(s)! Permanently added to your map.`);
    }
  };

  const discoveredStops = withDistances.filter((s) => s.isDiscovered);
  const hiddenCount = withDistances.length - discoveredStops.length;
  const activeStop =
    withDistances.find((s) => s.id === selectedStopId && s.isDiscovered) ||
    discoveredStops[0] ||
    null;

  const speakText = (text) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window) || !text) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(String(text));
    u.rate = 0.98;
    window.speechSynthesis.speak(u);
  };

  // Initialize Leaflet map
  useEffect(() => {
    if (!mapElRef.current || mapRef.current) return undefined;
    const center = trail?.center || { lat: 43.5446, lng: -80.2484 };
    const map = L.map(mapElRef.current, {
      center: [center.lat, center.lng],
      zoom: 16,
      zoomControl: true,
    });
    L.tileLayer(
      'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',
      {
        attribution: 'Tiles © Esri',
        maxZoom: 19,
      }
    ).addTo(map);
    overlayLayerRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;

    return () => {
      if (watchIdRef.current !== null && navigator.geolocation) {
        navigator.geolocation.clearWatch(watchIdRef.current);
      }
      map.remove();
      mapRef.current = null;
    };
  }, [trail?.center]);

  // Update Fog-of-War polygon, discovered pins, and user radar dot
  useEffect(() => {
    const map = mapRef.current;
    const group = overlayLayerRef.current;
    if (!map || !group) return;
    group.clearLayers();

    const worldOuter = [
      [85, -180],
      [85, 180],
      [-85, 180],
      [-85, -180],
    ];
    const holes = discoveredStops.map((s) => makeCircleHoleRing(s.lat, s.lng, 165));
    if (userCoords) {
      holes.push(makeCircleHoleRing(userCoords.lat, userCoords.lng, 140));
    }

    // Fog of war covering unexplored areas
    L.polygon([worldOuter, ...holes], {
      stroke: false,
      fillColor: '#0f172a',
      fillOpacity: 0.72,
      interactive: false,
    }).addTo(group);

    // Discovered stop markers ONLY (hidden stops remain invisible under the fog)
    discoveredStops.forEach((stop) => {
      const isSelected = activeStop?.id === stop.id;
      const marker = L.circleMarker([stop.lat, stop.lng], {
        radius: isSelected ? 10 : 8,
        color: '#ffffff',
        weight: 2.5,
        fillColor: isSelected ? '#0d9488' : '#14b8a6',
        fillOpacity: 1,
      }).addTo(group);
      marker.bindTooltip(stop.title, { permanent: true, direction: 'top', offset: [0, -8] });
      marker.on('click', () => setSelectedStopId(stop.id));
    });

    if (userCoords) {
      L.circle([userCoords.lat, userCoords.lng], {
        radius: 120,
        color: '#38bdf8',
        weight: 1.5,
        dashArray: '4 4',
        fillColor: '#38bdf8',
        fillOpacity: 0.12,
        interactive: false,
      }).addTo(group);
      L.circleMarker([userCoords.lat, userCoords.lng], {
        radius: 6,
        color: '#ffffff',
        weight: 2,
        fillColor: '#0284c7',
        fillOpacity: 1,
        interactive: false,
      }).addTo(group);
    }
  }, [discoveredStops, userCoords, activeStop?.id]);

  const startLiveGps = () => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setGpsStatus('error');
      setGpsMessage('Geolocation is unavailable on this browser. Use Simulate Walk below to test.');
      return;
    }
    setGpsStatus('watching');
    setGpsMessage('Scanning nearby GPS for hidden placards...');
    if (watchIdRef.current !== null) {
      navigator.geolocation.clearWatch(watchIdRef.current);
    }
    watchIdRef.current = navigator.geolocation.watchPosition(
      (pos) => {
        const coords = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        applyUserCoords(coords);
        mapRef.current?.panTo([coords.lat, coords.lng]);
      },
      (err) => {
        setGpsStatus('error');
        setGpsMessage(`GPS unavailable (${err.message}). Use Simulate Walk below to preview.`);
      },
      { enableHighAccuracy: true, maximumAge: 5000, timeout: 10000 }
    );
  };

  const simulateStepToNextHidden = () => {
    const nextHidden = withDistances.find((s) => !s.isDiscovered) || withDistances[0];
    if (!nextHidden) return;
    setGpsStatus('simulating');
    applyUserCoords({ lat: nextHidden.lat, lng: nextHidden.lng });
    mapRef.current?.panTo([nextHidden.lat, nextHidden.lng]);
  };

  const selectedBranchId = activeStop ? branchChoiceByStop[activeStop.id] : null;
  const selectedBranch = activeStop?.fieldEncounter?.branches?.find(
    (b) => b.id === selectedBranchId
  );

  return (
    <section className="mx-auto max-w-4xl space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex items-center gap-2.5">
          {onBackHome && (
            <button
              type="button"
              onClick={onBackHome}
              className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-50"
              aria-label="Back to home"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
          )}
          <div>
            <h2 className="flex items-center gap-1.5 text-base font-bold text-slate-900">
              <Compass className="h-4 w-4 text-teal-600" />
              {trail?.title || 'Exploration Radar'}
            </h2>
            <p className="text-xs text-slate-600">
              {discoveredStops.length} / {withDistances.length} placards revealed •{' '}
              {hiddenCount > 0 ? `${hiddenCount} hidden under fog of war` : 'Full trail revealed!'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={startLiveGps}
            className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-3 py-2 text-xs font-semibold text-white hover:bg-teal-700"
          >
            <Navigation className="h-3.5 w-3.5" />
            {gpsStatus === 'watching' ? 'Radar Active' : 'Scan Live GPS'}
          </button>
          <button
            type="button"
            onClick={simulateStepToNextHidden}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            title="Walk to the next hidden placard to test Fog-of-War discovery"
          >
            <Footprints className="h-3.5 w-3.5" />
            Simulate Walk
          </button>
        </div>
      </div>

      {gpsMessage && (
        <div className="rounded-xl border border-teal-200 bg-teal-50 px-4 py-2 text-xs font-medium text-teal-900">
          {gpsMessage}
        </div>
      )}

      {/* Fog-of-War Leaflet Map */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 shadow-sm">
        <div ref={mapElRef} className="h-72 w-full sm:h-80" />
      </div>

      {/* Discovered Placard Chips */}
      <div className="flex flex-wrap gap-2">
        {withDistances.map((stop, idx) =>
          stop.isDiscovered ? (
            <button
              key={stop.id}
              type="button"
              onClick={() => {
                setSelectedStopId(stop.id);
                mapRef.current?.panTo([stop.lat, stop.lng]);
              }}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                activeStop?.id === stop.id
                  ? 'bg-teal-600 text-white'
                  : 'border border-teal-200 bg-teal-50 text-teal-900 hover:bg-teal-100'
              }`}
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              {stop.title}
              {stop.distanceMeters !== null && (
                <span className="opacity-80">({formatDistanceMeters(stop.distanceMeters)})</span>
              )}
            </button>
          ) : (
            <span
              key={stop.id}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-500"
            >
              <Lock className="h-3 w-3" />
              Undiscovered Stop #{idx + 1}
              {stop.distanceMeters !== null && ` (${formatDistanceMeters(stop.distanceMeters)})`}
            </span>
          )
        )}
      </div>

      {/* Situated Field Encounter vs. Unlocked Home/Class Module */}
      {activeStop ? (
        <div className="grid gap-4 lg:grid-cols-2">
          {/* Layer 1: In-Person Eyes-Up Role-Play + Peer */}
          <div className="rounded-2xl border border-amber-200 bg-amber-50/40 p-5 space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-bold uppercase text-amber-900">
                  In-Person Field Encounter
                </span>
                <h3 className="mt-1.5 text-base font-bold text-slate-900">{activeStop.title}</h3>
                <p className="text-[11px] text-slate-500">{activeStop.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => speakText(activeStop.fieldEncounter.eyesUpPrompt)}
                className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-slate-800"
              >
                <Volume2 className="h-3.5 w-3.5" />
                Listen
              </button>
            </div>

            <p className="text-sm leading-relaxed text-slate-800">
              {activeStop.fieldEncounter.eyesUpPrompt}
            </p>

            <div className="space-y-2 pt-1">
              <p className="text-xs font-bold text-slate-700">
                {activeStop.fieldEncounter.roleplayPrompt}
              </p>
              {activeStop.fieldEncounter.branches.map((b) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => {
                    setBranchChoiceByStop((prev) => ({ ...prev, [activeStop.id]: b.id }));
                    speakText(b.response);
                  }}
                  className={`w-full rounded-xl border px-3 py-2 text-left text-xs font-medium transition ${
                    selectedBranchId === b.id
                      ? 'border-teal-500 bg-teal-50 text-teal-950 font-semibold'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {b.label}
                </button>
              ))}
              {selectedBranch && (
                <div className="rounded-xl border border-teal-200 bg-white p-3 text-xs text-slate-800">
                  {selectedBranch.response}
                </div>
              )}
            </div>

            <div className="rounded-xl border border-amber-200 bg-white p-3 space-y-2">
              <p className="flex items-center gap-1.5 text-xs font-bold text-slate-800">
                <Users className="h-3.5 w-3.5 text-amber-700" />
                In-Person Peer Challenge (Same Location)
              </p>
              <p className="text-xs text-slate-600">{activeStop.inPersonPeer}</p>
              <button
                type="button"
                onClick={() =>
                  setPeerDoneByStop((prev) => ({
                    ...prev,
                    [activeStop.id]: !prev[activeStop.id],
                  }))
                }
                className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold ${
                  peerDoneByStop[activeStop.id]
                    ? 'bg-emerald-600 text-white'
                    : 'border border-slate-300 bg-slate-50 text-slate-700'
                }`}
              >
                {peerDoneByStop[activeStop.id]
                  ? '✓ Shared with Partner'
                  : 'Mark Partner Discussion Done'}
              </button>
            </div>
          </div>

          {/* Layer 2: Unlocked Home / Classroom Deep Module */}
          <div className="flex flex-col justify-between rounded-2xl border border-teal-200 bg-white p-5 space-y-4">
            <div className="space-y-2">
              <span className="rounded-full bg-teal-100 px-2.5 py-0.5 text-[10px] font-bold uppercase text-teal-900">
                Unlocked for Home &amp; Classroom
              </span>
              <h3 className="text-base font-bold text-slate-900">
                Deep MMMAAP Concept Module
              </h3>
              <p className="text-xs leading-relaxed text-slate-600">
                {activeStop.classroomBridge}
              </p>
              <p className="text-xs text-slate-500">
                Save the heavy reading, Video Concept Mapper, Easy ● → Medium ◆ → Hard ★ ladder,
                and Peer Commons response for when you are back in class or at home.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onOpenUnlockedConcept?.(activeStop)}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-teal-600 px-4 py-3 text-sm font-semibold text-white hover:bg-teal-700"
            >
              <BookOpen className="h-4 w-4" />
              Open Unlocked Module
              <Sparkles className="h-4 w-4" />
            </button>
          </div>
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center space-y-2">
          <Compass className="mx-auto h-7 w-7 text-teal-600" />
          <p className="text-sm font-bold text-slate-800">
            The map is covered in Fog of War
          </p>
          <p className="text-xs text-slate-600">
            Tap <strong>Scan Live GPS</strong> while walking downtown, or tap{' '}
            <strong>Simulate Walk</strong> to reveal your first Guelph placard.
          </p>
        </div>
      )}
    </section>
  );
}
