// ===================================
// BACKGROUND EFFECTS EXPORTS
// OCR Library Management System
// ===================================

// Main Components
export { default as AnimatedLibraryBackground } from './components/AnimatedLibraryBackground';
export { default as BackgroundSelector } from './components/BackgroundSelector';
export { BackgroundSettings, useBackgroundControl } from './components/BackgroundSelector';

// Styles (auto-imported by components, but can be imported manually if needed)
import './styles/backgrounds/animated-library-bg.css';
import './styles/backgrounds/floating-particles.css';

/**
 * Usage Examples:
 * 
 * 1. Animated Library Background (Recommended for main app)
 *    import { AnimatedLibraryBackground } from './backgrounds';
 *    <AnimatedLibraryBackground />
 * 
 * 2. Background Selector (Universal wrapper with user preference)
 *    import { BackgroundSelector } from './backgrounds';
 *    <BackgroundSelector type="animated" allowUserPreference={true} />
 * 
 * 3. Background Settings (Let user choose)
 *    import { BackgroundSettings } from './backgrounds';
 *    <BackgroundSettings />
 * 
 * 4. Manual Floating Particles (CSS only)
 *    import './styles/backgrounds/floating-particles.css';
 *    <div className="floating-particles-background">
 *      <div className="particle particle-1"></div>
 *      ...
 *    </div>
 */

