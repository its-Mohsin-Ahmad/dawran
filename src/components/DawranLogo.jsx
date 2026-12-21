import React from 'react';

export default function DawranLogo({ className = '', dark = false }) {
  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width="28"
        height="28"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        {/* Minimalist luxury watch silhouette */}
        <path
          d="M11 3H21L22 7H10L11 3Z"
          fill={dark ? '#F7F7F5' : '#080808'}
        />
        <path
          d="M10 25H22L21 29H11L10 25Z"
          fill={dark ? '#F7F7F5' : '#080808'}
        />
        <rect
          x="6"
          y="7"
          width="20"
          height="18"
          rx="5"
          stroke={dark ? '#F7F7F5' : '#080808'}
          strokeWidth="2.2"
          fill={dark ? '#080808' : '#F7F7F5'}
        />
        <path
          d="M16 11V16L19.5 18"
          stroke="#C6A66B"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span
        className={`font-heading text-lg font-extrabold tracking-[0.22em] uppercase ${
          dark ? 'text-[#F7F7F5]' : 'text-[#080808]'
        }`}
      >
        DAWRAN
      </span>
    </div>
  );
}
