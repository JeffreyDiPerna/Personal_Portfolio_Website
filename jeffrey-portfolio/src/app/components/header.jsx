'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { usePathname } from 'next/navigation';

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Projects', href: '/projects' },
  { label: 'Experience', href: '/experiences' },
  { label: 'Contact', href: '/contact' },
];

const Header = () => {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (href) => pathname === href;

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        width: '100%',
        backgroundColor: isScrolled
          ? 'rgba(245, 240, 230, 0.96)'
          : 'rgba(245, 240, 230, 0.88)',
        backdropFilter: 'blur(10px)',
        WebkitBackdropFilter: 'blur(10px)',
        borderBottom: '1px solid var(--espresso-rule)',
        boxShadow: '0 3px 0 0 var(--parchment), 0 4px 0 0 var(--espresso-faint)',
        transition: 'background-color 0.25s ease',
      }}
    >
      <div
        style={{
          maxWidth: 'var(--max-w)',
          margin: '0 auto',
          padding: '15px clamp(20px, 4vw, 48px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '24px',
        }}
      >
        {/* Brand */}
        <Link
          href="/"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
            color: 'var(--espresso)',
            fontFamily: 'var(--font-display-family)',
            fontWeight: 700,
            fontSize: '1.22rem',
            letterSpacing: '-0.02em',
          }}
        >
          <span style={{ color: 'var(--oxblood)', fontSize: '1.05rem' }}>
            ◆
          </span>
          <span>Jeffrey</span>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="bookshop-desktop-nav"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '28px',
          }}
        >
          {navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                style={{
                  position: 'relative',
                  padding: '6px 2px',
                  fontSize: '0.94rem',
                  fontWeight: active ? 600 : 500,
                  color: active ? 'var(--oxblood)' : 'var(--espresso-soft)',
                  transition: 'color 0.2s ease',
                }}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="bookshop-nav-ribbon"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    style={{
                      position: 'absolute',
                      left: 0,
                      right: 0,
                      bottom: '-2px',
                      height: '2px',
                      backgroundColor: 'var(--oxblood)',
                    }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Resume CTA & Mobile Menu Toggle */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <motion.a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="bookshop-resume-btn"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '9px 20px',
              backgroundColor: 'var(--espresso)',
              color: 'var(--parchment)',
              fontFamily: 'var(--font-display-family)',
              fontWeight: 600,
              fontSize: '0.92rem',
              borderRadius: 'var(--radius-sharp)',
              border: '1px solid var(--espresso)',
              transition: 'background-color 0.2s ease, border-color 0.2s ease',
            }}
          >
            Resume
          </motion.a>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMobileMenuOpen}
            className="bookshop-mobile-toggle"
            style={{
              display: 'none',
              alignItems: 'center',
              justifyContent: 'center',
              width: '40px',
              height: '40px',
              backgroundColor: 'var(--parchment)',
              border: '1px solid var(--espresso-rule)',
              borderRadius: 'var(--radius-sharp)',
              color: 'var(--espresso)',
              cursor: 'pointer',
              padding: 0,
            }}
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              {isMobileMenuOpen ? (
                <path
                  d="M4 4L14 14M14 4L4 14"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="square"
                />
              ) : (
                <path
                  d="M2.5 5H15.5M2.5 9H15.5M2.5 13H15.5"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="square"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            style={{
              overflow: 'hidden',
              borderTop: '1px solid var(--espresso-rule)',
              backgroundColor: 'var(--parchment)',
            }}
          >
            <nav
              aria-label="Mobile navigation"
              style={{
                display: 'flex',
                flexDirection: 'column',
                padding: '16px 20px 24px',
                gap: '4px',
              }}
            >
              {navItems.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    style={{
                      padding: '12px 10px',
                      fontSize: '1.05rem',
                      fontWeight: active ? 700 : 500,
                      color: active ? 'var(--oxblood)' : 'var(--espresso)',
                      borderBottom: '1px solid var(--espresso-rule)',
                    }}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  marginTop: '14px',
                  padding: '12px 16px',
                  backgroundColor: 'var(--espresso)',
                  color: 'var(--parchment)',
                  fontFamily: 'var(--font-display-family)',
                  fontWeight: 600,
                  fontSize: '0.96rem',
                  textAlign: 'center',
                  borderRadius: 'var(--radius-sharp)',
                }}
              >
                Resume
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx>{`
        .bookshop-resume-btn:hover {
          background-color: var(--oxblood) !important;
          border-color: var(--oxblood) !important;
        }

        @media (max-width: 768px) {
          .bookshop-desktop-nav,
          .bookshop-resume-btn {
            display: none !important;
          }

          .bookshop-mobile-toggle {
            display: inline-flex !important;
          }
        }
      `}</style>
    </motion.header>
  );
};

export default Header;
