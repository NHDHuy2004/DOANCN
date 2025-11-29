import React from 'react';
import './animated-library-bg.css';

/**
 * AnimatedLibraryBackground Component
 * 
 * Subtle animated background for library/book management app
 * Features:
 * - Gradient background with breathing effect
 * - Floating book icons (outline, very low opacity)
 * - Abstract blob shapes with wave motion
 * - Tiny floating particles
 * - Horizontal wave lines
 * - Ambient glow effects
 * - Dark mode support
 * - Performance optimized
 * - Respects prefers-reduced-motion
 */

const AnimatedLibraryBackground = () => {
  return (
    <div className="animated-library-bg" aria-hidden="true">
      {/* Floating Book Icons (SVG Outlines) */}
      <div className="floating-book floating-book-1">
        <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <rect x="20" y="15" width="60" height="70" rx="2" />
          <line x1="20" y1="30" x2="80" y2="30" />
          <line x1="35" y1="45" x2="65" y2="45" />
          <line x1="35" y1="55" x2="65" y2="55" />
          <line x1="35" y1="65" x2="65" y2="65" />
        </svg>
      </div>

      <div className="floating-book floating-book-2">
        <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <path d="M25,20 L25,80 L75,80 L75,25 L70,20 Z" />
          <polyline points="70,20 70,25 75,25" />
          <line x1="35" y1="40" x2="65" y2="40" />
          <line x1="35" y1="50" x2="65" y2="50" />
          <line x1="35" y1="60" x2="55" y2="60" />
        </svg>
      </div>

      <div className="floating-book floating-book-3">
        <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <rect x="22" y="18" width="56" height="64" rx="3" />
          <circle cx="50" cy="50" r="12" />
          <line x1="50" y1="38" x2="50" y2="62" />
          <line x1="38" y1="50" x2="62" y2="50" />
        </svg>
      </div>

      <div className="floating-book floating-book-4">
        <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <path d="M30,25 L30,75 L70,75 L70,25 Z M30,35 L70,35" />
          <rect x="40" y="45" width="20" height="15" />
        </svg>
      </div>

      <div className="floating-book floating-book-5">
        <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <rect x="25" y="20" width="50" height="60" rx="2" />
          <line x1="50" y1="20" x2="50" y2="80" />
          <line x1="32" y1="40" x2="43" y2="40" />
          <line x1="57" y1="40" x2="68" y2="40" />
          <line x1="32" y1="50" x2="43" y2="50" />
          <line x1="57" y1="50" x2="68" y2="50" />
        </svg>
      </div>

      {/* Abstract Blob Shapes */}
      <div className="blob-shape blob-1"></div>
      <div className="blob-shape blob-2"></div>
      <div className="blob-shape blob-3"></div>

      {/* Floating Particles */}
      <div className="particle particle-1"></div>
      <div className="particle particle-2"></div>
      <div className="particle particle-3"></div>
      <div className="particle particle-4"></div>
      <div className="particle particle-5"></div>
      <div className="particle particle-6"></div>

      {/* Wave Lines */}
      <div className="wave-line wave-line-1"></div>
      <div className="wave-line wave-line-2"></div>
      <div className="wave-line wave-line-3"></div>

      {/* Ambient Glow */}
      <div className="ambient-glow glow-1"></div>
      <div className="ambient-glow glow-2"></div>
    </div>
  );
};

export default AnimatedLibraryBackground;
