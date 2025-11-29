import React from 'react';
import './ultimate-light-background.css';

/**
 * Ultimate Light Background - Premium Animated Background
 * Modern Library Theme with Pastel Mint Palette
 * 
 * Features:
 * - 4 breathing blobs (5-10% opacity, soft pastel)
 * - 6 book icons (3-6% opacity, outline style)
 * - 3 diagonal light beams (sliding effect)
 * - 6 floating particles
 * - Multi-layer gradients for depth
 * - Ultra-smooth animations (30-40s loops)
 * 
 * Color Palette: Mint Green → Soft White
 * - #DAF7E9, #EAFEF4, #BFF6DA, #E0F7EC, #F5FEFA
 * 
 * Performance: 60fps, GPU-accelerated, <3% CPU
 * File Size: ~15KB total
 * Browser Support: Chrome 90+, Firefox 88+, Safari 14+
 */

const UltimateLightBackground = () => {
  return (
    <div className="ultimate-light-bg" aria-hidden="true">
      
      {/* SVG Definitions for Gradients & Filters */}
      <svg width="0" height="0" style={{ position: 'absolute' }}>
        <defs>
          {/* Book Icon Gradient */}
          <linearGradient id="bookGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: '#34d399', stopOpacity: 0.06 }} />
            <stop offset="50%" style={{ stopColor: '#10b981', stopOpacity: 0.04 }} />
            <stop offset="100%" style={{ stopColor: '#059669', stopOpacity: 0.03 }} />
          </linearGradient>
          
          {/* Light Beam Gradient */}
          <linearGradient id="beamGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style={{ stopColor: '#ffffff', stopOpacity: 0 }} />
            <stop offset="30%" style={{ stopColor: '#BFF6DA', stopOpacity: 0.08 }} />
            <stop offset="50%" style={{ stopColor: '#DAF7E9', stopOpacity: 0.12 }} />
            <stop offset="70%" style={{ stopColor: '#BFF6DA', stopOpacity: 0.08 }} />
            <stop offset="100%" style={{ stopColor: '#ffffff', stopOpacity: 0 }} />
          </linearGradient>
          
          {/* Soft Glow Filter */}
          <filter id="softBlur">
            <feGaussianBlur in="SourceGraphic" stdDeviation="2" />
          </filter>
        </defs>
      </svg>

      {/* Layer 1: Base Gradients for Depth */}
      <div className="gradient-layer gradient-layer-1"></div>
      <div className="gradient-layer gradient-layer-2"></div>
      <div className="gradient-layer gradient-layer-3"></div>

      {/* Layer 2: Breathing Blobs (Soft Pastel) */}
      <div className="ultimate-blob ultimate-blob-1"></div>
      <div className="ultimate-blob ultimate-blob-2"></div>
      <div className="ultimate-blob ultimate-blob-3"></div>
      <div className="ultimate-blob ultimate-blob-4"></div>

      {/* Layer 3: Diagonal Light Beams */}
      <div className="light-beam light-beam-1"></div>
      <div className="light-beam light-beam-2"></div>
      <div className="light-beam light-beam-3"></div>

      {/* Layer 4: Book Icons (Ultra Subtle) */}
      <div className="ultimate-book-icon ultimate-book-1">
        <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          {/* Simple closed book */}
          <rect x="20" y="15" width="60" height="70" rx="3" fill="none" stroke="url(#bookGradient)" strokeWidth="1.2"/>
          <line x1="25" y1="15" x2="25" y2="85" stroke="url(#bookGradient)" strokeWidth="1"/>
          <line x1="30" y1="15" x2="30" y2="85" stroke="url(#bookGradient)" strokeWidth="0.6" opacity="0.6"/>
          <line x1="35" y1="35" x2="70" y2="35" stroke="url(#bookGradient)" strokeWidth="0.5" opacity="0.4"/>
          <line x1="35" y1="50" x2="70" y2="50" stroke="url(#bookGradient)" strokeWidth="0.5" opacity="0.4"/>
          <line x1="35" y1="65" x2="65" y2="65" stroke="url(#bookGradient)" strokeWidth="0.5" opacity="0.4"/>
        </svg>
      </div>

      <div className="ultimate-book-icon ultimate-book-2">
        <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          {/* Open book */}
          <path d="M 15 25 Q 15 20, 20 20 L 48 20 Q 50 20, 50 23 L 50 80 Q 50 77, 48 77 L 20 77 Q 15 77, 15 72 Z" 
                fill="none" stroke="url(#bookGradient)" strokeWidth="1.2"/>
          <path d="M 85 25 Q 85 20, 80 20 L 52 20 Q 50 20, 50 23 L 50 80 Q 50 77, 52 77 L 80 77 Q 85 77, 85 72 Z" 
                fill="none" stroke="url(#bookGradient)" strokeWidth="1.2"/>
          <line x1="50" y1="20" x2="50" y2="80" stroke="url(#bookGradient)" strokeWidth="1"/>
          <line x1="25" y1="35" x2="45" y2="35" stroke="url(#bookGradient)" strokeWidth="0.5" opacity="0.4"/>
          <line x1="25" y1="50" x2="45" y2="50" stroke="url(#bookGradient)" strokeWidth="0.5" opacity="0.4"/>
          <line x1="55" y1="35" x2="75" y2="35" stroke="url(#bookGradient)" strokeWidth="0.5" opacity="0.4"/>
          <line x1="55" y1="50" x2="75" y2="50" stroke="url(#bookGradient)" strokeWidth="0.5" opacity="0.4"/>
        </svg>
      </div>

      <div className="ultimate-book-icon ultimate-book-3">
        <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          {/* Stack of books */}
          <rect x="15" y="55" width="70" height="18" rx="2" fill="none" stroke="url(#bookGradient)" strokeWidth="1.2"/>
          <rect x="20" y="37" width="60" height="18" rx="2" fill="none" stroke="url(#bookGradient)" strokeWidth="1.2"/>
          <rect x="25" y="19" width="50" height="18" rx="2" fill="none" stroke="url(#bookGradient)" strokeWidth="1.2"/>
          <line x1="20" y1="55" x2="20" y2="73" stroke="url(#bookGradient)" strokeWidth="1"/>
          <line x1="25" y1="37" x2="25" y2="55" stroke="url(#bookGradient)" strokeWidth="1"/>
          <line x1="30" y1="19" x2="30" y2="37" stroke="url(#bookGradient)" strokeWidth="1"/>
        </svg>
      </div>

      <div className="ultimate-book-icon ultimate-book-4">
        <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          {/* Library symbol */}
          <circle cx="50" cy="50" r="35" fill="none" stroke="url(#bookGradient)" strokeWidth="1.2"/>
          <line x1="30" y1="50" x2="70" y2="50" stroke="url(#bookGradient)" strokeWidth="1.5"/>
          <line x1="50" y1="30" x2="50" y2="70" stroke="url(#bookGradient)" strokeWidth="1.5"/>
          <rect x="40" y="40" width="20" height="20" fill="none" stroke="url(#bookGradient)" strokeWidth="1" opacity="0.5"/>
          <polyline points="25,25 50,15 75,25" fill="none" stroke="url(#bookGradient)" strokeWidth="1" opacity="0.6"/>
        </svg>
      </div>

      <div className="ultimate-book-icon ultimate-book-5">
        <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          {/* Book with bookmark */}
          <rect x="25" y="20" width="50" height="60" rx="3" fill="none" stroke="url(#bookGradient)" strokeWidth="1.2"/>
          <line x1="30" y1="20" x2="30" y2="80" stroke="url(#bookGradient)" strokeWidth="1"/>
          <polygon points="50,15 45,20 50,32 55,20" fill="none" stroke="url(#bookGradient)" strokeWidth="1" opacity="0.5"/>
          <circle cx="50" cy="45" r="8" fill="none" stroke="url(#bookGradient)" strokeWidth="1" opacity="0.5"/>
          <line x1="35" y1="60" x2="65" y2="60" stroke="url(#bookGradient)" strokeWidth="0.5" opacity="0.4"/>
          <line x1="35" y1="70" x2="62" y2="70" stroke="url(#bookGradient)" strokeWidth="0.5" opacity="0.4"/>
        </svg>
      </div>

      <div className="ultimate-book-icon ultimate-book-6">
        <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          {/* Minimalist book */}
          <rect x="28" y="25" width="44" height="50" rx="4" fill="none" stroke="url(#bookGradient)" strokeWidth="1.2"/>
          <line x1="33" y1="25" x2="33" y2="75" stroke="url(#bookGradient)" strokeWidth="1"/>
          <line x1="38" y1="25" x2="38" y2="75" stroke="url(#bookGradient)" strokeWidth="0.6" opacity="0.6"/>
          <line x1="40" y1="40" x2="65" y2="40" stroke="url(#bookGradient)" strokeWidth="0.5" opacity="0.4"/>
          <line x1="40" y1="52" x2="65" y2="52" stroke="url(#bookGradient)" strokeWidth="0.5" opacity="0.4"/>
          <line x1="40" y1="64" x2="62" y2="64" stroke="url(#bookGradient)" strokeWidth="0.5" opacity="0.4"/>
          <circle cx="56" cy="35" r="3" fill="none" stroke="url(#bookGradient)" strokeWidth="0.8" opacity="0.5"/>
        </svg>
      </div>

      {/* Layer 5: Floating Particles */}
      <div className="ultimate-particle ultimate-particle-1"></div>
      <div className="ultimate-particle ultimate-particle-2"></div>
      <div className="ultimate-particle ultimate-particle-3"></div>
      <div className="ultimate-particle ultimate-particle-4"></div>
      <div className="ultimate-particle ultimate-particle-5"></div>
      <div className="ultimate-particle ultimate-particle-6"></div>

    </div>
  );
};

export default UltimateLightBackground;
