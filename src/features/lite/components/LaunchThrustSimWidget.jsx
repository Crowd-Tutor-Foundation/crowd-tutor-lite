import React, { useState } from 'react';
import { Rocket, Flame, Weight, Layers, CheckCircle2, RotateCcw } from 'lucide-react';

/**
 * Custom Imagineer Interactive Widget: Launch Thrust vs. Weight Simulator.
 * Grade 4 physics sandbox: learners adjust Engine Thrust, Payload Weight, and
 * Multi-Stage Booster Drop to overcome gravity and reach space (100 km) / orbit!
 */
export default function LaunchThrustSimWidget({ activity, onComplete }) {
  const [thrust, setThrust] = useState(55); // 20 - 100
  const [payload, setPayload] = useState(40); // 10 - 90
  const [useStaging, setUseStaging] = useState(false);
  const [launched, setLaunched] = useState(false);

  // Simple Grade-4-intuitive net score:
  // Staging drops heavy empty tanks mid-flight (+28 bonus efficiency!)
  const gravityLoad = payload + 25;
  const effectiveThrust = thrust + (useStaging ? 28 : 0);
  const margin = effectiveThrust - gravityLoad;

  let altitudeKm = 0;
  let outcome = 'pad';
  let headline = 'Too heavy to lift off!';
  let explanation =
    'Gravity is pulling harder than your engine pushes. Add more thrust, lighten the payload, or turn on booster staging.';

  if (margin > 0 && margin < 15) {
    altitudeKm = 32;
    outcome = 'clouds';
    headline = 'Liftoff — but fell short of space (32 km)';
    explanation =
      'You beat gravity near the pad, so the rocket zoomed past the clouds—but it ran out of push before reaching the Kármán Line (100 km)!';
  } else if (margin >= 15 && margin < 32) {
    altitudeKm = 115;
    outcome = 'space';
    headline = 'Whoosh! You reached SPACE (115 km)!';
    explanation =
      'You crossed the 100 km Kármán Line! Now try turning on booster staging or trimming payload weight to hit full Earth orbit.';
  } else if (margin >= 32) {
    altitudeKm = 408;
    outcome = 'orbit';
    headline = 'ORBIT ACHIEVED (408 km — ISS height)!';
    explanation = useStaging
      ? 'Smart engineering! Dropping the empty booster stage shed dead weight so your rocket soared all the way to orbit!'
      : 'Pure power! You pushed all the way to orbit—notice how turning on booster staging lets you carry even MORE payload with less fuel.';
  }

  const heightPct = launched ? Math.min(94, Math.max(4, Math.round((altitudeKm / 420) * 90) + 4)) : 4;
  const reachedSpace = outcome === 'space' || outcome === 'orbit';

  const handleLaunch = () => {
    setLaunched(true);
    if (reachedSpace && onComplete) {
      onComplete({ thrust, payload, useStaging, altitudeKm, outcome });
    }
  };

  return (
    <div
      className="mt-4 space-y-4 rounded-2xl border border-indigo-200 bg-gradient-to-br from-slate-900 via-sky-950 to-indigo-950 p-4 text-white shadow-lg"
      data-testid="launch-thrust-sim-widget"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-amber-300">
          <Rocket className="h-3.5 w-3.5" /> Mission Control: Thrust vs. Weight Sim
        </span>
        <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-bold text-sky-100">
          Target: 100 km+ (Space)
        </span>
      </div>

      <div className="grid gap-4 sm:grid-cols-[1fr_130px]">
        {/* Controls */}
        <div className="space-y-3.5">
          <div>
            <div className="mb-1 flex items-center justify-between text-xs font-semibold">
              <span className="inline-flex items-center gap-1 text-amber-200">
                <Flame className="h-3.5 w-3.5" /> Engine Thrust (Push Up)
              </span>
              <span className="font-mono text-amber-300">{thrust}</span>
            </div>
            <input
              type="range"
              min={20}
              max={100}
              step={5}
              value={thrust}
              aria-label="Engine Thrust"
              onChange={(e) => {
                setThrust(Number(e.target.value));
                setLaunched(false);
              }}
              className="w-full accent-amber-400"
            />
          </div>

          <div>
            <div className="mb-1 flex items-center justify-between text-xs font-semibold">
              <span className="inline-flex items-center gap-1 text-sky-200">
                <Weight className="h-3.5 w-3.5" /> Payload Weight (Pull Down)
              </span>
              <span className="font-mono text-sky-300">{payload}</span>
            </div>
            <input
              type="range"
              min={10}
              max={90}
              step={5}
              value={payload}
              aria-label="Payload Weight"
              onChange={(e) => {
                setPayload(Number(e.target.value));
                setLaunched(false);
              }}
              className="w-full accent-sky-400"
            />
          </div>

          <label className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-white/15 bg-white/10 px-3 py-2.5 text-xs">
            <span className="flex items-center gap-2 font-semibold text-teal-100">
              <Layers className="h-4 w-4 text-teal-300" />
              <span>
                Drop Empty Booster Stage?
                <span className="block text-[10px] font-normal text-sky-200/80">
                  Sheds dead tank weight mid-flight (+28 boost!)
                </span>
              </span>
            </span>
            <input
              type="checkbox"
              checked={useStaging}
              onChange={(e) => {
                setUseStaging(e.target.checked);
                setLaunched(false);
              }}
              className="h-4 w-4 accent-teal-400"
            />
          </label>

          {/* Net force summary */}
          <div className="grid grid-cols-3 gap-2 rounded-xl bg-black/25 p-2.5 text-center text-[11px]">
            <div>
              <span className="block text-slate-300">Push Up</span>
              <span className="font-mono text-sm font-bold text-amber-300">{effectiveThrust}</span>
            </div>
            <div>
              <span className="block text-slate-300">Gravity</span>
              <span className="font-mono text-sm font-bold text-sky-300">{gravityLoad}</span>
            </div>
            <div>
              <span className="block text-slate-300">Net Lift</span>
              <span
                className={`font-mono text-sm font-bold ${
                  margin >= 15 ? 'text-emerald-300' : margin > 0 ? 'text-amber-300' : 'text-rose-300'
                }`}
              >
                {margin >= 0 ? `+${margin}` : margin}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleLaunch}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-amber-500 px-4 py-2.5 text-xs font-extrabold uppercase tracking-wide text-slate-950 shadow-md hover:bg-amber-400"
              data-testid="launch-rocket-btn"
            >
              <Rocket className="h-4 w-4" /> Launch Rocket!
            </button>
            {launched && (
              <button
                type="button"
                onClick={() => setLaunched(false)}
                aria-label="Reset launch pad"
                className="rounded-xl border border-white/20 bg-white/10 p-2.5 text-white hover:bg-white/20"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Vertical altitude meter */}
        <div className="relative flex min-h-[210px] flex-col justify-between overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-t from-sky-600/40 via-indigo-900/70 to-black/80 px-2 py-2 text-[10px]">
          <div className="flex justify-between text-sky-200/80">
            <span>Orbit</span>
            <span>400 km</span>
          </div>
          {/* Kármán Line */}
          <div
            className="absolute inset-x-0 border-t border-dashed border-amber-300/70 px-2 pt-0.5 text-[9px] font-bold text-amber-200"
            style={{ bottom: '28%' }}
          >
            100 km · Space
          </div>
          <div className="flex justify-between text-sky-100/70">
            <span>Pad</span>
            <span>0 km</span>
          </div>

          {/* Animated rocket icon */}
          <div
            className="absolute left-1/2 -translate-x-1/2 transition-all duration-700 ease-out"
            style={{ bottom: `${heightPct}%` }}
            aria-hidden="true"
          >
            <div className="flex flex-col items-center">
              <Rocket className="h-6 w-6 -rotate-45 text-white drop-shadow-[0_0_8px_rgba(251,191,36,0.9)]" />
              {launched && margin > 0 && (
                <span className="mt-0.5 h-3 w-1.5 rounded-full bg-amber-400 blur-[1px]" />
              )}
            </div>
          </div>
        </div>
      </div>

      {launched && (
        <div
          role="status"
          className={`rounded-xl border px-3.5 py-2.5 text-xs ${
            reachedSpace
              ? 'border-emerald-400/60 bg-emerald-500/20 text-emerald-100'
              : 'border-amber-400/60 bg-amber-500/20 text-amber-100'
          }`}
        >
          <p className="flex items-center gap-1.5 font-extrabold">
            {reachedSpace && <CheckCircle2 className="h-4 w-4 text-emerald-300" />}
            {headline}
          </p>
          <p className="mt-1 leading-relaxed opacity-95">{explanation}</p>
        </div>
      )}
      {activity?.prompt && !launched && (
        <p className="text-[11px] text-sky-200/80">
          Tip: Slide thrust higher, drop payload weight, or try booster staging — then tap <strong>Launch Rocket!</strong>
        </p>
      )}
    </div>
  );
}
