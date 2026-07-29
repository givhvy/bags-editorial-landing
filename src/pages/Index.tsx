import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const ASSET = "https://qclay.design/lovable/bags";

// ----------------------------------------------------
// Signature Serif Word with Dual-Layer Glow & Tubular-Curl Entrance
// ----------------------------------------------------
interface SerifGlowWordProps {
  word: string;
  fontSize: number;
  lineHeight: number;
  letterSpacing: number;
  strokeWidth: number;
  isItalic?: boolean;
  delay?: number;
  inViewOnly?: boolean;
}

function SerifGlowWord({
  word,
  fontSize,
  lineHeight,
  letterSpacing,
  strokeWidth,
  isItalic = false,
  delay = 0,
  inViewOnly = false,
}: SerifGlowWordProps) {
  const fontStyle: React.CSSProperties = {
    fontFamily: "'Instrument Serif', serif",
    fontSize: `${fontSize}px`,
    lineHeight: `${lineHeight}px`,
    letterSpacing: `${letterSpacing}px`,
    fontStyle: isItalic ? 'italic' : 'normal',
    fontWeight: 400,
  };

  const animProps = {
    initial: { rotateX: -110, scaleY: 0.15, scaleX: 0.7, opacity: 0 },
    [inViewOnly ? 'whileInView' : 'animate']: {
      rotateX: [-110, -70, -20, 5, -2, 0],
      scaleY: [0.15, 0.4, 0.8, 1.04, 0.98, 1],
      scaleX: [0.7, 0.85, 0.95, 1.02, 1, 1],
      opacity: [0, 0.4, 0.85, 1, 1, 1],
    },
    viewport: inViewOnly ? { once: true } : undefined,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
      times: [0, 0.2, 0.55, 0.75, 0.88, 1],
      delay,
    },
  };

  return (
    <motion.span
      className="relative inline-block"
      style={{
        ...fontStyle,
        transformPerspective: 600,
        transformOrigin: 'top center',
      }}
      {...animProps}
    >
      {/* Background Glow Layer */}
      <span
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none select-none"
        style={{
          ...fontStyle,
          color: '#EAFE79',
          WebkitTextStrokeWidth: `${strokeWidth}px`,
          WebkitTextStrokeColor: '#EAFE79',
        }}
      >
        {word}
      </span>

      {/* Foreground Solid Text Layer */}
      <span className="relative z-10 text-[#545454]" style={fontStyle}>
        {word}
      </span>
    </motion.span>
  );
}

// ----------------------------------------------------
// SECTION 1 — HERO
// ----------------------------------------------------
function Hero() {
  const [hoveredThumb, setHoveredThumb] = useState<number | null>(null);

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-[#EEEAE3] font-sans">
      {/* Navbar */}
      <header className="fixed top-0 left-0 right-0 z-50 px-8 py-5 flex items-center justify-end gap-8 bg-transparent">
        <a href="#catalog" className="font-sans text-[14px] font-normal text-[#545454] hover:opacity-60 transition-opacity">
          Catalog
        </a>
        <a href="#favorites" className="font-sans text-[14px] font-normal text-[#545454] hover:opacity-60 transition-opacity">
          Favorites
        </a>
        <a href="#cart" className="font-sans text-[14px] font-normal text-[#545454] hover:opacity-60 transition-opacity">
          Cart (0)
        </a>
        <button className="bg-transparent border-none p-0 cursor-pointer hover:opacity-70 transition-opacity" aria-label="Menu">
          <img src={`${ASSET}/burger.svg`} alt="Menu" className="w-[42px] h-[30px] object-contain" />
        </button>
      </header>

      {/* Heading Block */}
      <div className="absolute top-8 left-10 max-w-[500px] z-10">
        {/* Line 1 */}
        <motion.h1
          className="font-sans text-[87.999px] font-medium leading-[80px] tracking-[-3.52px] text-[#545454]"
          initial={{ opacity: 0, filter: 'blur(14px)' }}
          animate={{ opacity: 1, filter: 'blur(0px)' }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.1 }}
        >
          Bags crafted
        </motion.h1>

        {/* Line 2 */}
        <motion.h1
          className="font-sans text-[87.999px] font-medium leading-[80px] tracking-[-3.52px] text-[#545454]"
          initial={{ opacity: 0, filter: 'blur(14px)' }}
          animate={{ opacity: 1, filter: 'blur(0px)' }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.28 }}
        >
          to move with
        </motion.h1>

        {/* Line 3 Row: "your" (serif glow) + "story" (sans) */}
        <div className="flex items-baseline gap-3 -mt-[2px]">
          <SerifGlowWord
            word="your"
            fontSize={94.969}
            lineHeight={93.413}
            letterSpacing={-3.799}
            strokeWidth={20.55}
            delay={0.5}
          />
          <motion.span
            className="font-sans text-[87.999px] font-medium leading-[80px] tracking-[-3.52px] text-[#545454]"
            initial={{ opacity: 0, filter: 'blur(12px)' }}
            animate={{ opacity: 1, filter: 'blur(0px)' }}
            transition={{ duration: 0.7, ease: 'easeOut', delay: 0.78 }}
          >
            story
          </motion.span>
        </div>
      </div>

      {/* Woman Model */}
      <motion.img
        src={`${ASSET}/woman.png`}
        alt="Woman model"
        className="absolute bottom-0 left-0 right-0 mx-auto h-screen w-auto object-contain object-bottom z-[6]"
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
      />

      {/* Sticks Flourish SVG */}
      <motion.img
        src={`${ASSET}/sticks.svg`}
        alt="Sticks"
        className="absolute top-6 left-[calc(50%+40px)] z-[7] w-[32px] origin-bottom-center pointer-events-none"
        initial={{ opacity: 0, scale: 0, rotate: -180 }}
        animate={{
          opacity: [0, 1],
          scale: [0, 1.4, 0.85, 1.15, 0.95, 1.05, 1],
          rotate: [-180, -20, 25, -15, 10, -5, 0],
          y: [0, -6, 0],
        }}
        transition={{
          opacity: { duration: 0.3, delay: 0.85, ease: 'easeOut' },
          scale: { duration: 0.95, delay: 0.85, ease: [0.34, 1.56, 0.64, 1] },
          rotate: { duration: 0.95, delay: 0.85 },
          y: { duration: 3.2, delay: 2, repeat: Infinity, ease: 'easeInOut' },
        }}
      />

      {/* Smile Sticker */}
      <motion.img
        src={`${ASSET}/smile.png`}
        alt="Smile sticker"
        className="absolute top-[calc(55%-60px)] left-[calc(50%-260px)] z-[7] w-[60px] h-[60px] pointer-events-none"
        initial={{ opacity: 0, scale: 0.4, rotate: -40 }}
        animate={{
          opacity: 1,
          scale: 1,
          rotate: [0, 10, -5, 0],
        }}
        transition={{
          opacity: { duration: 0.5, delay: 1.05 },
          scale: { duration: 0.5, delay: 1.05, ease: [0.34, 1.56, 0.64, 1] },
          rotate: { duration: 5, delay: 1.55, repeat: Infinity, ease: 'easeInOut' },
        }}
      />

      {/* Snap Polaroid */}
      <motion.img
        src={`${ASSET}/snap.png`}
        alt="Snap polaroid"
        className="absolute top-[35%] left-[calc(50%-5px)] z-[8] w-[200px] origin-top-center pointer-events-none"
        style={{ transformPerspective: 500 }}
        initial={{ rotateX: -100, scaleY: 0.1, opacity: 0 }}
        animate={{
          rotateX: [-100, -60, -15, 4, -1, 0],
          scaleY: [0.1, 0.35, 0.8, 1.03, 0.99, 1],
          opacity: [0, 0.35, 0.85, 1, 1, 1],
          rotate: [-6, -4, -7, -6],
        }}
        transition={{
          rotateX: { duration: 0.65, delay: 1.1, ease: [0.22, 1, 0.36, 1], times: [0, 0.2, 0.55, 0.78, 0.9, 1] },
          scaleY: { duration: 0.65, delay: 1.1, ease: [0.22, 1, 0.36, 1], times: [0, 0.2, 0.55, 0.78, 0.9, 1] },
          opacity: { duration: 0.65, delay: 1.1, times: [0, 0.2, 0.55, 0.78, 0.9, 1] },
          rotate: { duration: 7, delay: 1.8, repeat: Infinity, ease: 'easeInOut' },
        }}
      />

      {/* Card Sticker */}
      <motion.img
        src={`${ASSET}/card.png`}
        alt="Gift card"
        className="absolute bottom-[22%] left-[calc(50%-170px)] z-[9] w-[150px] origin-top-center pointer-events-none"
        style={{ transformPerspective: 600 }}
        initial={{ rotateX: -90, scaleY: 0.12, opacity: 0 }}
        animate={{
          rotateX: [-90, -50, -10, 3, 0],
          scaleY: [0.12, 0.5, 0.9, 1.02, 1],
          opacity: [0, 0.4, 0.9, 1, 1],
          rotate: -3,
        }}
        transition={{
          rotateX: { duration: 0.6, delay: 1.2, ease: [0.22, 1, 0.36, 1], times: [0, 0.25, 0.65, 0.85, 1] },
          scaleY: { duration: 0.6, delay: 1.2, ease: [0.22, 1, 0.36, 1], times: [0, 0.25, 0.65, 0.85, 1] },
          opacity: { duration: 0.6, delay: 1.2, times: [0, 0.25, 0.65, 0.85, 1] },
          rotate: { duration: 0.1, delay: 1.8 },
        }}
      />

      {/* "elegance" Sticker */}
      <div
        className="absolute bottom-[calc(16%+40px)] left-[calc(50%-100px)] z-[10] whitespace-nowrap pointer-events-none"
        style={{ transform: 'rotate(6.206deg)' }}
      >
        <SerifGlowWord
          word="elegance"
          fontSize={32}
          lineHeight={31}
          letterSpacing={-1.2}
          strokeWidth={10.27}
          isItalic={true}
          delay={1.35}
        />
      </div>

      {/* Text Heart Sticker */}
      <motion.img
        src={`${ASSET}/text-heart.png`}
        alt="Text heart sticker"
        className="absolute top-[57%] left-[calc(50%+150px)] z-[7] w-[110px] pointer-events-none"
        initial={{ opacity: 0, scale: 0.5, rotate: 18 }}
        animate={{ opacity: 1, scale: 1, rotate: 4 }}
        transition={{ duration: 0.5, delay: 1.3, ease: [0.34, 1.56, 0.64, 1] }}
      />

      {/* Arrow SVG */}
      <motion.img
        src={`${ASSET}/arrow.svg`}
        alt="Arrow"
        className="absolute top-[44%] left-[calc(50%+250px)] z-[7] w-[90px] pointer-events-none"
        initial={{ opacity: 0, x: 24, rotate: 20 }}
        animate={{
          opacity: 0.8,
          rotate: 0,
          x: [0, -5, 0],
        }}
        transition={{
          opacity: { duration: 0.55, delay: 1.4, ease: 'easeOut' },
          rotate: { duration: 0.55, delay: 1.4, ease: 'easeOut' },
          x: { duration: 2.2, delay: 2, repeat: Infinity, ease: 'easeInOut' },
        }}
      />

      {/* LOVE BAG Label */}
      <motion.div
        className="absolute top-[48%] right-8 z-[10] max-w-[210px] -translate-y-1/2"
        initial={{ opacity: 0, x: 24, filter: 'blur(6px)' }}
        animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
        transition={{ duration: 0.6, delay: 0.4, ease: 'easeOut' }}
      >
        <div className="flex items-center gap-[6px]">
          <span className="font-sans text-[11px] font-semibold tracking-[2.5px] text-[#545454]">LOVE BAG</span>
          <img src={`${ASSET}/heart.svg`} alt="Heart" className="w-[13px] h-[13px] object-contain" />
        </div>
        <p className="font-sans text-[12px] font-normal leading-[1.7] text-[#545454] text-justify mt-[10px]">
          Crafted with care and designed to follow you from day to night, it holds not only your essentials, but your stories
        </p>
      </motion.div>

      {/* Watermark "(01)" */}
      <motion.div
        className="absolute bottom-5 right-8 z-[4] font-serif text-[87.999px] font-normal leading-[80px] tracking-[-3.52px] text-[#545454]/18 pointer-events-none select-none"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
      >
        (01)
      </motion.div>

      {/* Bottom-Left Polaroid Thumbnails */}
      <div className="absolute bottom-6 left-8 z-[10] flex items-end gap-5">
        {/* Tag (02) - bag-1.png */}
        <motion.div
          className="relative"
          style={{ transform: 'rotate(-2deg)' }}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1.65, ease: 'easeOut' }}
          onMouseEnter={() => setHoveredThumb(0)}
          onMouseLeave={() => setHoveredThumb(null)}
        >
          <span className="absolute -top-8 right-[14px] z-[3] font-serif text-[18px] font-normal text-[#545454]/70 select-none">
            (02)
          </span>
          <div
            className="relative w-[170px] h-[210px] transition-transform duration-250 ease-out"
            style={{
              filter: 'drop-shadow(2px 6px 14px rgba(0,0,0,0.10))',
              transform: hoveredThumb === 0 ? 'translateY(-4px)' : 'translateY(0)',
            }}
          >
            <img src={`${ASSET}/snap-bare.png`} alt="Polaroid frame" className="absolute inset-0 w-full h-full object-contain z-[2] pointer-events-none" />
            <img src={`${ASSET}/bag-1.png`} alt="Bag 1" className="absolute top-[14%] left-[14%] w-[72%] h-[62%] object-contain z-[1]" />
          </div>
        </motion.div>

        {/* Tag (03) - bag-2.png */}
        <motion.div
          className="relative"
          style={{ transform: 'rotate(1.5deg)' }}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1.8, ease: 'easeOut' }}
          onMouseEnter={() => setHoveredThumb(1)}
          onMouseLeave={() => setHoveredThumb(null)}
        >
          <span className="absolute -top-8 right-[14px] z-[3] font-serif text-[18px] font-normal text-[#545454]/70 select-none">
            (03)
          </span>
          <div
            className="relative w-[170px] h-[210px] transition-transform duration-250 ease-out"
            style={{
              filter: 'drop-shadow(2px 6px 14px rgba(0,0,0,0.10))',
              transform: hoveredThumb === 1 ? 'translateY(-4px)' : 'translateY(0)',
            }}
          >
            <img src={`${ASSET}/snap-bare.png`} alt="Polaroid frame" className="absolute inset-0 w-full h-full object-contain z-[2] pointer-events-none" />
            <img src={`${ASSET}/bag-2.png`} alt="Bag 2" className="absolute top-[14%] left-[14%] w-[72%] h-[62%] object-contain z-[1]" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ----------------------------------------------------
// SECTION 2 — COLLECTION
// ----------------------------------------------------
const PHOTOS = [
  { name: 'Terra', img: `${ASSET}/photo-1.png` },
  { name: 'Love Bag', img: `${ASSET}/photo-2.png` },
  { name: 'Amélie', img: `${ASSET}/photo-3.png` },
  { name: 'Belle', img: `${ASSET}/photo-4.png` },
  { name: 'Mira', img: `${ASSET}/photo-5.png` },
  { name: 'Adele', img: `${ASSET}/photo-6.png` },
];

const CARD_Z = [2, 4, 6, 6, 4, 2];
const OFFSETS = [0, 0.015, 0.03, 0.045, 0.06, 0.075];

const PEEK = [
  { x: -90, y: -30, rot: -12 },
  { x: -40, y: -60, rot: -6 },
  { x: -15, y: -78, rot: -2 },
  { x: 20, y: -76, rot: 3 },
  { x: 55, y: -58, rot: 7 },
  { x: 95, y: -28, rot: 12 },
];

const END_POS = [
  { x: -625, y: 0, rot: 0 },
  { x: -375, y: 0, rot: 0 },
  { x: -125, y: 0, rot: 0 },
  { x: 125, y: 0, rot: 0 },
  { x: 375, y: 0, rot: 0 },
  { x: 625, y: 0, rot: 0 },
];

function Collection() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const [cardsOut, setCardsOut] = useState(false);
  const [cardsVisible, setCardsVisible] = useState(false);
  const [photosAboveFlap, setPhotosAboveFlap] = useState(false);

  // Scroll transforms
  const envelopeY = useTransform(scrollYProgress, [0, 0.18, 0.45, 0.7, 1], [145, 20, 90, 600, 900]);
  const envelopeIn = useTransform(scrollYProgress, [0.6, 0.75], [1, 0]);
  const flapRotate = useTransform(scrollYProgress, [0.2, 0.45], [180, 0]);
  const counterY = useTransform(envelopeY, (v) => -v);

  // Reactive listeners
  useEffect(() => {
    const unsubs = [
      scrollYProgress.on('change', (v) => {
        setCardsOut(v >= 0.52);
        setCardsVisible(v >= 0.3);
      }),
      envelopeY.on('change', (v) => {
        setPhotosAboveFlap(v > 85);
      }),
    ];
    return () => unsubs.forEach((u) => u());
  }, [scrollYProgress, envelopeY]);

  return (
    <section ref={containerRef} className="relative h-[400vh] bg-[#111111] font-sans">
      <div className="sticky top-0 h-screen overflow-hidden flex flex-col items-center justify-center">
        {/* Header */}
        <motion.div
          className="absolute top-[60px] left-0 right-0 z-20 text-center flex flex-col items-center pointer-events-none"
          initial={{ opacity: 0, filter: 'blur(12px)', y: 20 }}
          whileInView={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <div className="flex items-baseline justify-center gap-[14px]">
            <span className="font-sans text-[72px] font-medium leading-none tracking-[-3px] text-white">Our</span>
            <SerifGlowWord
              word="new"
              fontSize={78}
              lineHeight={78}
              letterSpacing={-3}
              strokeWidth={16}
              isItalic={true}
              delay={0.5}
              inViewOnly={true}
            />
          </div>
          <span className="font-sans text-[72px] font-medium leading-none tracking-[-3px] text-white mt-1">
            Collection
          </span>
          <motion.p
            className="font-sans text-[13px] font-normal leading-[1.6] text-white/45 max-w-[320px] text-center mt-[14px]"
            initial={{ opacity: 0, filter: 'blur(8px)', y: 10 }}
            whileInView={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.3, ease: 'easeOut' }}
          >
            Crafted with care and designed to follow you from day to night, it holds not only your essentials, but your stories
          </motion.p>
        </motion.div>

        {/* Envelope Stage */}
        <motion.div
          className="absolute top-[58%] left-1/2 w-[480px] h-[340px] -ml-[240px] -mt-[170px] overflow-visible"
          style={{ y: envelopeY }}
        >
          {/* z:1 Back body */}
          <motion.img
            src={`${ASSET}/envelop.webp`}
            alt="Envelope body"
            className="absolute inset-0 w-[480px] h-[340px] object-cover pointer-events-none z-[1]"
            style={{ opacity: envelopeIn }}
          />

          {/* z:3 Left flap */}
          <motion.img
            src={`${ASSET}/tapa-left.webp`}
            alt="Left flap"
            className="absolute top-0 left-0 h-[340px] w-auto object-contain pointer-events-none z-[3]"
            style={{ opacity: envelopeIn }}
          />

          {/* z:3 Right flap */}
          <motion.img
            src={`${ASSET}/tapa-right.webp`}
            alt="Right flap"
            className="absolute top-0 right-0 h-[340px] w-auto object-contain pointer-events-none z-[3]"
            style={{ opacity: envelopeIn }}
          />

          {/* z:4 Bottom flap */}
          <motion.img
            src={`${ASSET}/tapa-bajo.webp`}
            alt="Bottom flap"
            className="absolute bottom-0 left-0 w-[480px] h-auto object-contain origin-bottom-center pointer-events-none z-[4]"
            style={{ opacity: envelopeIn }}
          />

          {/* z:8 Top flap container */}
          <motion.div
            className="absolute top-[-195px] left-0 w-[480px] h-[200px] origin-bottom-center z-[8] pointer-events-none"
            style={{
              transformPerspective: 1400,
              rotateX: flapRotate,
              opacity: envelopeIn,
            }}
          >
            <img src={`${ASSET}/open-top.webp`} alt="Top flap" className="w-full h-full object-contain rotate-180" />
          </motion.div>

          {/* Photo Wrapper Container */}
          <div
            className="absolute top-1/2 left-1/2 w-0 h-0 overflow-visible"
            style={{
              display: cardsVisible ? 'block' : 'none',
              zIndex: photosAboveFlap || cardsOut ? 999 : 2,
            }}
          >
            <motion.div className="relative w-0 h-0" style={{ y: counterY }}>
              {PHOTOS.map((photo, i) => {
                const off = OFFSETS[i];
                const a0 = 0.3 + off;
                const a1 = 0.5 + off;
                const b0 = 0.55 + off;
                const b1 = 0.78 + off;

                const x = useTransform(scrollYProgress, [a0, a1, b0, b1], [0, PEEK[i].x, PEEK[i].x, END_POS[i].x]);
                const y = useTransform(scrollYProgress, [a0, a1, b0, b1], [60, PEEK[i].y, PEEK[i].y, END_POS[i].y]);
                const r = useTransform(scrollYProgress, [a0, a1, b0, b1], [0, PEEK[i].rot, PEEK[i].rot, END_POS[i].rot]);
                const s = useTransform(scrollYProgress, [a0, a1], [0.5, 1]);

                return (
                  <motion.div
                    key={`photo-card-${i}`}
                    className="absolute -left-[90px] -top-[90px] w-[180px] cursor-pointer"
                    style={{
                      x,
                      y,
                      rotate: r,
                      scale: s,
                      zIndex: CARD_Z[i],
                    }}
                    whileHover={{ rotate: [0, -3, 3, -2, 2, 0] }}
                    transition={{ duration: 0.5, ease: 'easeInOut' }}
                  >
                    <img src={photo.img} alt={photo.name} className="w-full h-auto object-contain pointer-events-none" />

                    {/* Caption */}
                    <motion.div
                      className="absolute top-[calc(100%+18px)] left-0 right-0 text-center pointer-events-none"
                      animate={{ opacity: cardsOut ? 1 : 0, y: cardsOut ? 0 : 8 }}
                      transition={{ duration: 0.5, delay: 0.1 + i * 0.05, ease: 'easeOut' }}
                    >
                      <div className="font-sans text-[18px] font-medium tracking-[-0.3px] text-white whitespace-nowrap">
                        {photo.name}
                      </div>
                      <div className="font-sans text-[14px] font-normal text-white/70 mt-1">
                        €129.90
                      </div>
                    </motion.div>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ----------------------------------------------------
// SECTION 3 — PERFECTMATCH
// ----------------------------------------------------
const BAGS = [
  { img: `${ASSET}/baggy-1.png`, baseAngle: 270, label: '(01)' },
  { img: `${ASSET}/baggy-2.png`, baseAngle: 330, label: '(02)' },
  { img: `${ASSET}/baggy-3.png`, baseAngle: 30, label: '(03)' },
  { img: `${ASSET}/baggy-4.png`, baseAngle: 150, label: '(04)' },
  { img: `${ASSET}/baggy-5.png`, baseAngle: 210, label: '(05)' },
  { img: `${ASSET}/baggy-6.png`, baseAngle: 90, label: '(06)' },
];

function PerfectMatch() {
  const [angle, setAngle] = useState(0);
  const [paused, setPaused] = useState(false);

  // rAF Orbit Loop
  useEffect(() => {
    if (paused) return;
    let animId: number;
    const updateOrbit = () => {
      setAngle((prev) => (prev + 0.12) % 360);
      animId = requestAnimationFrame(updateOrbit);
    };
    animId = requestAnimationFrame(updateOrbit);
    return () => cancelAnimationFrame(animId);
  }, [paused]);

  return (
    <section className="relative min-h-screen bg-[#f7f7f7] pb-[80px] font-sans overflow-visible">
      {/* Torn Paper Top Edge Bleed */}
      <img
        src={`${ASSET}/paper.png`}
        alt="Paper edge"
        className="absolute -top-[188px] left-0 right-0 w-full h-auto object-cover object-top z-50 pointer-events-none"
      />

      {/* Top Badge Text */}
      <motion.div
        className="pt-[120px] text-center z-[60] relative"
        initial={{ opacity: 0, filter: 'blur(8px)', y: 12 }}
        whileInView={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <div className="font-sans text-[11px] font-medium tracking-[2.5px] leading-[1.8] text-[#545454]/55">
          DESIGNED WITH PURPOSE.
        </div>
        <div className="font-sans text-[11px] font-medium tracking-[2.5px] leading-[1.8] text-[#545454]/55">
          WORN WITH CONFIDENCE.
        </div>
      </motion.div>

      {/* Orbit Stage Container */}
      <div className="relative w-full h-[640px] z-[60] mt-5">
        {/* Center Title */}
        <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
            whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
          >
            <div className="block font-sans text-[64px] font-bold leading-none tracking-[-2px] text-[#545454]">
              Find your
            </div>
            <div className="flex items-baseline justify-center gap-2">
              <span className="font-sans text-[64px] font-bold leading-none tracking-[-2px] text-[#545454]">
                perfect
              </span>
              <SerifGlowWord
                word="match"
                fontSize={64}
                lineHeight={64}
                letterSpacing={-2}
                strokeWidth={14}
                delay={0.5}
                inViewOnly={true}
              />
            </div>
          </motion.div>
        </div>

        {/* Orbit Center & Rotating Bags */}
        <div className="absolute top-1/2 left-1/2 w-0 h-0">
          {BAGS.map((bag, i) => {
            const rad = ((angle + bag.baseAngle) * Math.PI) / 180;
            const x = Math.cos(rad) * 260;
            const y = Math.sin(rad) * 260;
            const labelX = Math.cos(rad) * 88;
            const labelY = Math.sin(rad) * 88;

            return (
              <React.Fragment key={`orbit-bag-${i}`}>
                <motion.div
                  className="absolute w-[160px] h-[160px] z-[6] cursor-pointer"
                  style={{
                    x: x - 80,
                    y: y - 80,
                  }}
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.5, delay: i * 0.08, ease: [0.34, 1.56, 0.64, 1] }}
                  onMouseEnter={() => setPaused(true)}
                  onMouseLeave={() => setPaused(false)}
                  whileHover={{ scale: 1.12 }}
                >
                  <img src={bag.img} alt={`Bag ${i + 1}`} className="w-[160px] h-[160px] object-contain block pointer-events-none" />

                  {/* Radial Label */}
                  <span
                    className="absolute top-1/2 left-1/2 font-serif text-[16px] font-normal text-[#545454]/65 tracking-[-0.5px] whitespace-nowrap pointer-events-none select-none"
                    style={{
                      transform: `translate(${labelX}px, ${labelY}px) translate(-50%, -50%)`,
                    }}
                  >
                    {bag.label}
                  </span>
                </motion.div>
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Bottom Block (Eye + Manifesto) */}
      <div className="flex items-start gap-4 max-w-[380px] mx-auto mt-[50px] px-10 z-[5] relative">
        <motion.img
          src={`${ASSET}/eye.png`}
          alt="Eye"
          className="w-8 h-8 object-contain shrink-0 mt-[12px]"
          initial={{ opacity: 0, scale: 0.6, rotate: -20 }}
          whileInView={{ opacity: 0.7, scale: 1, rotate: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
        />

        <motion.p
          className="font-sans text-[13px] font-normal leading-[1.75] text-[#545454]/75 text-justify mt-[10px]"
          initial={{ opacity: 0, filter: 'blur(8px)', x: 16 }}
          whileInView={{ opacity: 1, filter: 'blur(0px)', x: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
        >
          We believe a bag is more than an accessory — It's a companion to your every moment. From the daily rush to quiet evenings, our pieces are crafted to be effortlessly elegant, enduring, and distinctively yours.
        </motion.p>
      </div>
    </section>
  );
}

// ----------------------------------------------------
// MAIN INDEX PAGE COMPOSITION
// ----------------------------------------------------
export default function Index() {
  return (
    <>
      <Hero />
      <Collection />
      <PerfectMatch />
    </>
  );
}
