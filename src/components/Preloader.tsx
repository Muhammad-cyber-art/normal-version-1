import React, { useEffect, useState } from 'react';

export const Preloader: React.FC<{ onComplete?: () => void }> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prevProgress) => {
        if (prevProgress >= 100) {
          clearInterval(interval);
          if (onComplete) {
            setTimeout(onComplete, 100);
          }
          return 100;
        }
        return prevProgress + 1;
      });
    }, 10);

    return () => clearInterval(interval);
  }, [onComplete]);

  const containerStyles: React.CSSProperties = {
    height: 10,
    width: '40%',
    backgroundColor: '#e0e0de',
    borderRadius: 50,
    margin: 50,
  };

  const fillerStyles: React.CSSProperties = {
    height: '100%',
    width: `${progress}%`,
    backgroundColor: '#0284c7',
    borderRadius: 'inherit',
    textAlign: 'right',
    transition: 'width 0.2s ease-in-out',
  };

  return (
    <div className="loader">
      <div className="icon">
        <img
          src="/static/media/logoBax.ff407799169d901643e0292acc31db1a.svg"
          alt="TDIU TF logo"
        />
      </div>
      <div style={containerStyles}>
        <div style={fillerStyles}></div>
      </div>
    </div>
  );
};

export default Preloader;
