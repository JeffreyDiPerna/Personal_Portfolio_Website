'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';
import Header from '../components/header.jsx';
import PageTransition from '../components/PageTransition';
import { motion, AnimatePresence } from 'framer-motion';

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.08,
    },
  },
};

const revealUp = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.48, ease: [0.22, 1, 0.36, 1] },
  },
};

const chapterTurn = {
  hidden: { opacity: 0, y: 14, rotateX: -4 },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: { duration: 0.38, ease: [0.22, 1, 0.36, 1] },
  },
  exit: {
    opacity: 0,
    y: -10,
    rotateX: 4,
    transition: { duration: 0.2, ease: [0.4, 0, 1, 1] },
  },
};

const projects = [
  {
    title: 'PostOpCare: Using AI to optimize medical handouts',
    description: 'AI-powered post-surgical care guidance',
    githubLink: 'https://github.com/JeffreyDiPerna/postopcare-ai',
    date: 'Sept 2025 - Apr 2026',
    points: [
      'Developed RAG-driven instruction generation using Python, piloted with 100+ patients in real clinical use',
      'Enabled self-serve clinician uploads and QR code delivery to improve information for post-surgical operation care',
      'Synthesized generative AI responses with scientific literature and patient medical data to ensure optimal patient guidance, achieving 89% accuracy with physician recommendations',
    ],
  },
  {
    title: 'Resume and coverletter optimizer',
    description: 'AI-powered resume and cover letter analysis',
    date: 'Sept 2025 - Apr 2026',
    points: [
      'Created a service that analyzes resume structure and keywords, improving interview callback rates by 30%',
      'Leveraged NLP to analyze resumes and enhance effectiveness for ATS systems on a specific job posting',
      "Reduced resume editing time by 35 minutes per user and integrated the project into Queen's official career service",
    ],
  },
  {
    title: 'RAG Agent for Document Analysis',
    date: 'Sept 2025',
    githubLink: 'https://github.com/JeffreyDiPerna/RAG_Agent',
    description: 'Intelligent document analysis system',
    points: [
      "Created RAG agent to answer questions about submitted documents using Python, Docker and REST API's",
      'Developed a chunking and overlap strategy to increase context hit rate and reduced average tokens retrieved by ~22%.',
      'Implemented scheduled refresh jobs to keep embeddings current, using Inngest recurring events with datetime windows; maintained <24h staleness on document updates with 0 missed refreshes over 4 weeks.',
    ],
  },
  {
    title: 'American Sign Language Translator',
    date: 'Sep 2024 – Mar 2025',
    description: 'Deep-learning ASL gesture detection',
    githubLink: 'https://github.com/JeffreyDiPerna/AI_ASL_Sign_Language_Translator',
    points: [
      'Engineered a deep-learning ASL gesture detection tool trained on 2000+ videos, achieving 90% accuracy',
      'Implemented Convolutional Neural Networks (CNNs) using Python, Hugging Face, and supervised learning',
      'Adapted 3D-to-2D CNN with temporal stacking, cutting the required compute by 62%',
      'First place at Microsoft Firm Day Hackathon',
      'Winner of the Social Impact Award at the Canadian Conference for Artificial Intelligence',
    ],
  },
  {
    title: 'Stock Price Predicter',
    date: 'Dec 2025 – Jan 2026',
    description: 'Time-series forecasting with LSTM',
    githubLink: 'https://github.com/JeffreyDiPerna/stock_price_predictor',
    points: [
      'Developed a time-series forecasting pipeline that processes historical stock data using Python, PyTorch, and a long-short term memory architecture',
      'Trained the model to achieve an error < 4% to the actual stock price using Adam optimization',
    ],
  },
];

export default function ProjectsPage() {
  const [activeTab, setActiveTab] = useState(0);
  const dragStartX = useRef(null);
  const currentProject = projects[activeTab];

  const handleStep = (dir) => {
    setActiveTab((prev) => (prev + dir + projects.length) % projects.length);
  };

  const handlePointerDown = (e) => {
    dragStartX.current = e.clientX;
  };

  const handlePointerUp = (e) => {
    if (dragStartX.current === null) return;
    const dx = e.clientX - dragStartX.current;
    dragStartX.current = null;
    if (Math.abs(dx) > 40) {
      handleStep(dx < 0 ? 1 : -1);
    }
  };

  return (
    <PageTransition>
      <Header />
      <main style={{ minHeight: '100vh' }}>
        <motion.div
          className="bookshop-shell"
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
        >
          {/* Page Title */}
          <motion.div
            variants={revealUp}
            style={{
              paddingBottom: '20px',
              borderBottom: '2px solid var(--espresso)',
              marginBottom: 'clamp(24px, 4vw, 40px)',
            }}
          >
            <h1
              style={{
                fontSize: 'clamp(2.8rem, 6vw, 4.35rem)',
                fontWeight: 600,
              }}
            >
              My Projects
            </h1>
          </motion.div>

          {/* Curved 3D Drag/Click Bookshelf Carousel */}
          <motion.section
            variants={revealUp}
            className="curved-shelf-section"
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
          >
            <div className="curved-shelf-controls">
              <button
                type="button"
                onClick={() => handleStep(-1)}
                aria-label="Previous project"
                className="curved-arrow-btn"
              >
                <svg width="20" height="12" viewBox="0 0 24 12" fill="none" aria-hidden="true">
                  <path d="M6 1L1 6l5 5M1 6h22" stroke="currentColor" strokeWidth="1.4" />
                </svg>
              </button>

              <div className="curved-stage" role="tablist" aria-label="Project list">
                {projects.map((project, index) => {
                  let offset = index - activeTab;
                  if (offset > Math.floor(projects.length / 2)) offset -= projects.length;
                  if (offset < -Math.floor(projects.length / 2)) offset += projects.length;

                  const isActive = offset === 0;
                  const absOff = Math.abs(offset);

                  return (
                    <motion.button
                      key={project.title}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveTab(index)}
                      animate={{
                        x: offset * 175,
                        y: absOff * 16,
                        z: isActive ? 80 : -absOff * 65,
                        rotateY: -offset * 24,
                        scale: isActive ? 1.04 : Math.max(0.76, 1 - absOff * 0.11),
                        opacity: absOff > 2 ? 0.3 : 1,
                      }}
                      whileHover={{
                        y: isActive ? -6 : absOff * 16 - 8,
                      }}
                      transition={{ type: 'spring', stiffness: 260, damping: 26 }}
                      style={{ zIndex: 10 - absOff }}
                      className={`curved-book-card ${isActive ? 'is-active' : ''}`}
                    >
                      <span className="curved-book-top-pages" aria-hidden="true" />
                      <span className="curved-book-spine-band" aria-hidden="true" />
                      {isActive && <span className="curved-book-ribbon" aria-hidden="true" />}

                      <span className="curved-book-plate bookplate-corners">
                        <span className="curved-book-title">{project.title}</span>
                        {project.date && (
                          <span className="curved-book-date">{project.date}</span>
                        )}
                      </span>
                    </motion.button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => handleStep(1)}
                aria-label="Next project"
                className="curved-arrow-btn"
              >
                <svg width="20" height="12" viewBox="0 0 24 12" fill="none" aria-hidden="true">
                  <path d="M18 1l5 5-5 5M23 6H1" stroke="currentColor" strokeWidth="1.4" />
                </svg>
              </button>
            </div>

            {/* Soft curved floor shadow + Espresso shelf rail */}
            <div className="curved-shelf-shadow" aria-hidden="true" />
            <div className="curved-shelf-ledge" aria-hidden="true">
              <div className="curved-shelf-lip" />
            </div>
          </motion.section>

          {/* Open 3D Hardcover Folio Below Shelf */}
          <div className="catalog-folio-binding" role="tabpanel">
            <span className="folio-bookmark-ribbon" aria-hidden="true" />

            <AnimatePresence mode="wait">
              <motion.section
                key={activeTab}
                variants={chapterTurn}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="catalog-folio-sheet page-edge-stack bookplate-corners"
              >
                <div className="catalog-folio-header">
                  <div style={{ flex: 1 }}>
                    <h2
                      style={{
                        fontSize: 'clamp(1.65rem, 3vw, 2.3rem)',
                        fontWeight: 600,
                        color: 'var(--espresso)',
                        marginBottom: '10px',
                      }}
                    >
                      {currentProject.title}
                    </h2>
                    <p
                      style={{
                        fontFamily: 'var(--font-display-family)',
                        fontStyle: 'italic',
                        fontSize: '1.12rem',
                        color: 'var(--oxblood)',
                        fontWeight: 500,
                        marginBottom: currentProject.date ? '6px' : '0',
                      }}
                    >
                      {currentProject.description}
                    </p>
                    {currentProject.date && (
                      <p
                        style={{
                          fontSize: '0.92rem',
                          color: 'var(--espresso-muted)',
                          fontWeight: 500,
                        }}
                      >
                        {currentProject.date}
                      </p>
                    )}
                  </div>

                  {currentProject.githubLink && (
                    <motion.a
                      href={currentProject.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ y: -2, scale: 1.04 }}
                      whileTap={{ scale: 0.96 }}
                      aria-label="View on GitHub"
                      className="catalog-github-btn"
                    >
                      <Image
                        src="/Github.svg"
                        alt=""
                        width={22}
                        height={22}
                        style={{ objectFit: 'contain' }}
                      />
                    </motion.a>
                  )}
                </div>

                <ul
                  style={{
                    listStyle: 'none',
                    padding: 0,
                    margin: 0,
                  }}
                >
                  {currentProject.points.map((point, idx) => (
                    <motion.li
                      key={point}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.06 + idx * 0.06, duration: 0.35 }}
                      style={{
                        display: 'flex',
                        alignItems: 'baseline',
                        gap: '12px',
                        padding: '13px 0',
                        borderBottom:
                          idx < currentProject.points.length - 1
                            ? '1px solid var(--espresso-rule)'
                            : 'none',
                        fontSize: '1.02rem',
                        lineHeight: 1.7,
                        color: 'var(--espresso-soft)',
                      }}
                    >
                      <span
                        aria-hidden="true"
                        style={{
                          flexShrink: 0,
                          color: 'var(--oxblood)',
                          fontWeight: 700,
                          fontSize: '1.05rem',
                        }}
                      >
                        ▹
                      </span>
                      <span>{point}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.section>
            </AnimatePresence>
          </div>
        </motion.div>

        <style jsx>{`
          :global(.curved-shelf-section) {
            position: relative;
            margin-bottom: 36px;
            touch-action: pan-y;
            user-select: none;
          }

          .curved-shelf-controls {
            display: grid;
            grid-template-columns: 44px minmax(0, 1fr) 44px;
            align-items: center;
            gap: 12px;
          }

          .curved-arrow-btn {
            width: 44px;
            height: 44px;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            background-color: var(--parchment);
            border: 1.5px solid var(--espresso);
            border-radius: var(--radius-sharp);
            color: var(--espresso);
            cursor: pointer;
            z-index: 20;
            transition: background-color 0.2s ease, color 0.2s ease;
          }

          .curved-arrow-btn:hover {
            background-color: var(--oxblood);
            border-color: var(--oxblood);
            color: var(--parchment);
          }

          .curved-stage {
            position: relative;
            height: 270px;
            display: flex;
            align-items: center;
            justify-content: center;
            perspective: 1400px;
            transform-style: preserve-3d;
            overflow: visible;
          }

          :global(.curved-book-card) {
            position: absolute;
            width: 210px;
            height: 235px;
            padding: 18px 16px 18px 22px;
            display: flex;
            flex-direction: column;
            justify-content: center;
            text-align: left;
            background-color: var(--parchment);
            border: 1.5px solid var(--espresso);
            border-radius: 2px 4px 4px 2px;
            cursor: pointer;
            box-shadow:
              4px 0 0 0 var(--parchment),
              5px 0 0 0 var(--espresso-rule),
              0 16px 28px -12px rgba(30, 24, 20, 0.28);
            transition: background-color 0.25s ease;
          }

          :global(.curved-book-card.is-active) {
            background-color: var(--espresso);
            box-shadow:
              4px 0 0 0 var(--parchment),
              5px 0 0 0 var(--oxblood),
              0 24px 38px -14px rgba(30, 24, 20, 0.42);
          }

          .curved-book-top-pages {
            position: absolute;
            top: -7px;
            left: 6px;
            right: 2px;
            height: 6px;
            background: repeating-linear-gradient(
              to bottom,
              var(--parchment) 0px,
              var(--parchment) 1.5px,
              var(--espresso-rule) 2px
            );
            border-top: 1px solid var(--espresso);
            border-left: 1px solid var(--espresso);
            border-right: 1px solid var(--espresso);
            transform: skewX(-28deg);
            transform-origin: bottom left;
            pointer-events: none;
          }

          .curved-book-spine-band {
            position: absolute;
            left: 0;
            top: 0;
            bottom: 0;
            width: 11px;
            background-color: var(--oxblood);
            border-right: 1px solid var(--espresso);
            pointer-events: none;
          }

          .curved-book-ribbon {
            position: absolute;
            top: -2px;
            right: 18px;
            width: 10px;
            height: 24px;
            background-color: var(--oxblood);
            clip-path: polygon(0 0, 100% 0, 100% 100%, 50% 72%, 0 100%);
            pointer-events: none;
          }

          .curved-book-plate {
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            gap: 12px;
            width: 100%;
            height: 100%;
            padding: 16px 14px;
            background-color: var(--parchment);
            border: 1px solid var(--espresso);
          }

          .curved-book-title {
            font-family: var(--font-display-family);
            font-size: 1rem;
            font-weight: 600;
            line-height: 1.25;
            color: var(--espresso);
          }

          :global(.curved-book-card.is-active) .curved-book-title {
            color: var(--oxblood);
          }

          .curved-book-date {
            font-size: 0.78rem;
            color: var(--espresso-muted);
            font-weight: 500;
          }

          .curved-shelf-shadow {
            height: 22px;
            margin: 2px auto 0;
            width: 82%;
            background: radial-gradient(
              50% 50% at 50% 45%,
              rgba(30, 24, 20, 0.25),
              rgba(30, 24, 20, 0.08) 58%,
              transparent 74%
            );
          }

          .curved-shelf-ledge {
            height: 12px;
            background-color: var(--espresso);
            border-radius: 2px;
          }

          .curved-shelf-lip {
            height: 3px;
            width: 100%;
            background-color: var(--oxblood);
          }

          /* 3D Hardcover Folio Binding */
          .catalog-folio-binding {
            position: relative;
            padding: 10px 14px 16px 10px;
            background-color: var(--espresso);
            border-radius: 3px;
            box-shadow: 0 14px 28px -12px rgba(30, 24, 20, 0.35);
            perspective: 1100px;
          }

          .folio-bookmark-ribbon {
            position: absolute;
            top: 2px;
            right: 44px;
            width: 12px;
            height: 32px;
            background-color: var(--oxblood);
            z-index: 4;
            clip-path: polygon(0 0, 100% 0, 100% 100%, 50% 74%, 0 100%);
            pointer-events: none;
          }

          :global(.catalog-folio-sheet) {
            padding: clamp(28px, 4vw, 42px);
            background-color: var(--parchment);
            border: 1.5px solid var(--espresso);
            border-radius: var(--radius-sharp);
            background-image: linear-gradient(
              to right,
              rgba(30, 24, 20, 0.08) 0%,
              transparent 22px
            );
          }

          .catalog-folio-header {
            display: flex;
            align-items: flex-start;
            justify-content: space-between;
            gap: 20px;
            padding-bottom: 22px;
            margin-bottom: 8px;
            border-bottom: 1.5px solid var(--espresso);
          }

          :global(.catalog-github-btn) {
            flex-shrink: 0;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: 44px;
            height: 44px;
            background-color: var(--parchment);
            border: 1px solid var(--espresso-rule);
            border-radius: var(--radius-sharp);
            transition: border-color 0.2s ease, background-color 0.2s ease;
          }

          :global(.catalog-github-btn:hover) {
            border-color: var(--oxblood);
            background-color: var(--oxblood-tint);
          }

          @media (max-width: 720px) {
            .curved-shelf-controls {
              grid-template-columns: 36px minmax(0, 1fr) 36px;
              gap: 6px;
            }

            .curved-arrow-btn {
              width: 36px;
              height: 36px;
            }

            :global(.curved-book-card) {
              width: 175px;
              height: 215px;
            }
          }
        `}</style>
      </main>
    </PageTransition>
  );
}
