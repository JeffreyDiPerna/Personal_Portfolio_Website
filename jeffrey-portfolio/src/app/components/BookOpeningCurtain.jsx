'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const SESSION_KEY = 'bookshop-opening-played-v4';

export default function BookOpeningCurtain() {
  const [phase, setPhase] = useState('idle'); // 'idle' | 'closed' | 'opening' | 'zooming' | 'done'

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    try {
      if (sessionStorage.getItem(SESSION_KEY)) return;
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // Ignore storage access errors in restricted contexts
    }

    const t0 = setTimeout(() => setPhase('closed'), 0);
    const t1 = setTimeout(() => setPhase('opening'), 900);
    const t2 = setTimeout(() => setPhase('zooming'), 1850);
    const t3 = setTimeout(() => setPhase('done'), 3150);

    return () => {
      clearTimeout(t0);
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  const handleSkip = () => {
    setPhase('zooming');
    setTimeout(() => setPhase('done'), 550);
  };

  const isVisible = phase !== 'idle' && phase !== 'done';
  const isOpeningOrZooming = phase === 'opening' || phase === 'zooming';
  const isZooming = phase === 'zooming';

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: isZooming ? 0 : 1 }}
          exit={{ opacity: 0 }}
          transition={{
            duration: isZooming ? 0.35 : 0.25,
            delay: isZooming ? 0.95 : 0,
            ease: 'easeOut',
          }}
          onClick={handleSkip}
          aria-hidden="true"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 80,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: 'var(--parchment)',
            perspective: '1600px',
            overflow: 'hidden',
            cursor: 'pointer',
            padding: '24px',
          }}
        >
          {/* Centered Physical 3D Book that zooms toward the viewer until its open page fills the screen */}
          <motion.div
            initial={{ scale: 0.92, y: 14, rotateX: 6, rotateY: -6 }}
            animate={
              isZooming
                ? { scale: 4.8, x: 0, y: 0, rotateX: 0, rotateY: 0 }
                : isOpeningOrZooming
                  ? { scale: 1.06, x: 0, y: -4, rotateX: 1, rotateY: 0 }
                  : { scale: 1, x: 0, y: 0, rotateX: 4, rotateY: -5 }
            }
            transition={{
              duration: isZooming ? 1.15 : 1.0,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{
              position: 'relative',
              width: 'min(390px, 82vw)',
              height: 'min(520px, 70vh)',
              transformStyle: 'preserve-3d',
            }}
          >
            {/* Soft Table Shadow Beneath Book (fades as book lifts toward camera) */}
            <motion.div
              animate={{ opacity: isZooming ? 0 : 1 }}
              transition={{ duration: 0.45 }}
              style={{
                position: 'absolute',
                left: '6%',
                right: '2%',
                bottom: '-22px',
                height: '28px',
                background:
                  'radial-gradient(50% 50% at 50% 50%, rgba(30, 24, 20, 0.32), transparent 72%)',
                pointerEvents: 'none',
              }}
            />

            {/* Back Hardcover Board + Interior Parchment Page (expands to become the site background) */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                backgroundColor: 'var(--parchment)',
                border: isZooming ? '0px solid transparent' : '2px solid var(--espresso)',
                borderRadius: '2px 5px 5px 2px',
                boxShadow: isZooming
                  ? 'none'
                  : '6px 6px 0 0 var(--parchment), 7px 7px 0 0 var(--espresso-rule), 12px 12px 0 0 var(--parchment), 13px 13px 0 0 var(--espresso)',
                transition: 'border-width 0.35s ease, box-shadow 0.35s ease',
              }}
            >
              {/* Interior spine shading */}
              <motion.div
                animate={{ opacity: isZooming ? 0 : 1 }}
                transition={{ duration: 0.45 }}
                style={{
                  position: 'absolute',
                  left: 0,
                  top: 0,
                  bottom: 0,
                  width: '28px',
                  background:
                    'linear-gradient(to right, rgba(30, 24, 20, 0.14), transparent)',
                  pointerEvents: 'none',
                }}
              />
            </div>

            {/* Hanging Oxblood Bookmark Ribbon */}
            <motion.div
              animate={{ opacity: isZooming ? 0 : 1 }}
              transition={{ duration: 0.3 }}
              style={{
                position: 'absolute',
                bottom: '-34px',
                right: '48px',
                width: '16px',
                height: '44px',
                backgroundColor: 'var(--oxblood)',
                border: '1px solid var(--espresso)',
                clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% 76%, 0 100%)',
                pointerEvents: 'none',
              }}
            />

            {/* 3D Hinged Front Hardcover */}
            <motion.div
              initial={{ rotateY: 0 }}
              animate={{
                rotateY: isZooming ? -160 : isOpeningOrZooming ? -132 : 0,
              }}
              transition={{
                duration: isZooming ? 0.9 : 1.15,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{
                position: 'absolute',
                inset: 0,
                transformOrigin: 'left center',
                transformStyle: 'preserve-3d',
              }}
            >
              {/* Front Cloth Cover */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                  backgroundColor: 'var(--espresso)',
                  border: '1.5px solid var(--espresso)',
                  borderRadius: '2px 5px 5px 2px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '28px',
                  boxShadow: '0 24px 44px -16px rgba(30, 24, 20, 0.45)',
                }}
              >
                {/* Left Spine Crease & Raised Oxblood Bands */}
                <div
                  style={{
                    position: 'absolute',
                    left: 0,
                    top: 0,
                    bottom: 0,
                    width: '22px',
                    borderRight: '1px solid rgba(245, 240, 230, 0.22)',
                    background:
                      'linear-gradient(to right, rgba(245, 240, 230, 0.14), transparent 72%)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-evenly',
                    padding: '36px 0',
                  }}
                >
                  {[0, 1, 2, 3].map((band) => (
                    <span
                      key={band}
                      style={{
                        display: 'block',
                        width: '100%',
                        height: '5px',
                        backgroundColor: 'var(--oxblood)',
                      }}
                    />
                  ))}
                </div>

                {/* Inner Oxblood Cover Frame */}
                <div
                  style={{
                    position: 'absolute',
                    inset: '18px',
                    left: '34px',
                    border: '1px solid var(--oxblood)',
                    pointerEvents: 'none',
                  }}
                />

                {/* Parchment Ex-Libris Bookplate */}
                <div
                  className="bookplate-corners"
                  style={{
                    position: 'relative',
                    marginLeft: '14px',
                    padding: '28px 26px',
                    backgroundColor: 'var(--parchment)',
                    border: '1.5px solid var(--oxblood)',
                    textAlign: 'center',
                    width: '78%',
                  }}
                >
                  <div
                    style={{
                      color: 'var(--oxblood)',
                      fontSize: '1.35rem',
                      marginBottom: '12px',
                      lineHeight: 1,
                    }}
                  >
                    ◆
                  </div>
                  <div
                    style={{
                      fontFamily: 'var(--font-display-family)',
                      fontSize: 'clamp(1.55rem, 3.6vw, 2.2rem)',
                      fontWeight: 600,
                      letterSpacing: '-0.02em',
                      color: 'var(--espresso)',
                      lineHeight: 1.08,
                    }}
                  >
                    Jeffrey Di Perna
                  </div>
                </div>
              </div>

              {/* Inside Parchment Endpaper (visible as cover swings past 90deg) */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                  transform: 'rotateY(180deg)',
                  backgroundColor: 'var(--parchment)',
                  border: '1.5px solid var(--espresso)',
                  borderRadius: '5px 2px 2px 5px',
                  boxShadow: 'inset 18px 0 36px rgba(30, 24, 20, 0.14)',
                }}
              />
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
