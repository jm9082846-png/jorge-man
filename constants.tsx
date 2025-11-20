import React from 'react';
import { SectionData } from './types';
import { Copy } from 'lucide-react';

// Helper component for color cards to avoid circular dependencies or complex prop drilling in the constants file
const ColorCard = ({ hex, name, onCopy }: { hex: string; name: string; onCopy: (hex: string) => void }) => (
  <div 
    onClick={() => onCopy(hex)}
    className="group cursor-pointer border border-white/5 bg-white/5 rounded-lg overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-brand-muted relative"
  >
    <div className="h-32 w-full" style={{ backgroundColor: hex }}></div>
    <div className="p-6">
      <span className="block font-bold text-white mb-1">{name}</span>
      <span className="font-mono text-brand-muted text-sm">{hex}</span>
    </div>
    <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
      <span className="flex items-center gap-2 text-xs font-bold tracking-widest text-white">
        <Copy size={16} /> COPIAR
      </span>
    </div>
  </div>
);

// We export a function that returns the sections so we can pass the 'onImageClick' and 'onCopy' handlers
export const getSections = (
  onImageClick: (src: string) => void, 
  onCopyColor: (hex: string) => void
): SectionData[] => [
  {
    id: 'identity',
    title: '1. La Marca',
    subtitle: 'Esencia y Valores',
    content: (
      <>
        <p className="mb-6 leading-relaxed text-gray-300 text-lg max-w-3xl">
          La identidad de <strong className="text-white">JLM Diseño y Vinilo</strong> transmite profesionalismo, precisión y exclusividad en el sector del detailing y personalización automotriz.
        </p>
        <p className="mb-10 leading-relaxed text-gray-300 text-lg max-w-3xl">
          Nuestra marca no solo decora vehículos; los transforma y protege. Cada aplicación visual debe respetar nuestra máxima de "Elegancia Minimalista" y alto contraste.
        </p>
        <div 
          className="rounded-lg overflow-hidden border border-white/10 shadow-2xl cursor-zoom-in transition-transform hover:-translate-y-1 hover:border-brand-accent"
          onClick={() => onImageClick("https://i.postimg.cc/0yj1VzmW/logo-JLM-removebg-preview.png")}
        >
          <img src="https://i.postimg.cc/0yj1VzmW/logo-JLM-removebg-preview.png" alt="Logo Principal" className="w-full h-auto bg-black/40 p-8" />
        </div>
      </>
    )
  },
  {
    id: 'concept',
    title: '2. Concepto del Logotipo',
    subtitle: 'Génesis del Diseño',
    content: (
      <>
        <p className="mb-6 leading-relaxed text-gray-300 text-lg max-w-3xl">
          El isotipo nace de la fusión de las iniciales "JLM" entrelazadas con formas que evocan escudos y aerodinámica. Representa la dualidad de nuestro servicio: <strong className="text-brand-accent">Protección (Vinilo PPF)</strong> y <strong className="text-brand-accent">Estética (Diseño)</strong>.
        </p>
        <p className="leading-relaxed text-gray-300 text-lg max-w-3xl">
          Se ha optado por una tipografía geométrica sólida para denotar estabilidad y confianza técnica, eliminando adornos innecesarios para favorecer la legibilidad a alta velocidad.
        </p>
      </>
    )
  },
  {
    id: 'construction',
    title: '3. Construcción',
    subtitle: 'Retícula y Proporciones',
    content: (
      <>
        <p className="mb-8 leading-relaxed text-gray-300 text-lg max-w-3xl">
          Para garantizar la perfecta reproducción del logotipo en cualquier soporte, se ha establecido una pauta de construcción basada en el módulo "X". Todas las distancias y grosores derivan de esta unidad base.
        </p>
        <div 
          className="rounded-lg overflow-hidden border border-white/10 shadow-2xl cursor-zoom-in transition-transform hover:-translate-y-1 hover:border-brand-accent"
          onClick={() => onImageClick("https://i.postimg.cc/xdKRqtwc/1763123382440.png")}
        >
          <img src="https://i.postimg.cc/xdKRqtwc/1763123382440.png" alt="Retícula de Construcción" className="w-full h-auto" />
        </div>
      </>
    )
  },
  {
    id: 'protection',
    title: '4. Área de Respeto',
    subtitle: 'Espacio Vital',
    content: (
      <>
        <p className="mb-6 leading-relaxed text-gray-300 text-lg max-w-3xl">
          El área de protección asegura la legibilidad del logotipo separándolo de otros elementos gráficos. Este espacio equivale a la altura de la letra "J" alrededor de todo el perímetro.
        </p>
        <div className="border-l-2 border-brand-accent pl-6 py-2 my-8 bg-brand-accent/5 rounded-r-lg">
          <p className="text-brand-muted italic">Ningún texto, fotografía o borde de página puede invadir este espacio invisible para mantener la jerarquía visual.</p>
        </div>
        <div className="w-full h-64 bg-brand-dark border border-dashed border-white/20 flex items-center justify-center relative">
           <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-3/4 h-3/4 border border-brand-accent/30 flex items-center justify-center">
                  <span className="text-brand-accent/50 text-xs absolute top-2 right-2">AREA DE RESPETO</span>
              </div>
           </div>
           <img src="https://i.postimg.cc/0yj1VzmW/logo-JLM-removebg-preview.png" alt="Logo Safe Area" className="h-24 opacity-80" />
        </div>
      </>
    )
  },
  {
    id: 'colors',
    title: '5. Sistema de Color',
    subtitle: 'Paleta Corporativa',
    content: (
      <>
        <p className="mb-10 leading-relaxed text-gray-300 text-lg max-w-3xl">
          Nuestros colores son una declaración de intenciones. El cobre simboliza calidad premium y el negro profundo la elegancia técnica.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <ColorCard hex="#b37a32" name="JLM Copper" onCopy={onCopyColor} />
          <ColorCard hex="#0d0e11" name="Rich Black" onCopy={onCopyColor} />
          <ColorCard hex="#f2f2f2" name="Off White" onCopy={onCopyColor} />
          <ColorCard hex="#8a8f96" name="Technical Grey" onCopy={onCopyColor} />
        </div>
      </>
    )
  },
  {
    id: 'typography',
    title: '6. Tipografía',
    subtitle: 'La Voz de la Marca',
    content: (
      <div className="space-y-12">
        <div>
          <h4 className="text-brand-accent font-display text-xl mb-2">Primaria / Titulares</h4>
          <p className="text-brand-muted mb-4">Clash Display</p>
          <div className="text-5xl md:text-7xl font-display text-white tracking-wide border-b border-white/10 pb-8">
            Aa Bb Cc 123
          </div>
          <p className="mt-4 text-gray-400 max-w-2xl">
            Usada para encabezados de alto impacto. Moderna, tecnológica y elegante. Caracterizada por sus terminaciones sutilmente agresivas.
          </p>
        </div>
        
        <div>
          <h4 className="text-brand-accent font-display text-xl mb-2">Secundaria / Cuerpo</h4>
          <p className="text-brand-muted mb-4">Satoshi</p>
          <div className="text-xl md:text-2xl font-body text-white/90 border-b border-white/10 pb-8 leading-relaxed">
            El veloz murciélago hindú comía feliz cardillo y kiwi. La cigüeña tocaba el saxofón detrás del palenque de paja.
          </div>
          <p className="mt-4 text-gray-400 max-w-2xl">
            Usada para textos largos y lectura. Geométrica, limpia y altamente legible en tamaños pequeños.
          </p>
        </div>
      </div>
    )
  },
  {
    id: 'uses',
    title: '7. Usos Correctos',
    subtitle: 'Normativa Visual',
    content: (
      <>
        <p className="mb-8 leading-relaxed text-gray-300 text-lg max-w-3xl">
          Es vital mantener la integridad visual de la marca. A continuación se listan prácticas aceptadas y prohibidas para asegurar la coherencia.
        </p>
        <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-green-900/10 border border-green-500/20 p-6 rounded-lg">
                <h4 className="text-green-400 font-bold mb-4 flex items-center gap-2">✅ ACEPTADO</h4>
                <ul className="space-y-3 text-gray-300">
                    <li className="flex items-start gap-2"><span className="text-green-500 mt-1">•</span> Usar el logo en blanco sobre fondos oscuros o fotografías poco contrastadas.</li>
                    <li className="flex items-start gap-2"><span className="text-green-500 mt-1">•</span> Usar la versión en negro únicamente sobre fondos blancos o gris muy claro.</li>
                    <li className="flex items-start gap-2"><span className="text-green-500 mt-1">•</span> Mantener la opacidad al 100% en aplicaciones principales.</li>
                </ul>
            </div>
            <div className="bg-red-900/10 border border-red-500/20 p-6 rounded-lg">
                <h4 className="text-red-400 font-bold mb-4 flex items-center gap-2">❌ PROHIBIDO</h4>
                <ul className="space-y-3 text-gray-300">
                    <li className="flex items-start gap-2"><span className="text-red-500 mt-1">•</span> No deformar, estirar o cambiar las proporciones vertical/horizontalmente.</li>
                    <li className="flex items-start gap-2"><span className="text-red-500 mt-1">•</span> No aplicar sombras paralelas (drop shadow) ni efectos de relieve.</li>
                    <li className="flex items-start gap-2"><span className="text-red-500 mt-1">•</span> No rotar el isotipo independientemente del texto.</li>
                </ul>
            </div>
        </div>
      </>
    )
  },
  {
    id: 'applications',
    title: '8. Aplicaciones',
    subtitle: 'La Marca en el Mundo Real',
    content: (
      <>
        <p className="mb-6 leading-relaxed text-gray-300 text-lg max-w-3xl">
          La marca JLM está diseñada para vivir en entornos físicos exigentes: carrocerías, cristales y uniformes de trabajo.
        </p>
        <div className="w-full aspect-video bg-white/5 rounded-lg flex flex-col items-center justify-center border border-dashed border-white/10">
            <span className="text-brand-accent/50 text-4xl mb-4">⚠️</span>
            <p className="text-brand-muted">Galería de mockups en producción</p>
            <p className="text-brand-muted text-sm opacity-60 mt-2">Próxima actualización v1.1</p>
        </div>
      </>
    )
  }
];