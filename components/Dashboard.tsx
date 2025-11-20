import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { SectionData, SectionId } from '../types';
import { X } from 'lucide-react';

interface DashboardProps {
  sections: SectionData[];
  activeSectionId: SectionId;
  onSectionChange: (id: SectionId) => void;
  onExit: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ sections, activeSectionId, onSectionChange, onExit }) => {
  const contentRef = useRef<HTMLDivElement>(null);

  // Scroll to top when section changes
  useEffect(() => {
    if (contentRef.current) {
      contentRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [activeSectionId]);

  const activeSection = sections.find(s => s.id === activeSectionId);

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95, filter: 'blur(10px)' }}
      animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
      exit={{ opacity: 0, scale: 0.95, filter: 'blur(10px)' }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="absolute inset-0 flex flex-col md:flex-row bg-transparent"
    >
      {/* Sidebar */}
      <aside className="w-full md:w-80 bg-brand-panel border-b md:border-b-0 md:border-r border-white/5 flex flex-col flex-shrink-0 overflow-y-auto z-20 backdrop-blur-xl">
        <div className="p-8 border-b border-white/5">
            <h2 className="font-display text-xl tracking-wide text-white">Índice</h2>
        </div>
        <ul className="py-4 flex-1">
          {sections.map((section) => (
            <li 
              key={section.id}
              onClick={() => onSectionChange(section.id)}
              className={`
                px-8 py-4 cursor-pointer border-l-[3px] transition-all duration-300 text-sm font-medium
                ${activeSectionId === section.id 
                  ? 'border-brand-accent bg-gradient-to-r from-brand-accent-dim to-transparent text-brand-accent' 
                  : 'border-transparent text-brand-muted hover:bg-white/5 hover:text-white'}
              `}
            >
              {section.title}
            </li>
          ))}
        </ul>
      </aside>

      {/* Main Content */}
      <main 
        className="flex-1 relative overflow-hidden flex flex-col"
      >
        {/* Exit Button */}
        <button 
            onClick={onExit}
            className="absolute top-6 right-6 md:top-8 md:right-8 z-30 w-10 h-10 rounded-full bg-black/50 border border-white/20 flex items-center justify-center text-white transition-all duration-300 hover:bg-brand-accent hover:border-brand-accent hover:text-black hover:rotate-90"
            title="Salir"
        >
            <X size={20} />
        </button>

        {/* Scrollable Area */}
        <div ref={contentRef} className="flex-1 overflow-y-auto p-6 md:p-12 lg:p-24 scroll-smooth">
            <div className="max-w-5xl mx-auto pt-8 md:pt-0">
                <motion.div
                    key={activeSectionId}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                >
                    <h3 className="font-display text-4xl md:text-5xl lg:text-6xl text-white mb-2 leading-none">
                        {activeSection?.title}
                    </h3>
                    <span className="block text-brand-accent text-lg font-medium tracking-wider mb-12">
                        {activeSection?.subtitle}
                    </span>
                    
                    <div className="content-body">
                        {activeSection?.content}
                    </div>
                </motion.div>
            </div>
            {/* Footer Spacer */}
            <div className="h-24"></div>
        </div>
      </main>
    </motion.div>
  );
};

export default Dashboard;