'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('cookie-consent');
    if (!consent) {
      setIsVisible(true);
    }
  }, []);

  const handleAccept = (type: 'all' | 'necessary') => {
    localStorage.setItem('cookie-consent', type);
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          style={{
            position: 'fixed',
            bottom: 0,
            left: 0,
            right: 0,
            backgroundColor: 'var(--bg-alabaster)',
            padding: '1.5rem',
            borderTop: '1px solid rgba(0,0,0,0.1)',
            boxShadow: '0 -10px 40px rgba(0,0,0,0.05)',
            zIndex: 9999,
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <div style={{ maxWidth: '900px', width: '100%', textAlign: 'center' }}>
            <p style={{ margin: 0, fontSize: '0.95rem', color: 'var(--text-main)' }}>
              Vi bruger cookies for at sikre, at vi giver dig den bedst mulige oplevelse på vores hjemmeside, samt til statistik og markedsføring. 
              <a href="/privatlivspolitik" style={{ marginLeft: '5px', textDecoration: 'underline', color: 'var(--accent)' }}>Læs mere om vores brug af cookies og privatlivspolitik.</a>
            </p>
          </div>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
            <button 
              onClick={() => handleAccept('necessary')}
              style={{
                padding: '0.8rem 1.5rem',
                border: '1px solid var(--text-main)',
                backgroundColor: 'transparent',
                color: 'var(--text-main)',
                borderRadius: '8px',
                cursor: 'pointer',
                fontWeight: 600,
                transition: 'all 0.2s'
              }}
            >
              Kun nødvendige
            </button>
            <button 
              onClick={() => handleAccept('all')}
              style={{
                padding: '0.8rem 1.5rem',
                border: 'none',
                backgroundColor: 'var(--accent)',
                color: 'white',
                borderRadius: '8px',
                cursor: 'pointer',
                fontWeight: 600,
                transition: 'all 0.2s'
              }}
            >
              Accepter alle
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
