import React, { useState } from 'react';
import { Camera, CheckCircle2, Eye, Flag, Sun, Sparkles } from 'lucide-react';

const DEFAULT_CASES = [
  {
    id: 'flag',
    title: 'Claim 1: "The Flag Is Waving in Wind"',
    IconKey: 'flag',
    skepticClaim:
      'In the Apollo 11 photos, the American flag looks rippled—just like wind blowing on a soundstage.',
    options: [
      {
        id: 'rod',
        label: 'A horizontal L-shaped metal rod holds the top edge out, and twists froze ripples in place.',
        correct: true,
        explanation:
          'Verified! NASA knew there is no wind on the Moon, so engineers stitched a telescoping crossbar along the top. The stiff nylon ripples stayed frozen after the astronauts stopped twisting the pole.',
      },
      {
        id: 'fan',
        label: 'A hidden studio fan kept blowing air across the set during filming.',
        correct: false,
        explanation:
          'Watch the video frames: once the astronauts let go, the flag sits completely still—and nearby lunar dust drops straight down like sand in a vacuum with zero billowing.',
      },
    ],
  },
  {
    id: 'stars',
    title: 'Claim 2: "There Are No Stars in the Black Sky"',
    IconKey: 'stars',
    skepticClaim:
      'Without clouds or atmosphere, the lunar sky should be packed with glowing stars—yet the sky is pitch black.',
    options: [
      {
        id: 'exposure',
        label: 'Camera shutter speed was set fast for sunlit astronauts & bright grey dust, dimming faint stars.',
        correct: true,
        explanation:
          'Verified camera physics! You can test this tonight with your phone: take a photo of a friend under a bright streetlight and the background stars disappear completely.',
      },
      {
        id: 'backdrop',
        label: 'The black studio curtain forgot to paint stars on it.',
        correct: false,
        explanation:
          'If NASA had tried to fake the Moon, stars would be the FIRST thing a movie crew would add—missing stars actually matches real daytime camera exposure physics!',
      },
    ],
  },
  {
    id: 'shadows',
    title: 'Claim 3: "Shadows Don’t Point the Same Way"',
    IconKey: 'shadows',
    skepticClaim:
      'If the Sun is the only light source, every shadow should be perfectly parallel—so angled shadows mean studio spotlights.',
    options: [
      {
        id: 'terrain',
        label: 'Uneven hills, slopes, and camera perspective make parallel shadows look tilted in 2D photos.',
        correct: true,
        explanation:
          'Verified geometry! Step outside on a sunny afternoon and watch shadows bend across a hilly park or stairs—even from one single Sun, uneven terrain breaks parallel lines.',
      },
      {
        id: 'spotlights',
        label: 'Multiple spotlights hidden off-camera cast crossed shadows.',
        correct: false,
        explanation:
          'Multiple spotlights would create MULTIPLE shadows behind every single astronaut and rock—yet every object in the Apollo photos casts exactly one sharp shadow.',
      },
    ],
  },
];

function CaseIcon({ kind }) {
  if (kind === 'flag') return <Flag className="h-4 w-4 text-amber-300" />;
  if (kind === 'stars') return <Camera className="h-4 w-4 text-sky-300" />;
  return <Sun className="h-4 w-4 text-orange-300" />;
}

/**
 * Custom Imagineer Interactive Widget: Moon Landing Photo & Lighting Forensics Lab.
 * Learners test the 3 most famous visual conspiracy claims against real physics
 * and camera optics, earning completion once all 3 cases are verified.
 */
export default function MoonPhotoForensicsLab({ activity, onComplete }) {
  const cases = Array.isArray(activity?.cases) && activity.cases.length > 0 ? activity.cases : DEFAULT_CASES;
  const [activeIdx, setActiveIdx] = useState(0);
  const [solved, setSolved] = useState({}); // { [caseId]: optionId }
  const [feedback, setFeedback] = useState({}); // { [caseId]: { ok, text } }

  const cur = cases[activeIdx] || cases[0];
  const solvedCount = Object.keys(solved).length;
  const allSolved = solvedCount >= cases.length;

  const handlePick = (opt) => {
    setFeedback((prev) => ({
      ...prev,
      [cur.id]: { ok: Boolean(opt.correct), text: opt.explanation },
    }));
    if (opt.correct) {
      const next = { ...solved, [cur.id]: opt.id };
      setSolved(next);
      if (Object.keys(next).length >= cases.length && onComplete) {
        onComplete({ solvedCases: Object.keys(next), total: cases.length });
      }
    }
  };

  return (
    <div
      className="mt-4 space-y-4 rounded-2xl border border-slate-700 bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 p-4 text-white shadow-lg"
      data-testid="moon-forensics-lab"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-amber-300">
          <Sparkles className="h-3.5 w-3.5" /> Archive Forensics Lab
        </span>
        <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-bold text-sky-100">
          {solvedCount} / {cases.length} claims investigated
        </span>
      </div>

      {/* Case Tabs */}
      <div className="grid grid-cols-3 gap-2">
        {cases.map((c, idx) => {
          const isActive = idx === activeIdx;
          const isDone = Boolean(solved[c.id]);
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`flex items-center justify-center gap-1.5 rounded-xl border px-2 py-2 text-[11px] font-bold transition ${
                isActive
                  ? 'border-amber-400 bg-amber-500/20 text-amber-100'
                  : isDone
                    ? 'border-emerald-400/60 bg-emerald-500/15 text-emerald-100'
                    : 'border-white/15 bg-white/5 text-slate-300 hover:bg-white/10'
              }`}
            >
              {isDone ? <CheckCircle2 className="h-3.5 w-3.5 text-emerald-300" /> : <CaseIcon kind={c.IconKey} />}
              <span className="truncate">Case {idx + 1}</span>
            </button>
          );
        })}
      </div>

      {/* Active Case */}
      <div className="space-y-3 rounded-xl border border-white/15 bg-black/30 p-3.5">
        <div className="flex items-start gap-2">
          <Eye className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
          <div>
            <h4 className="text-sm font-bold text-white">{cur.title}</h4>
            <p className="mt-1 text-xs leading-relaxed text-slate-300">
              <span className="font-semibold text-amber-200">Viral Doubt: </span>
              {cur.skepticClaim}
            </p>
          </div>
        </div>

        <p className="text-[11px] font-semibold uppercase tracking-wide text-sky-200">
          Which explanation survives a physics &amp; archive check?
        </p>

        <div className="space-y-2">
          {cur.options.map((opt) => {
            const isPickedCorrect = solved[cur.id] === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => handlePick(opt)}
                className={`w-full rounded-xl border px-3 py-2.5 text-left text-xs leading-snug transition ${
                  isPickedCorrect
                    ? 'border-emerald-400 bg-emerald-500/25 font-semibold text-emerald-100'
                    : 'border-white/15 bg-white/5 text-slate-100 hover:border-amber-300/60 hover:bg-white/10'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        {feedback[cur.id] && (
          <div
            role="status"
            className={`rounded-xl border px-3 py-2 text-xs leading-relaxed ${
              feedback[cur.id].ok
                ? 'border-emerald-400/60 bg-emerald-500/20 text-emerald-100'
                : 'border-amber-400/60 bg-amber-500/20 text-amber-100'
            }`}
          >
            {feedback[cur.id].text}
          </div>
        )}
      </div>

      {allSolved && (
        <p className="flex items-center gap-1.5 rounded-xl border border-emerald-400/60 bg-emerald-500/20 px-3 py-2 text-xs font-bold text-emerald-100">
          <CheckCircle2 className="h-4 w-4 text-emerald-300" />
          All 3 forensic cases investigated — you can advance to the next step!
        </p>
      )}
    </div>
  );
}
