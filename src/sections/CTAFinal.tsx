import { useEffect, useRef } from 'react';
import { Phone, MessageCircle } from 'lucide-react';

export function CTAFinal() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (sectionRef.current) {
        const scrolled = window.scrollY;
        const sectionTop = sectionRef.current.offsetTop;
        const relativeScroll = scrolled - sectionTop;
        const img = sectionRef.current.querySelector('.cta-bg') as HTMLElement;
        if (img && relativeScroll > -window.innerHeight && relativeScroll < window.innerHeight) {
          img.style.transform = `translateY(${relativeScroll * 0.15}px)`;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      id="contato"
      ref={sectionRef}
      className="relative min-h-[80vh] flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0 cta-bg will-change-transform">
        <img
          src="/cta-farol.jpg"
          alt="Farol da Barra - Salvador"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-azul-profundo/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-10 lg:px-20 py-24 md:py-32 text-center">
        <h2 className="heading-2 text-[48px] md:text-[64px] lg:text-[80px] mb-6">
          PRONTO PARA DEFENDER
          <br />
          <span className="text-dourado">SEUS DIREITOS?</span>
        </h2>
        
        <p className="text-body text-white/80 max-w-2xl mx-auto mb-10">
          Entre em contato conosco e agende uma consulta. Estamos prontos para 
          ajudar você com soluções jurídicas personalizadas e eficientes.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="tel:+557199999999"
            className="btn-primary"
          >
            <Phone className="w-4 h-4 mr-2" />
            AGENDE UMA CONSULTA
          </a>
          <a
            href="https://wa.me/557199999999"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            <MessageCircle className="w-4 h-4 mr-2" />
            FALE PELO WHATSAPP
          </a>
        </div>
      </div>
    </section>
  );
}
