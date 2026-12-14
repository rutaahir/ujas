import React, { useState } from 'react';
import { IMG_PACK } from '../data/siteData';
import chakkiAttaPouch from '../assets/images/hero-ujas-pouch.png';
import goldMaidaPouch from '../assets/images/product-gold-maida.png';
import soojiPouch from '../assets/images/product-sooji.png';
import chakkiAttaBack from '../assets/images/product-atta-back.png';
import goldMaidaBack from '../assets/images/product-gold-maida-back.png';
import soojiBack from '../assets/images/product-sooji-back.png';
import goldMaidaNewPackImg from '../assets/images/product-gold-maida-50kg.png';
import goldMaida20KgImg from '../assets/images/product-gold-maida-20kg.png';
import sooji20KgImg from '../assets/images/product-sooji-20kg.png';
import sooji50KgImg from '../assets/images/product-sooji-50kg.png';
import branPlusImg from '../assets/images/product-bran-plus.png';
import branDoublePlusImg from '../assets/images/product-bran-double-plus.png';
import deluxFiberBranImg from '../assets/images/product-delux-fiber-bran.png';
import ravaImg from '../assets/images/product-rava.png';
import tandooriAttaImg from '../assets/images/product-tandoori-atta.png';

export function resolveProductPackImage(name: string): string | null {
  const n = name.toLowerCase();
  if (n.includes('tandoori')) return tandooriAttaImg;
  if (n.includes('delux')) return deluxFiberBranImg;
  if (n.includes('double')) return branDoublePlusImg;
  if (n.includes('bran')) return branPlusImg;
  if (n.includes('rava')) return ravaImg;
  if (n.includes('new pack') || n.includes('30 kg') || n.includes('50 kg')) {
    if (n.includes('maida')) return goldMaidaNewPackImg;
    if (n.includes('sooji')) return sooji50KgImg;
  }
  if (n.includes('20 kg')) {
    if (n.includes('maida')) return goldMaida20KgImg;
    if (n.includes('sooji')) return sooji20KgImg;
  }
  if (n.includes('non-branded') || n.includes('non branded')) return sooji50KgImg;
  if (n.includes('chakki') || n.includes('atta')) return chakkiAttaPouch;
  if (n.includes('maida')) return goldMaidaPouch;
  if (n.includes('sooji')) return soojiPouch;
  return null;
}

export function resolveProductBackImage(name: string): string | null {
  const n = name.toLowerCase();
  if (n.includes('tandoori') || n.includes('bran') || n.includes('rava')) return null;
  if (n.includes('20 kg') || n.includes('30') || n.includes('50') || n.includes('new pack') || n.includes('non-branded') || n.includes('non branded')) {
    return null;
  }
  if (n.includes('chakki')) return chakkiAttaBack;
  if (n.includes('maida')) return goldMaidaBack;
  if (n.includes('sooji')) return soojiBack;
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
  imageUrl?: string;
  ribbonText?: string;
  ribbonColor?: string;
  filterCss?: string;
  size?: 'sm' | 'md' | 'lg';
  interactive360?: boolean;
}> = ({
  name,
  imageUrl,
  filterCss = 'none',
  size = 'md',
  interactive360 = false,
}) => {
  const [dragAngles, setDragAngles] = useState({ rx: 0, ry: 0 });
  const [dragging, setDragging] = useState(false);
  const [startPt, setStartPt] = useState({ x: 0, y: 0 });
  const [imgFailed, setImgFailed] = useState(false);
  const [hoverBack, setHoverBack] = useState(false);
  const [lockedBack, setLockedBack] = useState(false);

  const frontSrc = imageUrl || resolveProductPackImage(name) || IMG_PACK;
  const backSrc = resolveProductBackImage(name);
  const hasBack = Boolean(backSrc);
  const showBack = hasBack && (lockedBack || hoverBack);

  const heightClass =
    size === 'lg'
      ? 'h-[430px] sm:h-[520px] lg:h-[570px]'
      : size === 'sm'
      ? 'h-56 sm:h-64'
      : 'h-72 sm:h-80';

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
      onPointerLeave={() => {
        onPointerUp();
        setHoverBack(false);
      }}
      onMouseEnter={() => { if (hasBack) setHoverBack(true); }}
      onMouseLeave={() => setHoverBack(false)}
      onClick={() => { if (hasBack) setLockedBack((prev) => !prev); }}
      className={`group/pack relative flex items-center justify-center ${heightClass} ${
        interactive360 ? 'cursor-grab active:cursor-grabbing select-none touch-none' : 'cursor-pointer'
      }`}
    >
      <div
        style={{
          transform: interactive360
            ? `perspective(1000px) rotateX(${dragAngles.rx}deg) rotateY(${dragAngles.ry + (showBack ? 180 : 0)}deg)`
            : `perspective(1000px) rotateY(${showBack ? 180 : 0}deg)`,
          transformStyle: 'preserve-3d',
          transition: dragging ? 'none' : 'transform 600ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
        className="relative z-10 w-full h-full flex items-center justify-center"
      >
        {imgFailed ? (
          <div className="flex flex-col items-center justify-center text-center px-6 py-8 rounded-lg bg-[#4A0E1A] text-[#EBCB8B] border border-[#C9A24B]/60">
            <span className="font-serif-royal text-2xl font-bold tracking-widest">UJAS</span>
            <span className="text-xs uppercase tracking-[0.2em] mt-1">{name}</span>
          </div>
        ) : (
          <>
            <img
              src={frontSrc}
              alt={`UJAS ${name} front pack`}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              style={{
                filter: imageUrl || resolveProductPackImage(name) ? undefined : filterCss,
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
              }}
              className="max-h-full w-auto object-contain drop-shadow-[0_22px_34px_rgba(46,7,16,0.34)]"
            />
            {backSrc && (
              <img
                src={backSrc}
                alt={`UJAS ${name} back pack with nutritional information`}
                style={{
                  transform: 'rotateY(180deg)',
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                }}
                className="absolute max-h-full w-auto object-contain drop-shadow-[0_22px_34px_rgba(46,7,16,0.34)]"
              />
            )}
          </>
        )}
      </div>
    </div>
  );
};
