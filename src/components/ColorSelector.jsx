import React from 'react';

export default function ColorSelector({ colors = [], selectedColor, onSelect, size = 'sm' }) {
  if (!colors || colors.length === 0) return null;

  const sizeClass = size === 'lg' ? 'w-7 h-7' : 'w-4 h-4';

  return (
    <div className="flex items-center gap-2">
      {colors.map((color) => {
        const isSelected = selectedColor === color.name;
        return (
          <button
            key={color.name}
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onSelect(color.name);
            }}
            title={color.name}
            aria-label={`Select color ${color.name}`}
            className={`${sizeClass} rounded-full transition-all duration-200 flex items-center justify-center overflow-hidden ${
              isSelected
                ? 'ring-2 ring-offset-2 ring-[#080808] scale-110'
                : 'ring-1 ring-[#C9C9C9] hover:scale-105'
            }`}
            style={{ backgroundColor: color.hex }}
          >
            {color.dialHex && (
              <span
                className="w-1/2 h-1/2 rounded-full border border-black/15"
                style={{ backgroundColor: color.dialHex }}
              />
            )}
          </button>
        );
      })}
    </div>
  );
}
