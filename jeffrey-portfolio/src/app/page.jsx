'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import PageTransition from './components/PageTransition';
import BookOpeningCurtain from './components/BookOpeningCurtain';
import {
  OpenBookEmblem,
  FolioEmblem,
  CompassEmblem,
  WaxSealEmblem,
} from './components/BookshopEmblems';

const heroStagger = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.08,
    },
  },
};

const kineticLine = {
  hidden: { y: '105%', opacity: 0 },
  visible: {
    y: '0%',
    opacity: 1,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const plateReveal = {
  hidden: { opacity: 0, scale: 0.96, y: 14 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function Home() {
  const [hoveredBook, setHoveredBook] = useState(null);
  const navButtons = [
    { href: '/about', Emblem: OpenBookEmblem, label: 'About', cloth: 'espresso' },
    { href: '/projects', Emblem: FolioEmblem, label: 'Projects', cloth: 'oxblood' },
    { href: '/experiences', Emblem: CompassEmblem, label: 'Experience', cloth: 'parchment' },
    { href: '/contact', Emblem: WaxSealEmblem, label: 'Contact', cloth: 'espresso-oxblood' },
  ];

  return (
    <PageTransition>
      <BookOpeningCurtain />
      <main
        style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
        }}
      >
        <motion.div
          className="bookshop-shell"
          initial="hidden"
          animate="visible"
          variants={heroStagger}
        >
          {/* Frontispiece Asymmetric Spread */}
          <section className="home-frontispiece">
            {/* Left Page: Literary Title & Colophon Bio */}
            <div className="home-frontispiece-copy">
              <div style={{ overflow: 'hidden', marginBottom: '26px' }}>
                <motion.h1
                  variants={kineticLine}
                  style={{
                    fontSize: 'clamp(3.2rem, 7.2vw, 5.65rem)',
                    fontWeight: 600,
                    letterSpacing: '-0.03em',
                    lineHeight: 0.96,
                    color: 'var(--espresso)',
                  }}
                >
                  Jeffrey Di Perna
                </motion.h1>
              </div>

              <motion.div
                variants={fadeUp}
                style={{
                  borderLeft: '3px solid var(--oxblood)',
                  paddingLeft: '20px',
                  marginBottom: '28px',
                }}
              >
                <p
                  style={{
                    fontFamily: 'var(--font-display-family)',
                    fontSize: 'clamp(1.15rem, 2.2vw, 1.42rem)',
                    fontWeight: 500,
                    color: 'var(--espresso)',
                    lineHeight: 1.42,
                  }}
                >
                  <span style={{ display: 'block' }}>
                    Enterprise Portfolio Business Analyst Intern @ Geotab
                  </span>
                  <span
                    style={{
                      display: 'block',
                      color: 'var(--espresso-soft)',
                      fontStyle: 'italic',
                      marginTop: '4px',
                    }}
                  >
                    Computer Engineering Student @ Queen&apos;s University
                  </span>
                </p>
              </motion.div>

              <motion.p
                variants={fadeUp}
                style={{
                  fontSize: '1.06rem',
                  color: 'var(--espresso-soft)',
                  maxWidth: '54ch',
                  lineHeight: 1.78,
                }}
              >
                Building innovative AI-driven solutions and full-stack applications.
                Passionate about machine learning, financial technology, and creating impactful software.
              </motion.p>
            </div>

            {/* Right Page: Ex-Libris Portrait Plate */}
            <motion.div
              variants={plateReveal}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="home-exlibris-wrap"
            >
              <div className="home-exlibris-plate page-edge-stack bookplate-corners">
                <div className="home-exlibris-inner">
                  <Image
                    src="/headshot2.png"
                    alt="Jeffrey Di Perna"
                    width={420}
                    height={480}
                    priority
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: 'center top',
                    }}
                  />
                </div>
              </div>
            </motion.div>
          </section>

          {/* Standing 3D Pull-Out Bookshelf */}
          <motion.section
            variants={fadeUp}
            style={{ marginTop: 'clamp(44px, 6vw, 68px)' }}
          >
            <nav
              aria-label="Portfolio sections"
              className="shelf-stage"
            >
              <div className="shelf-volumes">
                {navButtons.map(({ href, Emblem, label, cloth }) => {
                  const isHovered = hoveredBook === href;
                  return (
                    <div
                      key={href}
                      className="shelf-slot"
                      onMouseEnter={() => setHoveredBook(href)}
                      onMouseLeave={() => setHoveredBook(null)}
                    >
                      <motion.div
                        animate={
                          isHovered
                            ? { y: -14, rotateZ: -1.2, scale: 1.02 }
                            : { y: 0, rotateZ: 0, scale: 1 }
                        }
                        whileTap={{ y: -4, scale: 0.98 }}
                        transition={{ type: 'spring', stiffness: 360, damping: 28, mass: 0.8 }}
                        style={{ transformOrigin: 'bottom center' }}
                      >
                        <Link href={href} className={`book-volume cloth-${cloth}`}>
                          {/* Stacked page block at top edge */}
                          <span className="book-top-pages" aria-hidden="true" />
                          {/* Left spine crease & raised bands */}
                          <span className="book-spine-crease" aria-hidden="true">
                            <span className="spine-band" />
                            <span className="spine-band" />
                          </span>
                          {/* Hanging Oxblood bookmark ribbon */}
                          <span className="book-ribbon" aria-hidden="true" />

                          {/* Inset Parchment Bookplate with Custom Emblem & Title */}
                          <span className="book-cover-plate bookplate-corners">
                            <span className="book-emblem-wrap">
                              <Emblem size={38} />
                            </span>
                            <span className="book-cover-title">{label}</span>
                          </span>
                        </Link>
                      </motion.div>
                    </div>
                  );
                })}
              </div>

              {/* Physical Espresso Shelf Ledge */}
              <div className="shelf-ledge" aria-hidden="true">
                <div className="shelf-ledge-lip" />
              </div>
            </nav>
          </motion.section>
        </motion.div>

        <style jsx>{`
          .home-frontispiece {
            display: grid;
            grid-template-columns: minmax(0, 1.38fr) minmax(240px, 0.85fr);
            gap: clamp(32px, 5vw, 64px);
            align-items: end;
          }

          .home-frontispiece-copy {
            padding-bottom: 8px;
          }

          :global(.home-exlibris-wrap) {
            position: relative;
            width: 100%;
            max-width: 310px;
            justify-self: end;
          }

          .home-exlibris-plate {
            position: relative;
            padding: 12px;
            background-color: var(--parchment);
            border: 1.5px solid var(--espresso);
            border-radius: var(--radius-sharp);
          }

          .home-exlibris-inner {
            aspect-ratio: 4 / 4.4;
            width: 100%;
            border: 1px solid var(--espresso-rule);
            overflow: hidden;
          }

          /* 3D Pull-Out Bookshelf */
          .shelf-stage {
            padding-top: 18px;
          }

          .shelf-volumes {
            display: grid;
            grid-template-columns: repeat(4, minmax(0, 1fr));
            gap: 18px;
            align-items: end;
            padding: 0 18px;
          }

          .shelf-slot {
            position: relative;
            perspective: 900px;
          }

          :global(.book-volume) {
            position: relative;
            display: flex;
            flex-direction: column;
            justify-content: center;
            min-height: 224px;
            padding: 22px 20px 22px 26px;
            border-radius: 2px 4px 4px 2px;
            border: 1.5px solid var(--espresso);
            transition: box-shadow 0.28s ease;
            box-shadow:
              4px 0 0 0 var(--parchment),
              5px 0 0 0 var(--espresso-rule),
              8px 0 0 0 var(--parchment),
              9px 0 0 0 var(--espresso);
          }

          :global(.book-volume:hover) {
            box-shadow:
              8px 14px 26px -6px rgba(30, 24, 20, 0.32),
              4px 0 0 0 var(--parchment),
              5px 0 0 0 var(--espresso-rule),
              8px 0 0 0 var(--parchment),
              9px 0 0 0 var(--espresso);
          }

          :global(.cloth-espresso) {
            background-color: var(--espresso);
          }

          :global(.cloth-oxblood) {
            background-color: var(--oxblood);
          }

          :global(.cloth-parchment) {
            background-color: var(--parchment);
          }

          :global(.cloth-espresso-oxblood) {
            background-color: var(--espresso);
            border-top: 6px solid var(--oxblood);
          }

          .book-top-pages {
            position: absolute;
            top: -8px;
            left: 6px;
            right: 2px;
            height: 7px;
            background: repeating-linear-gradient(
              to bottom,
              var(--parchment) 0px,
              var(--parchment) 1.5px,
              var(--espresso-rule) 2px
            );
            border-top: 1px solid var(--espresso);
            border-left: 1px solid var(--espresso);
            border-right: 1px solid var(--espresso);
            transform: skewX(-32deg);
            transform-origin: bottom left;
            pointer-events: none;
          }

          .book-spine-crease {
            position: absolute;
            left: 0;
            top: 0;
            bottom: 0;
            width: 14px;
            border-right: 1px solid rgba(245, 240, 230, 0.24);
            background: linear-gradient(
              to right,
              rgba(245, 240, 230, 0.14),
              transparent 65%,
              rgba(30, 24, 20, 0.18)
            );
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            padding: 18px 0;
            pointer-events: none;
          }

          :global(.cloth-parchment) .book-spine-crease {
            border-right: 1px solid var(--espresso-rule);
            background: linear-gradient(
              to right,
              rgba(30, 24, 20, 0.08),
              transparent
            );
          }

          .spine-band {
            display: block;
            width: 100%;
            height: 3px;
            background-color: var(--oxblood);
            opacity: 0.85;
          }

          :global(.cloth-oxblood) .spine-band {
            background-color: var(--parchment);
            opacity: 0.55;
          }

          .book-ribbon {
            position: absolute;
            top: -2px;
            right: 22px;
            width: 10px;
            height: 22px;
            background-color: var(--oxblood);
            border: 1px solid var(--espresso);
            clip-path: polygon(0 0, 100% 0, 100% 100%, 50% 72%, 0 100%);
            transition: height 0.25s ease;
            pointer-events: none;
          }

          :global(.cloth-oxblood) .book-ribbon {
            background-color: var(--espresso);
          }

          :global(.book-volume:hover) .book-ribbon {
            height: 30px;
          }

          .book-cover-plate {
            display: flex;
            flex-direction: column;
            align-items: flex-start;
            justify-content: space-between;
            gap: 20px;
            padding: 18px 16px;
            background-color: var(--parchment);
            border: 1px solid var(--espresso);
            border-radius: 1px;
            width: 100%;
          }

          .book-emblem-wrap {
            display: inline-flex;
            align-items: center;
            justify-content: center;
          }

          .book-cover-title {
            font-family: var(--font-display-family);
            font-size: 1.32rem;
            font-weight: 600;
            letter-spacing: -0.015em;
            color: var(--espresso);
            transition: color 0.2s ease;
          }

          :global(.book-volume:hover) .book-cover-title {
            color: var(--oxblood);
          }

          .shelf-ledge {
            position: relative;
            z-index: 2;
            height: 14px;
            background-color: var(--espresso);
            border-radius: 2px;
            box-shadow: 0 8px 16px -6px rgba(30, 24, 20, 0.35);
          }

          .shelf-ledge-lip {
            height: 3px;
            width: 100%;
            background-color: var(--oxblood);
          }

          @media (max-width: 980px) {
            .home-frontispiece {
              grid-template-columns: 1fr;
              align-items: start;
            }

            :global(.home-exlibris-wrap) {
              justify-self: start;
              max-width: 270px;
            }

            .shelf-volumes {
              grid-template-columns: repeat(2, minmax(0, 1fr));
              gap: 24px 20px;
              padding: 0 8px;
            }
          }

          @media (max-width: 560px) {
            .shelf-volumes {
              grid-template-columns: 1fr;
              gap: 20px;
            }

            :global(.book-volume) {
              min-height: 140px;
            }

            .book-cover-plate {
              flex-direction: row;
              align-items: center;
              justify-content: flex-start;
              gap: 16px;
            }
          }
        `}</style>
      </main>
    </PageTransition>
  );
}
