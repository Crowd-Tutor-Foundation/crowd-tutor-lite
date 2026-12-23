import React, { useState } from 'react';
import { Flame, CheckCircle2, Smile, Clock, ShieldCheck, RotateCcw } from 'lucide-react';

/**
 * Custom Imagineer Interactive Widget: Rush-Hour Station Simulator.
 * New hires balance Order Speed, Read-Back Accuracy, and Hospitality Focus
 * during peak Friday Lunch Rush to hit green targets on all three KPIs.
 */
export default function RushHourStationSim({ activity, onComplete }) {
  const [speed, setSpeed] = useState(85); // 20 - 100
  const [readBack, setReadBack] = useState(35); // 0 - 100
  const [hospitality, setHospitality] = useState(40); // 0 - 100
  const [tested, setTested] = useState(false);

  // Realistic restaurant trade-off model:
  // Excessive rushing without read-back causes wrong orders; balanced cadence wins!
  const accuracyScore = Math.max(0, Math.min(100, Math.round(readBack * 0.8 + (100 - speed) * 0.45)));
  const waitScore = Math.max(0, Math.min(100, Math.round(speed * 0.85 + (100 - hospitality) * 0.2)));
  const guestScore = Math.max(0, Math.min(100, Math.round(hospitality * 0.65 + accuracyScore * 0.35)));

  const passed = accuracyScore >= 70 && waitScore >= 60 && guestScore >= 70;

  const handleRunShift = () => {
    setTested(true);
    if (passed && onComplete) {
      onComplete({ speed, readBack, hospitality, accuracyScore, waitScore, guestScore });
    }
  };

  return (
    <div
      className="mt-4 space-y-4 rounded-2xl border border-amber-300 bg-gradient-to-br from-amber-50 via-white to-rose-50 p-4 shadow-sm"
      data-testid="rush-hour-sim"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-rose-800">
          <Flame className="h-3.5 w-3.5 text-amber-600" /> Friday Lunch Rush Simulator
        </span>
        <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-bold text-slate-700 ring-1 ring-slate-200">
          Targets: Wait ≥ 60 · Accuracy ≥ 70 · Guest ≥ 70
        </span>
      </div>

      <div className="space-y-3">
        <div>
          <div className="mb-1 flex justify-between text-xs font-semibold text-slate-800">
            <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5 text-amber-600" /> Push Line Speed</span>
            <span className="font-mono">{speed}%</span>
          </div>
          <input
            type="range"
            min={20}
            max={100}
            step={5}
            value={speed}
            aria-label="Push Line Speed"
            onChange={(e) => { setSpeed(Number(e.target.value)); setTested(false); }}
            className="w-full accent-amber-500"
          />
        </div>

        <div>
          <div className="mb-1 flex justify-between text-xs font-semibold text-slate-800">
            <span className="inline-flex items-center gap-1"><ShieldCheck className="h-3.5 w-3.5 text-teal-600" /> Order Read-Back Check</span>
            <span className="font-mono">{readBack}%</span>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            step={5}
            value={readBack}
            aria-label="Order Read-Back Check"
            onChange={(e) => { setReadBack(Number(e.target.value)); setTested(false); }}
            className="w-full accent-teal-600"
          />
        </div>

        <div>
          <div className="mb-1 flex justify-between text-xs font-semibold text-slate-800">
            <span className="inline-flex items-center gap-1"><Smile className="h-3.5 w-3.5 text-rose-600" /> Eye Contact &amp; Warm Greeting</span>
            <span className="font-mono">{hospitality}%</span>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            step={5}
            value={hospitality}
            aria-label="Eye Contact and Warm Greeting"
            onChange={(e) => { setHospitality(Number(e.target.value)); setTested(false); }}
            className="w-full accent-rose-500"
          />
        </div>
      </div>

      {/* Live KPI bars */}
      <div className="grid grid-cols-3 gap-2 rounded-xl bg-white p-3 text-center text-xs shadow-sm ring-1 ring-slate-200/80">
        <div>
          <span className="block text-[10px] font-bold uppercase text-slate-500">Speed</span>
          <span className={`font-mono text-base font-extrabold ${waitScore >= 60 ? 'text-emerald-700' : 'text-amber-700'}`}>
            {waitScore}
          </span>
        </div>
        <div>
          <span className="block text-[10px] font-bold uppercase text-slate-500">Accuracy</span>
          <span className={`font-mono text-base font-extrabold ${accuracyScore >= 70 ? 'text-emerald-700' : 'text-rose-700'}`}>
            {accuracyScore}
          </span>
        </div>
        <div>
          <span className="block text-[10px] font-bold uppercase text-slate-500">Guest Care</span>
          <span className={`font-mono text-base font-extrabold ${guestScore >= 70 ? 'text-emerald-700' : 'text-amber-700'}`}>
            {guestScore}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={handleRunShift}
          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-rose-700 px-4 py-2.5 text-xs font-extrabold uppercase tracking-wide text-white shadow-sm hover:bg-rose-800"
        >
          Run Lunch Rush Wave
        </button>
        {tested && (
          <button
            type="button"
            onClick={() => { setSpeed(70); setReadBack(80); setHospitality(75); setTested(false); }}
            aria-label="Reset station sliders"
            className="rounded-xl border border-slate-300 bg-white p-2.5 text-slate-700 hover:bg-slate-50"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        )}
      </div>

      {tested && (
        <p
          role="status"
          className={`flex items-start gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold ${
            passed
              ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
              : 'border-amber-300 bg-amber-50 text-amber-900'
          }`}
        >
          {passed && <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />}
          <span>
            {passed
              ? 'Shift nailed! Balancing line speed with quick read-backs and warm greetings kept every car moving AND every order right.'
              : 'Not quite balanced yet—rushing too hard causes wrong orders, while skipping greetings drops guest satisfaction. Tweak your sliders and run again!'}
          </span>
        </p>
      )}
      {activity?.prompt && !tested && (
        <p className="text-[11px] text-slate-600">
          Hint: Notice how slowing down slightly to read back orders prevents costly remakes!
        </p>
      )}
    </div>
  );
}
