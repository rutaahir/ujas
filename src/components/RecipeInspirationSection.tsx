import React, { useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import recipeBannerHd from '../assets/images/recipe-banner-hd.jpg';
import recipeRotisHd from '../assets/images/recipe-rotis-hd.jpg';
import recipePurisHd from '../assets/images/recipe-puris-hd.jpg';
import recipeHalwaHd from '../assets/images/recipe-halwa-hd.jpg';

interface RecipeStripCard {
  id: string;
  title: string;
  image: string;
  alt: string;
}

const RECIPE_CARDS: RecipeStripCard[] = [
  {
    id: 'soft-rotis',
    title: 'Soft Rotis',
    image: recipeRotisHd,
    alt: 'Stack of freshly puffed golden whole-wheat rotis',
  },
  {
    id: 'golden-puris',
    title: 'Golden Puris',
    image: recipePurisHd,
    alt: 'Fluffy golden-brown puris made with UJAS Gold Maida',
  },
  {
    id: 'sooji-halwa',
    title: 'Sooji Halwa',
    image: recipeHalwaHd,
    alt: 'Traditional UJAS Sooji Halwa garnished with almonds and raisins in a brass bowl',
  },
];

const RecipeCard3D: React.FC<{ card: RecipeStripCard; index: number }> = ({ card, index }) => {
  const [hovered, setHovered] = useState(false);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const sRx = useSpring(rx, { stiffness: 180, damping: 20 });
  const sRy = useSpring(ry, { stiffness: 180, damping: 20 });
  const rotY = useTransform(sRx, [-0.5, 0.5], [-8, 8]);
  const rotX = useTransform(sRy, [-0.5, 0.5], [7, -7]);

  const onMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    rx.set((e.clientX - rect.left) / rect.width - 0.5);
    ry.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const onLeave = () => {
    setHovered(false);
    rx.set(0);
    ry.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 22, rotateX: 12 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.62, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      style={{ perspective: 850 }}
    >
      <motion.a
        href="#/recipes"
        onMouseEnter={() => setHovered(true)}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        style={{
          rotateX: rotX,
          rotateY: rotY,
          transformStyle: 'preserve-3d',
        }}
        className="group relative flex flex-col rounded-xl overflow-hidden border border-[#CFA66B]/65 bg-[#3D070E] shadow-[0_10px_22px_-10px_rgba(46,7,16,0.45)] hover:shadow-[0_18px_34px_-10px_rgba(74,14,26,0.52)] transition-shadow duration-300"
      >
        {/* Top HD Food Photo */}
        <div className="relative h-28 sm:h-32 lg:h-[96px] xl:h-[112px] overflow-hidden">
          <img
            src={card.image}
            alt={card.alt}
            className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-110"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#3D070E]/45 via-transparent to-transparent"
          />
          {/* Specular light sweep on hover */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent skew-x-[-20deg] transition-transform duration-700 ${
              hovered ? 'translate-x-full' : '-translate-x-full'
            }`}
          />
        </div>

        {/* Bottom Maroon Title Strip */}
        <div
          className="relative px-3.5 py-2 flex items-center justify-between gap-2 border-t border-[#CFA66B]/45"
          style={{
            background: 'linear-gradient(180deg, #5A0D17 0%, #3E070E 100%)',
          }}
        >
          <span className="font-serif-royal font-medium text-[15px] sm:text-[16px] xl:text-[17.5px] leading-tight text-[#FBF2DE] truncate">
            {card.title}
          </span>
          <ArrowRight
            className="w-3.5 h-3.5 text-[#EBCB8B] shrink-0 transition-transform duration-300 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </div>
      </motion.a>
    </motion.div>
  );
};

export const RecipeInspirationSection: React.FC = () => {
  const ptrX = useMotionValue(0);
  const ptrY = useMotionValue(0);
  const smoothX = useSpring(ptrX, { stiffness: 75, damping: 22 });
  const smoothY = useSpring(ptrY, { stiffness: 75, damping: 22 });

  const bannerX = useTransform(smoothX, [-0.5, 0.5], [8, -8]);
  const bannerY = useTransform(smoothY, [-0.5, 0.5], [4, -4]);

  const handleMove = (e: React.MouseEvent<HTMLElement>) => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    ptrX.set((e.clientX - rect.left) / rect.width - 0.5);
    ptrY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    ptrX.set(0);
    ptrY.set(0);
  };

  return (
    <section
      aria-labelledby="recipe-inspiration-heading"
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="relative py-8 sm:py-12 overflow-hidden bg-parchment"
    >
      {/* Ambient Floating Golden Motes */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden z-10">
        <span
          style={{ left: '44%', top: '20%', width: '3.5px', height: '3.5px', animationDelay: '0.4s' }}
          className="products-parchment-mote absolute rounded-full bg-[#C99A49]"
        />
        <span
          style={{ left: '72%', top: '16%', width: '3px', height: '3px', animationDelay: '1.8s' }}
          className="products-parchment-mote absolute rounded-full bg-[#C99A49]"
        />
        <span
          style={{ left: '92%', top: '74%', width: '4px', height: '4px', animationDelay: '1.1s' }}
          className="products-parchment-mote absolute rounded-full bg-[#C99A49]"
        />
      </div>

      {/* Main Panoramic Strip Layout */}
      <div className="relative z-20 w-full flex flex-col lg:flex-row items-stretch lg:min-h-[182px] xl:min-h-[205px]">
        {/* Left: Diagonal-Sliced HD Rotis, Flour Bowl & Wheat Scene (Diagonal on desktop, full-bleed on mobile) */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full lg:w-[32%] xl:w-[33%] h-[200px] sm:h-[230px] lg:h-auto overflow-hidden shrink-0 lg:[clip-path:polygon(0_0,100%_0,88%_100%,0_100%)]"
        >
          <motion.div
            style={{ x: bannerX, y: bannerY }}
            className="absolute -inset-2 will-change-transform"
          >
            <img
              src={recipeBannerHd}
              alt="Freshly stacked rotis alongside a brass bowl of white flour and golden wheat stalks"
              className="w-full h-full object-cover object-center story-photo-breathe"
            />
          </motion.div>

          {/* Subtle Rising Warm Steam from Rotis */}
          <div aria-hidden="true" className="pointer-events-none absolute top-1 left-[24%] w-24 h-16">
            <svg viewBox="0 0 100 60" className="w-full h-full overflow-visible" fill="none">
              <path
                d="M28 54 C24 40 34 30 28 16"
                stroke="rgba(255, 248, 232, 0.35)"
                strokeWidth="4.5"
                strokeLinecap="round"
                className="hero-roti-steam-1"
                style={{ filter: 'blur(4px)' }}
              />
              <path
                d="M56 56 C62 42 50 30 58 14"
                stroke="rgba(255, 245, 224, 0.3)"
                strokeWidth="5"
                strokeLinecap="round"
                className="hero-roti-steam-2"
                style={{ filter: 'blur(5px)' }}
              />
            </svg>
          </div>
        </motion.div>

        {/* Center & Right Content */}
        <div className="flex-1 flex flex-col md:flex-row items-center justify-between gap-6 px-6 py-6 lg:pl-3 lg:pr-8 xl:pr-12">
          {/* Center Copy */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="text-center md:text-left shrink-0 md:max-w-[260px] xl:max-w-[295px]"
          >
            <h2
              id="recipe-inspiration-heading"
              className="font-serif-royal font-semibold text-[30px] sm:text-[34px] xl:text-[38px] leading-[1.06] text-[#481215]"
            >
              Recipe Inspiration
            </h2>
            <p className="mt-2 text-[13.5px] xl:text-[14.5px] leading-[1.45] text-[#4B2D23]/92">
              Delicious, easy and traditional recipes you can make with UJAS.
            </p>
          </motion.div>

          {/* Right 3 Compact Recipe Cards */}
          <div className="w-full flex-1 max-w-[660px] grid grid-cols-1 sm:grid-cols-3 gap-3.5 xl:gap-4">
            {RECIPE_CARDS.map((card, idx) => (
              <RecipeCard3D key={card.id} card={card} index={idx} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

