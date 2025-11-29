import React from 'react';
import './animated-dark-library-bg.css';

/**
 * Animated Dark Library Background Component
 * Modern Hacker-Library Vibe for Dark Mode
 * Deep Green → Dark Teal Theme with Neon Accents
 * 
 * Features:
 * - 6 glowing book icons (line-art, 5-8% opacity)
 * - 4 breathing blobs (teal/cyan glow)
 * - 8 floating neon particles
 * - 4 subtle grid lines (matrix-like)
 * - 3 ambient glow spots
 * - 3 scan lines (hacker vibe)
 * - 8 twinkling stars
 * 
 * Performance: 60fps, <5% CPU, GPU-accelerated
 * Accessibility: Respects prefers-reduced-motion
 */

const AnimatedDarkLibraryBackground = () => {
  return (
    <div className="animated-dark-library-bg" aria-hidden="true">
      
      {/* SVG Gradient Definitions */}
      <svg width="0" height="0" style={{ position: 'absolute' }}>
        <defs>
          <linearGradient id="neonGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: '#50F0B5', stopOpacity: 1 }} />
            <stop offset="50%" style={{ stopColor: '#22d3ee', stopOpacity: 0.8 }} />
            <stop offset="100%" style={{ stopColor: '#06b6d4', stopOpacity: 0.6 }} />
          </linearGradient>
        </defs>
      </svg>

      {/* Glowing Book Icons (6) */}
      <div className="dark-floating-book dark-book-1">
        <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          {/* Closed book with bookmark */}
          <rect x="25" y="20" width="50" height="60" rx="2" />
          <line x1="30" y1="20" x2="30" y2="80" />
          <line x1="35" y1="20" x2="35" y2="80" />
          <line x1="50" y1="15" x2="50" y2="35" strokeWidth="1.2" />
          <line x1="30" y1="40" x2="65" y2="40" strokeWidth="0.6" opacity="0.5" />
          <line x1="30" y1="50" x2="65" y2="50" strokeWidth="0.6" opacity="0.5" />
          <line x1="30" y1="60" x2="60" y2="60" strokeWidth="0.6" opacity="0.5" />
        </svg>
      </div>

      <div className="dark-floating-book dark-book-2">
        <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          {/* Open book */}
          <path d="M 20 30 Q 20 25, 25 25 L 47 25 Q 50 25, 50 28 L 50 75 Q 50 72, 47 72 L 25 72 Q 20 72, 20 67 Z" />
          <path d="M 80 30 Q 80 25, 75 25 L 53 25 Q 50 25, 50 28 L 50 75 Q 50 72, 53 72 L 75 72 Q 80 72, 80 67 Z" />
          <line x1="50" y1="25" x2="50" y2="75" strokeWidth="1" />
          {/* Pages */}
          <line x1="25" y1="35" x2="45" y2="35" strokeWidth="0.5" opacity="0.4" />
          <line x1="25" y1="45" x2="45" y2="45" strokeWidth="0.5" opacity="0.4" />
          <line x1="25" y1="55" x2="42" y2="55" strokeWidth="0.5" opacity="0.4" />
          <line x1="55" y1="35" x2="75" y2="35" strokeWidth="0.5" opacity="0.4" />
          <line x1="55" y1="45" x2="75" y2="45" strokeWidth="0.5" opacity="0.4" />
          <line x1="58" y1="55" x2="75" y2="55" strokeWidth="0.5" opacity="0.4" />
        </svg>
      </div>

      <div className="dark-floating-book dark-book-3">
        <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          {/* Stack of books */}
          <rect x="20" y="50" width="60" height="15" rx="1" />
          <rect x="25" y="35" width="50" height="15" rx="1" />
          <rect x="30" y="20" width="40" height="15" rx="1" />
          <line x1="25" y1="50" x2="25" y2="65" />
          <line x1="30" y1="35" x2="30" y2="50" />
          <line x1="35" y1="20" x2="35" y2="35" />
        </svg>
      </div>

      <div className="dark-floating-book dark-book-4">
        <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          {/* Book with geometric pattern */}
          <rect x="30" y="20" width="40" height="60" rx="2" />
          <line x1="35" y1="20" x2="35" y2="80" />
          <circle cx="50" cy="45" r="15" opacity="0.6" />
          <line x1="50" y1="30" x2="50" y2="60" opacity="0.6" />
          <line x1="35" y1="45" x2="65" y2="45" opacity="0.6" />
          <rect x="42" y="65" width="16" height="10" opacity="0.5" />
        </svg>
      </div>

      <div className="dark-floating-book dark-book-5">
        <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          {/* Library symbol */}
          <circle cx="50" cy="50" r="30" />
          <line x1="35" y1="50" x2="65" y2="50" strokeWidth="1.2" />
          <line x1="50" y1="35" x2="50" y2="65" strokeWidth="1.2" />
          <rect x="40" y="40" width="20" height="20" opacity="0.4" />
          <polyline points="30,30 50,20 70,30" opacity="0.6" />
        </svg>
      </div>

      <div className="dark-floating-book dark-book-6">
        <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          {/* Minimalist book */}
          <rect x="28" y="25" width="44" height="50" rx="3" />
          <line x1="33" y1="25" x2="33" y2="75" />
          <line x1="38" y1="25" x2="38" y2="75" strokeWidth="0.5" opacity="0.5" />
          <line x1="35" y1="40" x2="65" y2="40" strokeWidth="0.5" opacity="0.4" />
          <line x1="35" y1="50" x2="65" y2="50" strokeWidth="0.5" opacity="0.4" />
          <line x1="35" y1="60" x2="62" y2="60" strokeWidth="0.5" opacity="0.4" />
          <circle cx="55" cy="35" r="3" opacity="0.6" />
        </svg>
      </div>

      {/* Breathing Blobs (4) */}
      <div className="dark-blob dark-blob-1"></div>
      <div className="dark-blob dark-blob-2"></div>
      <div className="dark-blob dark-blob-3"></div>
      <div className="dark-blob dark-blob-4"></div>

      {/* Neon Particles (8) - Mix of Teal & Cyan */}
      <div className="dark-particle dark-particle-teal dark-particle-1"></div>
      <div className="dark-particle dark-particle-cyan dark-particle-2"></div>
      <div className="dark-particle dark-particle-teal dark-particle-3"></div>
      <div className="dark-particle dark-particle-cyan dark-particle-4"></div>
      <div className="dark-particle dark-particle-teal dark-particle-5"></div>
      <div className="dark-particle dark-particle-cyan dark-particle-6"></div>
      <div className="dark-particle dark-particle-teal dark-particle-7"></div>
      <div className="dark-particle dark-particle-cyan dark-particle-8"></div>

      {/* Grid Lines (4) - Matrix-like */}
      <div className="dark-grid-line dark-grid-vertical dark-grid-v1"></div>
      <div className="dark-grid-line dark-grid-vertical dark-grid-v2"></div>
      <div className="dark-grid-line dark-grid-horizontal dark-grid-h1"></div>
      <div className="dark-grid-line dark-grid-horizontal dark-grid-h2"></div>

      {/* Ambient Glow Spots (3) */}
      <div className="dark-ambient-glow dark-glow-1"></div>
      <div className="dark-ambient-glow dark-glow-2"></div>
      <div className="dark-ambient-glow dark-glow-3"></div>

      {/* Scan Lines (3) - Hacker Vibe */}
      <div className="dark-scanline dark-scanline-1"></div>
      <div className="dark-scanline dark-scanline-2"></div>
      <div className="dark-scanline dark-scanline-3"></div>

      {/* Twinkling Stars (8) */}
      <div className="dark-star dark-star-1"></div>
      <div className="dark-star dark-star-2"></div>
      <div className="dark-star dark-star-3"></div>
      <div className="dark-star dark-star-4"></div>
      <div className="dark-star dark-star-5"></div>
      <div className="dark-star dark-star-6"></div>
      <div className="dark-star dark-star-7"></div>
      <div className="dark-star dark-star-8"></div>
      
    </div>
  );
};

export default AnimatedDarkLibraryBackground;
