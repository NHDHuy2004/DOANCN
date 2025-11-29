import React from 'react';
import AnimatedLibraryBackground from './AnimatedLibraryBackground';
import '../styles/backgrounds/floating-particles.css';

/**
 * BackgroundSelector Component
 * 
 * Universal wrapper để switch giữa background types
 * Sử dụng props hoặc localStorage để lưu preference
 * 
 * @param {string} type - 'animated' | 'particles' | 'none'
 * @param {boolean} allowUserPreference - Cho phép user chọn (lưu localStorage)
 */

const BackgroundSelector = ({ 
  type = 'animated', 
  allowUserPreference = false 
}) => {
  const [bgType, setBgType] = React.useState(() => {
    if (allowUserPreference) {
      return localStorage.getItem('background-type') || type;
    }
    return type;
  });

  React.useEffect(() => {
    if (allowUserPreference) {
      localStorage.setItem('background-type', bgType);
    }
  }, [bgType, allowUserPreference]);

  // Animated Library Background
  if (bgType === 'animated') {
    return <AnimatedLibraryBackground />;
  }

  // Floating Particles Background
  if (bgType === 'particles') {
    return (
      <div className="floating-particles-background">
        {/* 12 particles */}
        <div className="particle particle-1"></div>
        <div className="particle particle-2"></div>
        <div className="particle particle-3"></div>
        <div className="particle particle-4"></div>
        <div className="particle particle-5"></div>
        <div className="particle particle-6"></div>
        <div className="particle particle-7"></div>
        <div className="particle particle-8"></div>
        <div className="particle particle-9"></div>
        <div className="particle particle-10"></div>
        <div className="particle particle-11"></div>
        <div className="particle particle-12"></div>
      </div>
    );
  }

  // No background
  return null;
};

/**
 * Hook to control background preference
 */
export const useBackgroundControl = () => {
  const [bgType, setBgTypeState] = React.useState(() => {
    return localStorage.getItem('background-type') || 'animated';
  });

  const setBgType = (type) => {
    localStorage.setItem('background-type', type);
    setBgTypeState(type);
    // Reload to apply (hoặc dùng state management)
    window.location.reload();
  };

  return { bgType, setBgType };
};

/**
 * Settings Panel Component (Optional)
 * Cho phép user chọn background
 */
export const BackgroundSettings = () => {
  const { bgType, setBgType } = useBackgroundControl();

  return (
    <div style={styles.panel}>
      <h3 style={styles.title}>Background Effect</h3>
      
      <label style={styles.option}>
        <input
          type="radio"
          name="background"
          value="animated"
          checked={bgType === 'animated'}
          onChange={(e) => setBgType(e.target.value)}
        />
        <span style={styles.label}>
          <strong>Animated Library</strong>
          <small>Modern, toàn diện (5 books + blobs + particles)</small>
        </span>
      </label>

      <label style={styles.option}>
        <input
          type="radio"
          name="background"
          value="particles"
          checked={bgType === 'particles'}
          onChange={(e) => setBgType(e.target.value)}
        />
        <span style={styles.label}>
          <strong>Floating Particles</strong>
          <small>Vintage, tối giản (12 golden/emerald particles)</small>
        </span>
      </label>

      <label style={styles.option}>
        <input
          type="radio"
          name="background"
          value="none"
          checked={bgType === 'none'}
          onChange={(e) => setBgType(e.target.value)}
        />
        <span style={styles.label}>
          <strong>None</strong>
          <small>Không hiệu ứng (performance mode)</small>
        </span>
      </label>

      <button 
        onClick={() => window.location.reload()} 
        style={styles.button}
      >
        Apply Changes
      </button>
    </div>
  );
};

const styles = {
  panel: {
    background: 'var(--bg-card, white)',
    padding: '20px',
    borderRadius: '12px',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
  },
  title: {
    marginBottom: '15px',
    color: 'var(--text-primary, #333)',
    fontSize: '1.2rem',
  },
  option: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '10px',
    padding: '12px',
    marginBottom: '10px',
    border: '1px solid var(--border-light, #e5e7eb)',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'all 0.2s',
  },
  label: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  button: {
    width: '100%',
    padding: '10px',
    marginTop: '10px',
    border: 'none',
    borderRadius: '8px',
    background: 'linear-gradient(135deg, #059669 0%, #047857 100%)',
    color: 'white',
    fontWeight: '600',
    cursor: 'pointer',
  },
};

export default BackgroundSelector;
