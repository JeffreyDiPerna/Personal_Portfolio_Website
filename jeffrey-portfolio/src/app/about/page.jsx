'use client';

import { useState, useRef } from 'react';
import Link from 'next/link';
import Header from '../components/header.jsx';
import PageTransition from '../components/PageTransition';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.08,
    },
  },
};

const revealUp = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

const skillCategories = [
  {
    title: 'Languages',
    skills: ['Python', 'C/C++', 'Java', 'JavaScript', 'HTML/CSS', 'Assembly', 'MATLAB'],
  },
  {
    title: 'Libraries & Frameworks',
    skills: ['NumPy', 'Pandas', 'Scikit-learn', 'TensorFlow', 'PyTorch', 'Matplotlib', 'Hugging Face', 'React.js', 'Next.js'],
  },
  {
    title: 'Backend & Tools',
    skills: ['Flask', 'Qt', 'Git', 'Docker', 'Linux', 'MongoDB', 'REST APIs', 'SQL', 'Jupyter'],
  },
  {
    title: 'Specializations',
    skills: ['Machine Learning', 'Deep Learning', 'Computer Vision', 'NLP', 'Full-Stack Dev', 'AI/ML Engineering', 'Data Analysis'],
  },
];

export default function AboutPage() {
  const [activeCategory, setActiveCategory] = useState(null);
  const bookRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: bookRef,
    offset: ['start end', 'end start'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
  });
  const bookRotateX = useTransform(smoothProgress, [0, 0.45, 1], [10, 0, -6]);
  const bookScale = useTransform(smoothProgress, [0, 0.45, 1], [0.97, 1, 0.985]);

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
          {/* Title-Page Split */}
          <motion.section variants={revealUp} className="about-title-split">
            <div>
              <h1
                style={{
                  fontSize: 'clamp(2.8rem, 6vw, 4.35rem)',
                  fontWeight: 600,
                }}
              >
                About Me
              </h1>
            </div>
            <div>
              <p
                style={{
                  fontSize: '1.12rem',
                  lineHeight: 1.75,
                  color: 'var(--espresso-soft)',
                  maxWidth: '58ch',
                }}
              >
                I&apos;m a Computer Engineering student at Queen&apos;s University passionate about building
                intelligent solutions that combine machine learning, software engineering, and financial technology.
                I thrive at the intersection of innovation and practical implementation.
              </p>
            </div>
          </motion.section>

          <motion.div
            variants={revealUp}
            className="bookshop-double-rule"
            style={{ margin: 'clamp(32px, 5vw, 48px) 0' }}
          />

          {/* Scroll-Driven 3D Open Hardcover Book: Education & Passion */}
          <div ref={bookRef} style={{ perspective: '1200px' }}>
            <motion.section
              style={{ rotateX: bookRotateX, scale: bookScale }}
              className="about-book-binding"
            >
              <span className="about-book-ribbon" aria-hidden="true" />

              <div className="about-open-book">
                <div className="about-spread-page about-spread-left bookplate-corners">
                  <h3 className="about-spread-heading">Education</h3>
                  <p className="about-spread-copy">
                    Computer Engineering at Queen&apos;s University, focusing on AI, Machine Learning,
                    and Full-Stack Development with practical experience in real-world projects.
                  </p>
                </div>

                <div className="about-spread-page about-spread-right bookplate-corners">
                  <h3 className="about-spread-heading">Passion</h3>
                  <p className="about-spread-copy">
                    Driven by the intersection of AI and fintech. I build intelligent systems that solve
                    real-world problems and create meaningful impact through technology.
                  </p>
                </div>
              </div>
            </motion.section>
          </div>

          {/* 3D Card-Catalog Drawer Grid: Technical Expertise */}
          <motion.section variants={revealUp} style={{ marginTop: 'clamp(48px, 6vw, 68px)' }}>
            <div
              style={{
                borderBottom: '2px solid var(--espresso)',
                paddingBottom: '14px',
                marginBottom: '28px',
              }}
            >
              <h2
                style={{
                  fontSize: 'clamp(1.9rem, 3.5vw, 2.55rem)',
                  fontWeight: 600,
                }}
              >
                Technical Expertise
              </h2>
            </div>

            <motion.div variants={staggerContainer} className="about-drawer-grid">
              {skillCategories.map((category, index) => {
                const isHighlighted = activeCategory === index;
                return (
                  <motion.div
                    key={category.title}
                    variants={revealUp}
                    whileHover={{ y: -6, rotateX: 2, rotateY: index % 2 === 0 ? 1.5 : -1.5 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 26 }}
                    onMouseEnter={() => setActiveCategory(index)}
                    onMouseLeave={() => setActiveCategory(null)}
                    className={`about-drawer-card ${isHighlighted ? 'is-highlighted' : ''}`}
                  >
                    <span className="drawer-pull-handle" aria-hidden="true" />

                    <h3
                      style={{
                        fontSize: '1.3rem',
                        fontWeight: 600,
                        marginBottom: '16px',
                        color: isHighlighted ? 'var(--oxblood)' : 'var(--espresso)',
                        transition: 'color 0.2s ease',
                      }}
                    >
                      {category.title}
                    </h3>

                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: '8px',
                      }}
                    >
                      {category.skills.map((skill) => (
                        <span
                          key={skill}
                          style={{
                            padding: '6px 12px',
                            borderRadius: 'var(--radius-sharp)',
                            backgroundColor: isHighlighted
                              ? 'var(--oxblood-tint)'
                              : 'var(--espresso-faint)',
                            color: isHighlighted ? 'var(--oxblood)' : 'var(--espresso)',
                            fontSize: '0.86rem',
                            fontWeight: 500,
                            lineHeight: 1.35,
                            border: `1px solid ${
                              isHighlighted ? 'var(--oxblood-border)' : 'var(--espresso-rule)'
                            }`,
                            transition: 'all 0.2s ease',
                          }}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </motion.section>

          {/* Colophon CTA */}
          <motion.section
            variants={revealUp}
            className="about-colophon-cta page-edge-stack bookplate-corners"
            style={{ marginTop: 'clamp(48px, 6vw, 68px)' }}
          >
            <div>
              <h3
                style={{
                  fontSize: 'clamp(1.55rem, 3vw, 2.05rem)',
                  fontWeight: 600,
                  marginBottom: '8px',
                  color: 'var(--espresso)',
                }}
              >
                Interested in collaborating?
              </h3>
              <p style={{ color: 'var(--espresso-soft)', fontSize: '1.04rem', lineHeight: 1.6 }}>
                Let&apos;s build something amazing together!
              </p>
            </div>

            <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
              <Link href="/contact" className="about-colophon-btn">
                Get in Touch
              </Link>
            </motion.div>
          </motion.section>
        </motion.div>

        <style jsx>{`
          :global(.about-title-split) {
            display: grid;
            grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.35fr);
            gap: clamp(24px, 5vw, 56px);
            align-items: baseline;
          }

          :global(.about-book-binding) {
            position: relative;
            padding: 10px 10px 14px;
            background-color: var(--espresso);
            border-radius: 3px;
            box-shadow: 0 18px 34px -14px rgba(30, 24, 20, 0.38);
            transform-style: preserve-3d;
          }

          .about-book-ribbon {
            position: absolute;
            top: 4px;
            left: 50%;
            transform: translateX(-50%);
            width: 14px;
            height: 36px;
            background-color: var(--oxblood);
            z-index: 4;
            clip-path: polygon(0 0, 100% 0, 100% 100%, 50% 76%, 0 100%);
            pointer-events: none;
          }

          .about-open-book {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            background-color: var(--parchment);
            border: 1px solid var(--espresso-rule);
            box-shadow:
              0 3px 0 0 var(--parchment),
              0 4px 0 0 var(--espresso-rule),
              0 7px 0 0 var(--parchment);
          }

          .about-spread-page {
            padding: clamp(28px, 4vw, 40px);
          }

          .about-spread-left {
            background-image: linear-gradient(
              to left,
              rgba(30, 24, 20, 0.08) 0%,
              transparent 28px
            );
          }

          .about-spread-right {
            border-left: 1px solid var(--espresso-rule);
            background-image: linear-gradient(
              to right,
              rgba(30, 24, 20, 0.09) 0%,
              transparent 28px
            );
          }

          .about-spread-heading {
            font-size: 1.55rem;
            font-weight: 600;
            margin-bottom: 14px;
            color: var(--oxblood);
          }

          .about-spread-copy {
            color: var(--espresso-soft);
            font-size: 1.02rem;
            line-height: 1.72;
          }

          :global(.about-drawer-grid) {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 24px;
            perspective: 1100px;
          }

          :global(.about-drawer-card) {
            position: relative;
            padding: 32px 26px 28px;
            background-color: var(--parchment-raised);
            border: 1.5px solid var(--espresso);
            border-radius: var(--radius-sharp);
            box-shadow:
              0 5px 0 0 var(--parchment),
              0 6px 0 0 var(--espresso);
            transition: background-color 0.2s ease, box-shadow 0.2s ease;
          }

          :global(.about-drawer-card.is-highlighted) {
            box-shadow:
              0 8px 0 0 var(--parchment),
              0 9px 0 0 var(--oxblood);
          }

          .drawer-pull-handle {
            position: absolute;
            top: 10px;
            right: 18px;
            width: 34px;
            height: 8px;
            border: 1.5px solid var(--espresso);
            border-top: none;
            border-radius: 0 0 3px 3px;
            background-color: var(--oxblood-tint);
            pointer-events: none;
          }

          :global(.about-colophon-cta) {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 24px;
            padding: clamp(28px, 4vw, 40px);
            background-color: var(--parchment-raised);
            border: 1.5px solid var(--espresso);
            border-radius: var(--radius-sharp);
          }

          :global(.about-colophon-btn) {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            padding: 13px 28px;
            background-color: var(--oxblood);
            color: var(--parchment);
            font-family: var(--font-display-family);
            font-weight: 600;
            font-size: 1rem;
            border-radius: var(--radius-sharp);
            white-space: nowrap;
            transition: background-color 0.2s ease;
          }

          :global(.about-colophon-btn:hover) {
            background-color: var(--espresso);
          }

          @media (max-width: 820px) {
            :global(.about-title-split),
            .about-open-book,
            :global(.about-drawer-grid) {
              grid-template-columns: 1fr;
            }

            .about-book-ribbon {
              display: none;
            }

            .about-spread-left {
              background-image: none;
            }

            .about-spread-right {
              border-left: none;
              border-top: 1px solid var(--espresso-rule);
              background-image: none;
            }

            :global(.about-colophon-cta) {
              flex-direction: column;
              align-items: flex-start;
            }
          }
        `}</style>
      </main>
    </PageTransition>
  );
}
