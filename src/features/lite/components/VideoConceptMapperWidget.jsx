import { useState } from 'react';
import { ExternalLink, GitBranch, Play, CheckCircle2 } from 'lucide-react';

/**
 * VideoConceptMapperWidget — Interactive Video Concept Map for Crowd Tutor Lite.
 * Zero Firebase / Three.js dependencies.
 *
 * Replaces the artificial "featured chapter lock" with:
 *   - Full continuous video playback (no forced `end=` cutoff)
 *   - Visual linked concept-node map (timeline spine -> connected nodes)
 *   - Clicking any concept node seeks the YouTube player straight to its verified timestamp
 *   - Shows exact creator-verified chapter / transcript relationship
 */
export default function VideoConceptMapperWidget({
  videoId,
  title = 'Video Concept Map',
  timelinePrompts = [],
  conceptEdges = [],
  onSeek,
  initialStartSeconds = null,
}) {
  const [activeSeconds, setActiveSeconds] = useState(
    typeof initialStartSeconds === 'number' ? initialStartSeconds : null
  );
  const [visitedIndices, setVisitedIndices] = useState({});
  const [selectedIdx, setSelectedIdx] = useState(null);

  if (!videoId) return null;

  const params = new URLSearchParams({ rel: '0', modestbranding: '1' });
  if (typeof activeSeconds === 'number') {
    params.set('start', String(activeSeconds));
    params.set('autoplay', '1');
  }
  const embedUrl = `https://www.youtube-nocookie.com/embed/${videoId}?${params.toString()}`;
  const watchUrl = `https://www.youtube.com/watch?v=${videoId}${
    typeof activeSeconds === 'number' ? `&t=${activeSeconds}s` : ''
  }`;

  const handleSelectNode = (tp, idx) => {
    setSelectedIdx(idx);
    setVisitedIndices((prev) => ({ ...prev, [idx]: true }));
    if (typeof tp.seconds === 'number') {
      setActiveSeconds(tp.seconds);
    }
    onSeek?.({ index: idx, label: tp.label, seconds: tp.seconds, concept: tp.concept });
  };

  const selectedNode = selectedIdx !== null ? timelinePrompts[selectedIdx] : null;
  const visitedCount = Object.keys(visitedIndices).length;

  return (
    <div className="space-y-3">
      {/* Continuous YouTube Player (no artificial end cutoff) */}
      <div className="space-y-1.5">
        <div className="aspect-video overflow-hidden rounded-xl border border-slate-200 bg-slate-950">
          <iframe
            key={`${videoId}-${activeSeconds ?? 'full'}`}
            title={title}
            src={embedUrl}
            referrerPolicy="strict-origin-when-cross-origin"
            className="h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-600">
          <span>
            {typeof activeSeconds === 'number'
              ? `Playing from ${Math.floor(activeSeconds / 60)}:${String(activeSeconds % 60).padStart(2, '0')} · Watch freely or jump to any node below.`
              : 'Full documentary unlocked · Click any concept node on the map to jump directly to it.'}
          </span>
          <a
            href={watchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-teal-700 hover:underline"
          >
            Open on YouTube <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </div>

      {/* Visual Concept-Map Spine */}
      {timelinePrompts.length > 0 && (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-700">
              <GitBranch className="h-3.5 w-3.5 text-teal-700" />
              Interactive Video Concept Map
            </span>
            <span className="text-[11px] font-semibold text-teal-800">
              {visitedCount} / {timelinePrompts.length} explored
            </span>
          </div>

          <div className="overflow-x-auto pb-1">
            <div className="flex items-stretch gap-2 min-w-max">
              {timelinePrompts.map((tp, idx) => {
                const isSelected = selectedIdx === idx;
                const isVisited = Boolean(visitedIndices[idx]);
                const edge = conceptEdges.find((e) => e.fromIndex === idx);
                return (
                  <div key={`${tp.label}-${idx}`} className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleSelectNode(tp, idx)}
                      className={`group flex w-44 flex-col items-start gap-1 rounded-xl border p-2.5 text-left transition ${
                        isSelected
                          ? 'border-teal-600 bg-teal-50 ring-2 ring-teal-200'
                          : isVisited
                            ? 'border-emerald-300 bg-emerald-50/70'
                            : 'border-slate-200 bg-white hover:border-teal-400 hover:bg-teal-50/40'
                      }`}
                    >
                      <div className="flex w-full items-center justify-between gap-1">
                        <span className="inline-flex items-center gap-1 rounded-md bg-slate-900 px-1.5 py-0.5 text-[10px] font-bold text-white">
                          <Play className="h-2.5 w-2.5" />
                          {tp.label}
                        </span>
                        {isVisited && (
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                        )}
                      </div>
                      <span className="text-xs font-bold leading-snug text-slate-900">
                        {tp.concept || tp.label}
                      </span>
                      <span className="line-clamp-2 text-[10px] leading-snug text-slate-600">
                        {tp.prompt}
                      </span>
                    </button>

                    {idx < timelinePrompts.length - 1 && (
                      <div className="flex flex-col items-center justify-center px-0.5 text-slate-400">
                        <span className="text-[9px] font-semibold uppercase tracking-tight text-slate-500 whitespace-nowrap">
                          {edge?.label || 'leads to'}
                        </span>
                        <span className="text-base leading-none">→</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {selectedNode && (
            <div className="rounded-lg border border-teal-200 bg-white p-2.5 text-xs text-slate-800">
              <span className="font-bold text-teal-800">
                {selectedNode.concept || selectedNode.label} ({selectedNode.label}):{' '}
              </span>
              {selectedNode.prompt}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
