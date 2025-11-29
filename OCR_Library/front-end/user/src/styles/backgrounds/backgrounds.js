// Export all background components and utilities
import AnimatedDarkLibraryBackground from './AnimatedDarkLibraryBackground';

// Import CSS file
import './animated-dark-library-bg.css';

export {
  AnimatedDarkLibraryBackground
};

export default AnimatedDarkLibraryBackground;

/**
 * USAGE EXAMPLE - Dark Mode Background:
 * 
 * 1. Import in your App.jsx or dark mode pages:
 *    import { AnimatedDarkLibraryBackground } from './styles/backgrounds/backgrounds';
 * 
 * 2. Add to your component:
 *    <AnimatedDarkLibraryBackground />
 * 
 * 3. Conditional dark mode usage:
 *    {isDarkMode && <AnimatedDarkLibraryBackground />}
 */
