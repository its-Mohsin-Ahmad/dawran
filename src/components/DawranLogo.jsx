import React from 'react';

export default function DawranLogo({ className = '', dark = false }) {
  return (
    <img
      src={dark ? '/images/dawran-logo-white.png' : '/images/dawran-logo-black.png'}
      alt="DAWRAN"
      className={`h-11 sm:h-14 w-auto object-contain select-none ${className}`}
    />
  );
}
