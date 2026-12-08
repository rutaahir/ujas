import React, { useState } from 'react';
import { IMG_PACK } from '../data/siteData';
import chakkiAttaPouch from '../assets/images/hero-ujas-pouch.png';
import goldMaidaPouch from '../assets/images/product-gold-maida.png';
import soojiPouch from '../assets/images/product-sooji.png';

function resolveProductPackImage(name: string): string | null {
  const n = name.toLowerCase();
  if (n.includes('chakki')) return chakkiAttaPouch;
  if (n.includes('gold maida') || n.includes('maida gold')) return goldMaidaPouch;
  if (n.includes('sooji')) return soojiPouch;
  return null;
}

/**
 * Interactive 3D tilt card container (disabled automatically on coarse/touch pointers)
 */
export const TiltCard: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = '' }) => {
  const [transform, setTransform] = useState('perspective(900px) rotateX(0deg) rotateY(0deg)');

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTransform(
      `perspective(900px) rotateX(${(-y * 8).toFixed(2)}deg) rotateY(${(x * 8).toFixed(2)}deg) translateY(-3px)`
    );
  };

  const handleLeave = () => {
    setTransform('perspective(900px) rotateX(0deg) rotateY(0deg)');
  };

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ transform, transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)' }}
      className={className}
    >
      {children}
    </div>
  );
};

/**
 * Reuses IMG_PACK with variant CSS tint, gold halo ring, and variant label ribbon
 */
export const ProductPackVisual: React.FC<{
  name: string;
  ribbonText?: string;
  ribbonColor?: string;
  filterCss?: string;
  size?: 'sm' | 'md' | 'lg';
  interactive360?: boolean;
}> = ({
  name,
  ribbonText,
  ribbonColor = '#6B1426',
  filterCss = 'none',
  size = 'md',
  interactive360 = false,
}) => {
  const [dragAngles, setDragAngles] = useState({ rx: 0, ry: 0 });
  const [dragging, setDragging] = useState(false);
  const [startPt, setStartPt] = useState({ x: 0, y: 0 });
  const [imgFailed, setImgFailed] = useState(false);

  const heightClass =
    size === 'lg'
      ? 'h-80 sm:h-[430px]'
      : size === 'sm'
      ? 'h-48 sm:h-52'
      : 'h-60 sm:h-64';

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!interactive360) return;
    setDragging(true);
    setStartPt({ x: e.clientX - dragAngles.ry * 4, y: e.clientY + dragAngles.rx * 4 });
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!interactive360 || !dragging) return;
    const ry = Math.max(-24, Math.min(24, (e.clientX - startPt.x) / 4));
    const rx = Math.max(-14, Math.min(14, -(e.clientY - startPt.y) / 4));
    setDragAngles({ rx, ry });
  };

  const onPointerUp = () => {
    if (!interactive360) return;
    setDragging(false);
  };

  return (
    <div
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerLeave={onPointerUp}
      className={`relative flex items-center justify-center overflow-hidden rounded-xl bg-gradient-to-b from-[#FBF5E8] to-[#EFDFC0]/70 ${heightClass} ${
        interactive360 ? 'cursor-grab active:cursor-grabbing select-none touch-none' : ''
      }`}
    >
      {/* Glowing gold halo ring behind pack */}
      <div
        aria-hidden="true"
        className="absolute w-44 h-44 sm:w-56 sm:h-56 rounded-full border border-[#C9A24B]/40 bg-[radial-gradient(circle,rgba(235,203,139,0.42)_0%,rgba(201,162,75,0.08)_55%,transparent_72%)]"
      />

      <div
        style={
          interactive360
            ? {
                transform: `perspective(1000px) rotateX(${dragAngles.rx}deg) rotateY(${dragAngles.ry}deg)`,
                transition: dragging ? 'none' : 'transform 350ms cubic-bezier(0.16, 1, 0.3, 1)',
              }
            : undefined
        }
        className="relative z-10 w-full h-full flex items-center justify-center p-3"
      >
        {imgFailed ? (
          <div className="flex flex-col items-center justify-center text-center px-6 py-8 rounded-lg bg-[#4A0E1A] text-[#EBCB8B] border border-[#C9A24B]/60">
            <span className="font-serif-royal text-2xl font-bold tracking-widest">UJAS</span>
            <span className="text-xs uppercase tracking-[0.2em] mt-1">{name}</span>
          </div>
        ) : (
          <img
            src={resolveProductPackImage(name) ?? IMG_PACK}
            alt={`UJAS ${name} premium wheat flour pack`}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            style={{ filter: resolveProductPackImage(name) ? undefined : filterCss }}
            className="max-h-full w-auto object-contain rounded-lg shadow-[0_18px_36px_-14px_rgba(46,7,16,0.4)] transition-transform duration-300 group-hover:scale-[1.04]"
          />
        )}
      </div>

      {/* Variant ribbon overlay differentiating product SKUs while reusing IMG_PACK */}
      {ribbonText && (
        <div
          style={{ backgroundColor: ribbonColor }}
          className="absolute bottom-3 left-3 right-3 z-20 px-3 py-1.5 rounded-md border border-[#EBCB8B]/45 flex items-center justify-between text-[#FBF5E8] shadow-md"
        >
          <span className="text-[11px] font-medium tracking-[0.14em] uppercase truncate">
            {ribbonText}
          </span>
          <span className="text-[10px] text-[#EBCB8B] tracking-widest uppercase shrink-0 ml-2">
            UJAS
          </span>
        </div>
      )}

      {interactive360 && (
        <div className="absolute top-3 right-3 z-20 flex items-center gap-2">
          <span className="text-[11px] font-medium px-2.5 py-1 rounded bg-[#2E0710]/80 text-[#EBCB8B] border border-[#C9A24B]/40">
            Drag to tilt 3D
          </span>
          {(dragAngles.rx !== 0 || dragAngles.ry !== 0) && (
            <button
              type="button"
              onClick={() => setDragAngles({ rx: 0, ry: 0 })}
              className="text-[11px] font-medium px-2 py-1 rounded bg-[#FBF5E8] text-[#4A0E1A] border border-[#C9A24B]"
            >
              Reset
            </button>
          )}
        </div>
      )}
    </div>
  );
};
