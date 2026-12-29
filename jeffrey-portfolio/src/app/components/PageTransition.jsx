'use client';

import { useEffect, useState } from 'react';
import { motion, MotionConfig } from 'framer-motion';

const pageVariants = {
  hidden: {
    opacity: 0,
    y: 14,
  },
  enter: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: [0.22, 1, 0.36, 1],
    },
  },
  exit: {
    opacity: 0,
    y: -10,
    transition: {
      duration: 0.25,
      ease: [0.4, 0, 1, 1],
    },
  },
};

export default function PageTransition({ children }) {
  const [motionMode, setMotionMode] = useState('never');

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      setMotionMode('user');
    });
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <MotionConfig reducedMotion={motionMode}>
      <motion.div
        initial="hidden"
        animate="enter"
        exit="exit"
        variants={pageVariants}
        style={{ width: '100%' }}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}
