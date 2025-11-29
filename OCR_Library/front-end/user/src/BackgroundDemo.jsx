import React, { useState } from 'react';
import AnimatedLibraryBackground from './components/AnimatedLibraryBackground';
import './App.css';

/**
 * Demo App for Animated Library Background
 * 
 * Test the background with different themes and settings
 */

function BackgroundDemo() {
  const [theme, setTheme] = useState('light');
  const [opacity, setOpacity] = useState(0.03);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  const handleOpacityChange = (e) => {
    const newOpacity = parseFloat(e.target.value);
    setOpacity(newOpacity);
    
    // Update CSS variable
    document.documentElement.style.setProperty('--book-opacity', newOpacity);
  };

  return (
    <>
      <AnimatedLibraryBackground />
      
      <div style={styles.container}>
        <div style={styles.card}>
          <h1 style={styles.title}>📚 Animated Library Background</h1>
          <p style={styles.subtitle}>
            Subtle, modern, và không gây rối mắt - hoàn hảo cho ứng dụng quản lý sách
          </p>

          <div style={styles.controls}>
            <h3>🎨 Controls</h3>
            
            <button onClick={toggleTheme} style={styles.button}>
              {theme === 'light' ? '🌙' : '☀️'} 
              {theme === 'light' ? ' Dark Mode' : ' Light Mode'}
            </button>

            <label style={styles.label}>
              Book Opacity: {opacity.toFixed(2)}
              <input 
                type="range" 
                min="0.01" 
                max="0.1" 
                step="0.01"
                value={opacity}
                onChange={handleOpacityChange}
                style={styles.slider}
              />
            </label>
          </div>

          <div style={styles.features}>
            <h3>✨ Features</h3>
            <ul>
              <li>✅ Gradient mint green → white</li>
              <li>✅ 5 floating book icons (SVG)</li>
              <li>✅ 3 abstract blob shapes</li>
              <li>✅ 6 tiny particles</li>
              <li>✅ 3 wave lines</li>
              <li>✅ 2 ambient glow effects</li>
              <li>✅ Dark mode support</li>
              <li>✅ Performance optimized</li>
            </ul>
          </div>
        </div>

        <div style={styles.infoGrid}>
          <div style={styles.infoCard}>
            <h4>🎯 Opacity</h4>
            <p>3-5% (cực nhẹ)</p>
          </div>
          <div style={styles.infoCard}>
            <h4>⏱️ Duration</h4>
            <p>15-32s per cycle</p>
          </div>
          <div style={styles.infoCard}>
            <h4>📱 Responsive</h4>
            <p>Mobile optimized</p>
          </div>
          <div style={styles.infoCard}>
            <h4>♿ A11y</h4>
            <p>Reduced motion</p>
          </div>
        </div>
      </div>
    </>
  );
}

const styles = {
  container: {
    position: 'relative',
    zIndex: 1,
    maxWidth: '900px',
    margin: '0 auto',
    padding: '60px 20px',
  },
  card: {
    background: 'rgba(255, 255, 255, 0.9)',
    backdropFilter: 'blur(10px)',
    padding: '40px',
    borderRadius: '16px',
    marginBottom: '30px',
    boxShadow: '0 4px 20px rgba(5, 150, 105, 0.15)',
  },
  title: {
    color: '#047857',
    marginBottom: '10px',
    fontSize: '2.5rem',
  },
  subtitle: {
    color: '#6b7280',
    marginBottom: '30px',
    fontSize: '1.1rem',
  },
  controls: {
    marginBottom: '30px',
    padding: '20px',
    background: 'rgba(236, 253, 245, 0.5)',
    borderRadius: '12px',
  },
  button: {
    width: '100%',
    padding: '12px 24px',
    marginBottom: '15px',
    border: 'none',
    borderRadius: '8px',
    background: 'linear-gradient(135deg, #059669 0%, #047857 100%)',
    color: 'white',
    fontSize: '1rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'transform 0.2s',
  },
  label: {
    display: 'block',
    marginBottom: '10px',
    color: '#374151',
    fontWeight: '500',
  },
  slider: {
    width: '100%',
    marginTop: '8px',
  },
  features: {
    padding: '20px',
    background: 'rgba(209, 250, 229, 0.3)',
    borderRadius: '12px',
  },
  infoGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '20px',
  },
  infoCard: {
    background: 'rgba(255, 255, 255, 0.9)',
    backdropFilter: 'blur(10px)',
    padding: '20px',
    borderRadius: '12px',
    textAlign: 'center',
    boxShadow: '0 2px 8px rgba(5, 150, 105, 0.1)',
  },
};

export default BackgroundDemo;
