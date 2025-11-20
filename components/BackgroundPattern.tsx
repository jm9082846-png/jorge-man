import React from 'react';

const BackgroundPattern: React.FC = () => {
  const text = "JLM DESIGN VINYL ".repeat(20);
  
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none select-none z-[-1]">
      <div className="absolute top-1/2 -translate-y-1/2 left-0 whitespace-nowrap font-display text-[20vh] leading-none text-brand-accent opacity-[0.02] animate-scroll-text">
        {text}
      </div>
    </div>
  );
};

export default BackgroundPattern;