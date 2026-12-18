import { useEffect, useRef, useState } from 'react';
import { QrCode, X, Camera, ArrowRight } from 'lucide-react';

/**
 * Lightweight QR Code Scanner Modal for Crowd Tutor Lite.
 * Uses native BarcodeDetector + rear camera when supported, with a clean
 * URL/code paste fallback for browsers without BarcodeDetector (e.g. iOS Safari).
 */
export default function QrScannerModal({ onClose, onDetected }) {
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const rafRef = useRef(null);
  const [cameraError, setCameraError] = useState('');
  const [manualValue, setManualValue] = useState('');
  const [scanning, setScanning] = useState(false);

  useEffect(() => {
    let active = true;
    const startCamera = async () => {
      if (
        typeof navigator === 'undefined' ||
        !navigator.mediaDevices?.getUserMedia ||
        typeof window === 'undefined' ||
        !('BarcodeDetector' in window)
      ) {
        setCameraError(
          'Live in-browser QR scanning is unavailable on this browser. Point your phone camera app at the QR code directly, or paste the QR link below.'
        );
        return;
      }

      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'environment' },
        });
        if (!active) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play();
        }
        setScanning(true);

        const detector = new window.BarcodeDetector({ formats: ['qr_code'] });
        const tick = async () => {
          if (!active || !videoRef.current) return;
          try {
            const codes = await detector.detect(videoRef.current);
            if (codes?.length > 0 && codes[0].rawValue) {
              onDetected?.(codes[0].rawValue);
              return;
            }
          } catch {
            // ignore transient frame read errors
          }
          rafRef.current = requestAnimationFrame(tick);
        };
        rafRef.current = requestAnimationFrame(tick);
      } catch (err) {
        setCameraError(`Camera access unavailable (${err.message}). Paste the QR link below.`);
      }
    };

    startCamera();
    return () => {
      active = false;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
        streamRef.current = null;
      }
    };
  }, [onDetected]);

  const handleManualSubmit = (e) => {
    e.preventDefault();
    if (!manualValue.trim()) return;
    onDetected?.(manualValue.trim());
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Scan Crowd Tutor QR Code"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
    >
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-5 shadow-xl space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-base font-bold text-slate-900">
            <QrCode className="h-4 w-4 text-teal-600" />
            Scan Mission or Trail QR Code
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close QR scanner"
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {!cameraError ? (
          <div className="relative overflow-hidden rounded-xl bg-slate-900">
            <video ref={videoRef} playsInline muted className="h-64 w-full object-cover" />
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <div className="h-40 w-40 rounded-2xl border-2 border-teal-400/90 shadow-[0_0_0_9999px_rgba(15,23,42,0.35)]" />
            </div>
            <p className="absolute bottom-2 inset-x-0 text-center text-[11px] font-medium text-white/90">
              {scanning ? 'Align QR code inside the frame...' : 'Starting camera...'}
            </p>
          </div>
        ) : (
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-950 flex items-start gap-2">
            <Camera className="h-4 w-4 shrink-0 mt-0.5 text-amber-700" />
            <span>{cameraError}</span>
          </div>
        )}

        <form onSubmit={handleManualSubmit} className="space-y-2">
          <label className="block text-xs font-semibold text-slate-700">
            Or paste a QR / Mission URL
            <div className="mt-1 flex gap-2">
              <input
                type="text"
                value={manualValue}
                onChange={(e) => setManualValue(e.target.value)}
                placeholder="https://lite.crowdtutor.org/?trail=guelph"
                className="flex-1 rounded-xl border border-slate-300 px-3 py-2 text-xs font-mono"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1 rounded-xl bg-teal-600 px-3 py-2 text-xs font-semibold text-white hover:bg-teal-700"
              >
                Open <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </label>
        </form>
      </div>
    </div>
  );
}
