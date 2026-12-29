'use client';

import { useState } from 'react';
import Image from 'next/image';
import Header from '../components/header.jsx';
import PageTransition from '../components/PageTransition';
import { motion } from 'framer-motion';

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

const contactLinks = [
  {
    name: 'Email',
    href: 'mailto:jeffrey.diperna@gmail.com',
    icon: '/Gmail_icon_(2026).svg.webp',
    description: 'Get in touch directly',
    type: 'Primary',
  },
  {
    name: 'GitHub',
    href: 'https://github.com/JeffreyDiPerna',
    icon: '/Github.svg',
    description: 'View my repositories',
    type: 'Portfolio',
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/jeffrey-di-perna-39ab101a3/',
    icon: '/linkedin.webp',
    description: 'Connect professionally',
    type: 'Network',
  },
  {
    name: 'Resume',
    href: '/resume.pdf',
    icon: '/resume.png',
    description: 'Download my CV',
    type: 'Document',
  },
];

export default function ContactPage() {
  const [hoveredIndex, setHoveredIndex] = useState(null);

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
          {/* Correspondence Header Split */}
          <motion.section variants={revealUp} className="correspondence-split">
            <div>
              <h1
                style={{
                  fontSize: 'clamp(2.8rem, 6vw, 4.35rem)',
                  fontWeight: 600,
                }}
              >
                Let&apos;s Connect
              </h1>
            </div>

            <div>
              <p
                style={{
                  fontSize: '1.12rem',
                  color: 'var(--espresso-soft)',
                  maxWidth: '58ch',
                  lineHeight: 1.78,
                }}
              >
                I&apos;m always excited to discuss new opportunities, collaborate on innovative projects,
                or simply chat about technology and AI. Reach out through any of the channels below!
              </p>
            </div>
          </motion.section>

          <motion.div
            variants={revealUp}
            className="bookshop-double-rule"
            style={{ margin: 'clamp(36px, 5vw, 56px) 0 clamp(32px, 4vw, 48px)' }}
          />

          {/* 4-Column Hanging Bookmark Cards */}
          <motion.div variants={staggerContainer} className="bookmark-grid">
            {contactLinks.map((link, index) => {
              const isHovered = hoveredIndex === index;
              const isMail = link.href.startsWith('mailto:');
              return (
                <motion.a
                  key={link.name}
                  href={link.href}
                  target={isMail ? undefined : '_blank'}
                  rel={isMail ? undefined : 'noopener noreferrer'}
                  variants={revealUp}
                  whileHover={{ y: -8, rotateZ: -1 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  className="bookmark-card page-edge-stack"
                  style={{
                    backgroundColor: isHovered
                      ? 'var(--parchment-raised)'
                      : 'var(--parchment)',
                  }}
                >
                  {/* Bookmark eyelet & Oxblood cord */}
                  <span className="bookmark-cord" aria-hidden="true" />
                  <span className="bookmark-eyelet" aria-hidden="true" />

                  <div className="bookmark-card-top">
                    <div
                      className="bookmark-icon-box"
                      style={{
                        borderColor: isHovered
                          ? 'var(--oxblood-border)'
                          : 'var(--espresso-rule)',
                        backgroundColor: isHovered
                          ? 'var(--oxblood-tint)'
                          : 'var(--espresso-faint)',
                      }}
                    >
                      <Image
                        src={link.icon}
                        alt={`${link.name} logo`}
                        width={32}
                        height={32}
                        style={{ objectFit: 'contain' }}
                      />
                    </div>

                    <span className="ink-stamp">{link.type}</span>
                  </div>

                  <div style={{ marginTop: '34px' }}>
                    <h3
                      style={{
                        fontSize: '1.5rem',
                        fontWeight: 600,
                        color: isHovered ? 'var(--oxblood)' : 'var(--espresso)',
                        marginBottom: '6px',
                        transition: 'color 0.2s ease',
                      }}
                    >
                      {link.name}
                    </h3>
                    <p
                      style={{
                        fontSize: '0.95rem',
                        color: 'var(--espresso-soft)',
                      }}
                    >
                      {link.description}
                    </p>
                  </div>

                  {/* Receipt / Bookmark bottom rule */}
                  <div className="bookmark-footer-rule" aria-hidden="true" />
                </motion.a>
              );
            })}
          </motion.div>
        </motion.div>

        <style jsx>{`
          :global(.correspondence-split) {
            display: grid;
            grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.35fr);
            gap: clamp(24px, 5vw, 64px);
            align-items: start;
          }

          :global(.bookmark-grid) {
            display: grid;
            grid-template-columns: repeat(4, minmax(0, 1fr));
            gap: 24px;
            padding-top: 16px;
          }

          :global(.bookmark-card) {
            position: relative;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            padding: 38px 22px 28px;
            border: 1.5px solid var(--espresso);
            border-radius: var(--radius-sharp);
            transition: background-color 0.2s ease;
          }

          .bookmark-cord {
            position: absolute;
            top: -18px;
            left: 50%;
            transform: translateX(-50%);
            width: 3px;
            height: 22px;
            background-color: var(--oxblood);
          }

          .bookmark-eyelet {
            position: absolute;
            top: 12px;
            left: 50%;
            transform: translateX(-50%);
            width: 11px;
            height: 11px;
            border-radius: 50%;
            background-color: var(--parchment);
            border: 1.5px solid var(--espresso);
          }

          .bookmark-card-top {
            display: flex;
            align-items: flex-start;
            justify-content: space-between;
            gap: 12px;
          }

          .bookmark-icon-box {
            width: 50px;
            height: 50px;
            display: flex;
            align-items: center;
            justify-content: center;
            border: 1px solid var(--espresso-rule);
            border-radius: var(--radius-sharp);
            transition: border-color 0.2s ease, background-color 0.2s ease;
          }

          .bookmark-footer-rule {
            margin-top: 24px;
            height: 4px;
            border-top: 1px dashed var(--espresso-rule);
            border-bottom: 1px solid var(--oxblood-border);
          }

          @media (max-width: 960px) {
            :global(.correspondence-split) {
              grid-template-columns: 1fr;
            }

            :global(.bookmark-grid) {
              grid-template-columns: repeat(2, minmax(0, 1fr));
              gap: 32px 20px;
            }
          }

          @media (max-width: 560px) {
            :global(.bookmark-grid) {
              grid-template-columns: 1fr;
              gap: 28px;
            }
          }
        `}</style>
      </main>
    </PageTransition>
  );
}
