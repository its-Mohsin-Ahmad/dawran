import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export default function Breadcrumbs({ items = [] }) {
  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs uppercase tracking-[0.12em] text-[#666666] mb-6 flex-wrap">
      <Link to="/" className="hover:text-[#080808] transition-colors">
        Home
      </Link>
      {items.map((item, idx) => (
        <React.Fragment key={idx}>
          <ChevronRight className="w-3.5 h-3.5 text-[#C9C9C9]" />
          {item.to ? (
            <Link to={item.to} className="hover:text-[#080808] transition-colors">
              {item.label}
            </Link>
          ) : (
            <span className="text-[#080808] font-semibold">{item.label}</span>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
}
