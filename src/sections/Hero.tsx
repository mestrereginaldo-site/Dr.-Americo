import { useEffect, useRef } from 'react';
import { SectionLabel } from '@/components/SectionLabel';
import { Phone } from 'lucide-react';

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (sectionRef.current) {
        const scrolled = window.scrollY;
        const img = sectionRef.current.querySelector('.hero-bg') as HTMLElement;
        if (img) {
          img.style.transform = `translateY(${scrolled * 0.3}px)`;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      id="inicio"
      ref={sectionRef}
      className="relative min-h-screen flex items-end overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0 hero-bg will-change-transform">
        <img
          src="/hero-bg.jpg"
          alt="Escritório de Advocacia em Salvador"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-azul-profundo/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 md:px-10 lg:px-20 pb-16 md:pb-24 pt-32">
        <div className="max-w-3xl">
          <div className="opacity-0 animate-[fadeIn_0.6s_ease-out_0.2s_forwards]">
            <SectionLabel text="ESCRITÓRIO DE ADVOCACIA" className="mb-6" />
          </div>
          
          <h1 className="opacity-0 animate-[slideUp_0.8s_ease-out_0.4s_forwards]">
            <span className="heading-2 block">
              JUSTIÇA COM
            </span>
            <span className="heading-2 block text-dourado">
              EXCELÊNCIA
            </span>
          </h1>
          
          <p className="text-body text-white/80 mt-6 mb-10 max-w-xl opacity-0 animate-[fadeIn_0.6s_ease-out_0.6s_forwards]">
            Defendendo seus direitos com seriedade, agilidade e compromisso. 
            Atuamos em Salvador e em todo o estado da Bahia.
          </p>
          
          <div className="opacity-0 animate-[fadeIn_0.6s_ease-out_0.8s_forwards]">
            <a
              href="#contato"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#contato')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="btn-primary"
            >
              <Phone className="w-4 h-4 mr-2" />
              FALE CONOSCO
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
