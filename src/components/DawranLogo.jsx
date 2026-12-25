import React from 'react';

export default function DawranLogo({ className = '', dark = false }) {
  return (
    <img
      src={dark ? '/images/dawran-logo-white.png' : '/images/dawran-logo-black.png'}
      alt="DAWRAN"
      className={`h-4 sm:h-5 w-auto object-contain select-none ${className}`}
    />
  );
}
