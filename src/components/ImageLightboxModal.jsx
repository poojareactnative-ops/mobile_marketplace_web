'use client';

import React, { useState, useEffect, useCallback } from 'react';
import {
  X,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  RotateCw,
  Download,
  Maximize2,
  Image as ImageIcon,
} from 'lucide-react';

export default function ImageLightboxModal({
  isOpen,
  onClose,
  images = [],
  title = 'Device Photos',
}) {
  const validImages = Array.isArray(images) ? images.filter(Boolean) : [images].filter(Boolean);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);

  // Reset viewer state whenever opened or image list changes
  useEffect(() => {
    setCurrentIndex(0);
    setZoom(1);
    setRotation(0);
  }, [isOpen, images]);

  // Reset zoom/rotation when switching slides
  const resetTransform = useCallback(() => {
    setZoom(1);
    setRotation(0);
  }, []);

  const handlePrev = useCallback(() => {
    if (validImages.length <= 1) return;
    resetTransform();
    setCurrentIndex((prev) => (prev === 0 ? validImages.length - 1 : prev - 1));
  }, [validImages.length, resetTransform]);

  const handleNext = useCallback(() => {
    if (validImages.length <= 1) return;
    resetTransform();
    setCurrentIndex((prev) => (prev === validImages.length - 1 ? 0 : prev + 1));
  }, [validImages.length, resetTransform]);

  const handleZoomIn = useCallback(() => {
    setZoom((prev) => Math.min(3, Number((prev + 0.5).toFixed(2))));
  }, []);

  const handleZoomOut = useCallback(() => {
    setZoom((prev) => Math.max(1, Number((prev - 0.5).toFixed(2))));
  }, []);

  const handleRotate = useCallback(() => {
    setRotation((prev) => (prev + 90) % 360);
  }, []);

  const handleToggleDoubleZoom = useCallback(() => {
    setZoom((prev) => (prev > 1 ? 1 : 2));
  }, []);

  // Full keyboard navigation (Esc, Arrows, +/-)
  useEffect(() => {
    if (!isOpen || validImages.length === 0) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      } else if (e.key === 'ArrowRight') {
        handleNext();
      } else if (e.key === '+' || e.key === '=') {
        handleZoomIn();
      } else if (e.key === '-') {
        handleZoomOut();
      } else if (e.key === '0') {
        resetTransform();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, validImages.length, onClose, handlePrev, handleNext, handleZoomIn, handleZoomOut, resetTransform]);

  // Lock page scroll while fullscreen viewer is open
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  if (!isOpen || validImages.length === 0) return null;

  const currentImage = validImages[currentIndex] || validImages[0];
  const hasMultiple = validImages.length > 1;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-50 bg-[#071B2B]/95 backdrop-blur-2xl flex flex-col justify-between overflow-hidden select-none animate-in fade-in duration-150"
      onClick={onClose}
    >
      {/* Subtle Studio Spotlight Glow */}
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_center,rgba(185,228,232,0.08)_0%,transparent_65%)]" />

      {/* Top Floating Glass HUD Bar */}
      <header
        onClick={(e) => e.stopPropagation()}
        className="relative z-20 w-full px-3 sm:px-6 py-3 sm:py-4 flex items-center justify-between gap-3 bg-gradient-to-b from-[#071B2B]/90 via-[#071B2B]/55 to-transparent"
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-xl bg-[#167D8D]/25 border border-[#B9E4E8]/35 text-[#B9E4E8] flex items-center justify-center shrink-0">
            <ImageIcon className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="text-xs sm:text-sm font-black text-[#EEEEEE] truncate">
                {title}
              </h3>
              <span className="px-2 py-0.5 rounded-full bg-[#167D8D]/25 border border-[#B9E4E8]/25 text-[10px] font-mono font-bold text-[#B9E4E8] shrink-0">
                {currentIndex + 1} / {validImages.length}
              </span>
            </div>
            <p className="hidden sm:block text-[10px] text-[#B9E4E8]/70">
              Double-click photo to zoom &bull; Use arrows to switch &bull; Press Esc to close
            </p>
          </div>
        </div>

        {/* Studio Inspection Controls */}
        <div className="flex items-center gap-1.5 shrink-0">
          <div className="flex items-center gap-0.5 p-1 rounded-xl bg-[#0b2438]/90 border border-[#B9E4E8]/20 backdrop-blur-md">
            <button
              type="button"
              onClick={handleZoomOut}
              disabled={zoom <= 1}
              title="Zoom Out (-)"
              aria-label="Zoom out"
              className="p-1.5 rounded-lg text-[#B9E4E8] hover:text-[#EEEEEE] hover:bg-[#167D8D]/30 disabled:opacity-35 disabled:pointer-events-none transition"
            >
              <ZoomOut className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={resetTransform}
              title="Reset Zoom & Rotation (0)"
              className="hidden sm:block px-2 py-1 rounded-lg text-[11px] font-mono font-bold text-[#EEEEEE] hover:bg-[#167D8D]/30 transition min-w-[3.25rem] text-center"
            >
              {Math.round(zoom * 100)}%
            </button>

            <button
              type="button"
              onClick={handleZoomIn}
              disabled={zoom >= 3}
              title="Zoom In (+)"
              aria-label="Zoom in"
              className="p-1.5 rounded-lg text-[#B9E4E8] hover:text-[#EEEEEE] hover:bg-[#167D8D]/30 disabled:opacity-35 disabled:pointer-events-none transition"
            >
              <ZoomIn className="w-4 h-4" />
            </button>

            <div className="w-px h-4 bg-[#B9E4E8]/20 mx-0.5" />

            <button
              type="button"
              onClick={handleRotate}
              title="Rotate 90°"
              aria-label="Rotate 90 degrees"
              className="p-1.5 rounded-lg text-[#B9E4E8] hover:text-[#EEEEEE] hover:bg-[#167D8D]/30 transition"
            >
              <RotateCw className="w-4 h-4" />
            </button>
          </div>

          <a
            href={currentImage}
            download
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            title="Open or Download Full Resolution"
            aria-label="Open full resolution image"
            className="p-2 rounded-xl bg-[#0b2438]/90 hover:bg-[#167D8D]/40 border border-[#B9E4E8]/20 text-[#B9E4E8] hover:text-[#EEEEEE] transition"
          >
            <Download className="w-4 h-4" />
          </a>

          <button
            type="button"
            onClick={onClose}
            title="Close Viewer (Esc)"
            aria-label="Close fullscreen viewer"
            className="p-2 rounded-xl bg-[#0b2438]/90 hover:bg-rose-500/20 border border-[#B9E4E8]/20 hover:border-rose-500/40 text-[#EEEEEE] hover:text-rose-200 transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Main Full-Screen Image Stage */}
      <div className="relative z-10 flex-1 w-full flex items-center justify-center px-3 sm:px-14 py-2 overflow-hidden">
        <div
          onClick={(e) => e.stopPropagation()}
          onDoubleClick={handleToggleDoubleZoom}
          className={`relative flex items-center justify-center max-w-full max-h-full transition-transform duration-300 ease-out ${
            zoom > 1 ? 'cursor-zoom-out' : 'cursor-zoom-in'
          }`}
        >
          <img
            src={currentImage}
            alt={`Device condition inspection ${currentIndex + 1}`}
            style={{
              transform: `scale(${zoom}) rotate(${rotation}deg)`,
            }}
            className={`w-auto object-contain rounded-2xl shadow-[0_25px_70px_-15px_rgba(0,0,0,0.9)] ring-1 ring-white/15 transition-transform duration-200 ease-out animate-in zoom-in-95 ${
              hasMultiple
                ? 'max-h-[calc(100vh-11.5rem)] max-w-[calc(100vw-2rem)] sm:max-w-[calc(100vw-8rem)]'
                : 'max-h-[calc(100vh-7rem)] max-w-[calc(100vw-2rem)] sm:max-w-[calc(100vw-6rem)]'
            }`}
          />
        </div>

        {/* Floating Prev / Next Carousel Buttons */}
        {hasMultiple && (
          <>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handlePrev();
              }}
              aria-label="Previous photo"
              title="Previous Photo (Left Arrow)"
              className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 p-3 rounded-2xl bg-[#0b2438]/85 hover:bg-[#167D8D] text-[#EEEEEE] border border-[#B9E4E8]/25 backdrop-blur-xl shadow-2xl transition transform hover:scale-105 active:scale-95"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
              aria-label="Next photo"
              title="Next Photo (Right Arrow)"
              className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 p-3 rounded-2xl bg-[#0b2438]/85 hover:bg-[#167D8D] text-[#EEEEEE] border border-[#B9E4E8]/25 backdrop-blur-xl shadow-2xl transition transform hover:scale-105 active:scale-95"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}
      </div>

      {/* Bottom Floating Glass Thumbnail Dock */}
      {hasMultiple ? (
        <footer
          onClick={(e) => e.stopPropagation()}
          className="relative z-20 w-full px-4 pb-4 pt-2 flex justify-center bg-gradient-to-t from-[#071B2B]/90 via-[#071B2B]/50 to-transparent"
        >
          <div className="flex items-center gap-2 max-w-full overflow-x-auto p-1.5 rounded-2xl bg-[#0b2438]/85 border border-[#B9E4E8]/20 backdrop-blur-xl shadow-2xl">
            {validImages.map((img, idx) => {
              const active = currentIndex === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    resetTransform();
                    setCurrentIndex(idx);
                  }}
                  aria-label={`View photo ${idx + 1}`}
                  className={`relative w-12 h-12 sm:w-14 sm:h-14 rounded-xl overflow-hidden transition-all duration-200 shrink-0 ${
                    active
                      ? 'ring-2 ring-[#B9E4E8] scale-105 opacity-100 shadow-lg shadow-[#167D8D]/30'
                      : 'opacity-50 hover:opacity-90 border border-[#B9E4E8]/15'
                  }`}
                >
                  <img
                    src={img}
                    alt={`Thumbnail ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              );
            })}
          </div>
        </footer>
      ) : (
        <div
          onClick={(e) => e.stopPropagation()}
          className="relative z-20 pb-3 flex justify-center sm:hidden"
        >
          <button
            type="button"
            onClick={handleToggleDoubleZoom}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#0b2438]/90 border border-[#B9E4E8]/25 text-[11px] font-bold text-[#EEEEEE] backdrop-blur-md"
          >
            <Maximize2 className="w-3 h-3 text-[#B9E4E8]" />
            <span>{zoom > 1 ? 'Reset Zoom' : 'Tap to Zoom'}</span>
          </button>
        </div>
      )}
    </div>
  );
}
