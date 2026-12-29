'use client';

import { useRef } from 'react';
import Image from 'next/image';
import Header from '../components/header.jsx';
import PageTransition from '../components/PageTransition';
import { motion, useScroll, useSpring } from 'framer-motion';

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

const experiences = [
  {
    title: 'Enterprise Portfolio Business Analyst Intern',
    company: 'Geotab',
    date: 'Sep 2026 - Present',
    location: 'Oakville, ON',
    icon: '/geotab_logo.jpeg',
    type: 'AI/ML/Data',
    points: [
      'Reduced projected AI request costs by 48% and increased model intelligence 15% by engineering an LLM routing plugin that dynamically selected cost-efficient models based on task requirements',
      'Reduced editor-to-terminal switching by an estimated 50% by building a VS Code extension that integrated OpenCode Sessions and conversational AI into developer workflows',
      'Automated enterprise portfolio management workflows through reusable Claude Code skills, reducing recurring operational effort by 32%',
      'Reduced reliance on third-party SaaS platforms by designing an in-house solution to replace Workato',
    ],
  },
  {
    title: 'AI Co-op',
    company: '4AG Robotics',
    date: 'May-2026 – Aug-2026',
    location: 'Salmon Arm, BC',
    icon: '/4ag_robotics_logo.jpeg',
    type: 'AI/ML',
    points: [
      'Trained an object detection and classification model on approximately 2,000 images using transfer learning, achieving over 97% classification accuracy for a robotic mushroom-harvesting system',
      'Enhanced an internal annotation tool using Python and Qt, increasing labeling speed by 31% and accelerating supervised learning dataset preparation',
      'Managed and quality-checked annotated datasets using Roboflow, improving label consistency and reducing storage credit usage by 17% by migrating data to local hard drives',
      'Prepared real-mushroom measurement data used to create representative test objects, enabling realistic performance testing',
    ],
  },
  {
    title: 'Machine Learning Engineer',
    company: 'QMIND',
    date: 'Sep 2024 – April 2026',
    location: 'Kingston, ON',
    icon: '/qmind.ico',
    type: 'AI/ML',
    points: [
      'Building RAG-driven instruction generation; piloted with 50+ patients in clinical use.',
      'Enabled clinician self-serve uploads and QR code delivery for scalable access.',
      'Synthesized generative AI responses with scientific literature and patient medical data to ensure optimal patient guidance, achieving 89% accuracy with physician recommendations',
    ],
  },
  {
    title: 'Software Developer',
    company: 'Engineering Society',
    date: 'Sept 2025 – April 2026',
    location: 'Kingston, ON',
    icon: '/ENGSOC.webp',
    type: 'Backend/AI/ML',
    points: [
      'Improved interview callback rates by 30% by building an AI-powered service that analyzes resume structure, content, and keywords against targeted job postings using Python and Gemini API',
      'Reduced resume-editing time by 35 minutes per user by automating personalized recommendations for skills, keywords, and content improvements',
      'Improved applicant tracking system alignment by applying natural language processing to identify gaps between resumes and job requirements, measured by stronger keyword and skill coverage',
    ],
  },
  {
    title: 'External Relations Coordinator',
    company: 'QMIND',
    date: 'June 2025 – April 2026',
    location: 'Kingston, ON',
    icon: '/qmind.ico',
    type: 'Leadership',
    points: [
      "Expanded QMIND's external network by 25%.",
      'Built relationships with alumni, mentors, and industry stakeholders.',
    ],
  },
  {
    title: 'Systems Administrator',
    company: 'Trillium Health Partners',
    date: 'Jun 2025 – Aug 2025',
    location: 'Mississauga, ON',
    icon: '/THP.jpeg',
    type: 'Infrastructure',
    points: [
      'Built virtual data center models in Sunbird DCIM to monitor 20+ server racks in real time across multiple locations',
      'Executed hardware install/upgrade/decommission cycles to scale data centers for patient medical record storage',
      'Integrated environment sensors for temperature and voltage to improve response time for data center issues by 18%',
    ],
  },
];

export default function ExperiencesPage() {
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start center', 'end end'],
  });
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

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
          {/* Page Header */}
          <motion.div
            variants={revealUp}
            style={{
              paddingBottom: '20px',
              borderBottom: '2px solid var(--espresso)',
              marginBottom: 'clamp(32px, 5vw, 52px)',
            }}
          >
            <h1
              style={{
                fontSize: 'clamp(2.8rem, 6vw, 4.35rem)',
                fontWeight: 600,
              }}
            >
              Experience
            </h1>
          </motion.div>

          {/* 3D Scroll-Driven Stamped Library Checkout Cards */}
          <div ref={timelineRef} className="archive-timeline">
            <div className="archive-ribbon-track" aria-hidden="true">
              <motion.div className="archive-ribbon-fill" style={{ scaleY }} />
            </div>

            {experiences.map((exp, index) => (
              <motion.article
                key={`${exp.company}-${exp.title}`}
                initial={{ opacity: 0, y: 28, rotateX: 8 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                whileHover={{ y: -6, rotateX: 2, rotateY: -1 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.5, delay: index === 0 ? 0.04 : 0, ease: [0.22, 1, 0.36, 1] }}
                className="checkout-card page-edge-stack bookplate-corners"
              >
                {/* Left Column: Organization Plate */}
                <div className="checkout-meta-col">
                  <div className="checkout-org-header">
                    <div className="checkout-logo-box">
                      <Image
                        src={exp.icon}
                        alt={`${exp.company} logo`}
                        width={36}
                        height={36}
                        style={{ objectFit: 'contain' }}
                      />
                    </div>
                    <p
                      style={{
                        fontFamily: 'var(--font-display-family)',
                        fontSize: '1.22rem',
                        fontWeight: 600,
                        color: 'var(--oxblood)',
                        lineHeight: 1.25,
                      }}
                    >
                      {exp.company}
                    </p>
                  </div>

                  <div className="checkout-ledger-meta">
                    <span>{exp.date}</span>
                    <span>{exp.location}</span>
                  </div>

                  <div style={{ marginTop: '14px' }}>
                    <span className="ink-stamp">{exp.type}</span>
                  </div>
                </div>

                {/* Right Column: Role & Cleanly Spaced Ledger Points */}
                <div className="checkout-body-col">
                  <h2
                    style={{
                      fontSize: 'clamp(1.35rem, 2.5vw, 1.72rem)',
                      fontWeight: 600,
                      color: 'var(--espresso)',
                      paddingBottom: '14px',
                      marginBottom: '6px',
                      borderBottom: '1.5px solid var(--espresso)',
                    }}
                  >
                    {exp.title}
                  </h2>

                  <ul
                    style={{
                      listStyle: 'none',
                      padding: 0,
                      margin: 0,
                    }}
                  >
                    {exp.points.map((point, idx) => (
                      <li
                        key={point}
                        style={{
                          display: 'flex',
                          alignItems: 'baseline',
                          gap: '12px',
                          padding: '12px 0',
                          borderBottom:
                            idx < exp.points.length - 1
                              ? '1px solid var(--espresso-rule)'
                              : 'none',
                          fontSize: '0.99rem',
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
                          }}
                        >
                          ▹
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <span className="checkout-punch-hole" aria-hidden="true" />
              </motion.article>
            ))}
          </div>
        </motion.div>

        <style jsx>{`
          .archive-timeline {
            position: relative;
            padding-left: 30px;
            perspective: 1200px;
          }

          .archive-ribbon-track {
            position: absolute;
            left: 0;
            top: 0;
            bottom: 0;
            width: 3px;
            background-color: var(--espresso-rule);
          }

          .archive-ribbon-fill {
            width: 100%;
            height: 100%;
            background-color: var(--oxblood);
            transform-origin: top;
          }

          :global(.checkout-card) {
            position: relative;
            display: grid;
            grid-template-columns: minmax(220px, 0.7fr) minmax(0, 1.55fr);
            gap: clamp(24px, 4vw, 44px);
            padding: 32px 32px 38px;
            margin-bottom: 30px;
            background-color: var(--parchment-raised);
            border: 1.5px solid var(--espresso);
            border-radius: var(--radius-sharp);
            transform-style: preserve-3d;
          }

          .checkout-meta-col {
            display: flex;
            flex-direction: column;
            align-items: flex-start;
          }

          .checkout-org-header {
            display: flex;
            align-items: center;
            gap: 14px;
          }

          .checkout-logo-box {
            flex-shrink: 0;
            width: 50px;
            height: 50px;
            display: flex;
            align-items: center;
            justify-content: center;
            background-color: var(--parchment);
            border: 1px solid var(--espresso-rule);
            border-radius: var(--radius-sharp);
          }

          .checkout-ledger-meta {
            width: 100%;
            margin-top: 16px;
            padding-top: 12px;
            border-top: 1px solid var(--espresso-rule);
            display: flex;
            flex-direction: column;
            gap: 4px;
            font-size: 0.92rem;
            line-height: 1.5;
            color: var(--espresso-muted);
            font-weight: 500;
          }

          .checkout-punch-hole {
            position: absolute;
            bottom: 12px;
            left: 50%;
            transform: translateX(-50%);
            width: 12px;
            height: 12px;
            border-radius: 50%;
            background-color: var(--parchment);
            border: 1.5px solid var(--espresso-rule);
            pointer-events: none;
          }

          @media (max-width: 820px) {
            .archive-timeline {
              padding-left: 18px;
            }

            :global(.checkout-card) {
              grid-template-columns: 1fr;
              padding: 24px 20px 34px;
            }
          }
        `}</style>
      </main>
    </PageTransition>
  );
}
