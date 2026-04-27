import { useScrollReveal } from '@/hooks/useScrollReveal';
import { SectionLabel } from '@/components/SectionLabel';
import { ArrowRight } from 'lucide-react';

export function Sobre() {
  const { ref: sectionRef, isVisible } = useScrollReveal(0.1);

  return (
    <section
      id="sobre"
      ref={sectionRef}
      className="bg-azul-profundo py-24 md:py-32 lg:py-40"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Text Column */}
          <div className="lg:col-span-5">
            <div
              className={`transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
            >
              <SectionLabel text="SOBRE NÓS" className="mb-6" />
            </div>
            
            <h2
              className={`heading-2 mb-8 transition-all duration-700 delay-100 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
            >
              TRADIÇÃO E
              <br />
              <span className="text-dourado">INOVAÇÃO</span>
            </h2>
            
            <div
              className={`transition-all duration-700 delay-200 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
            >
              <p className="text-body mb-6">
                O Escritório Dr. João Américo é referência em advocacia na Bahia. 
                Com mais de 15 anos de atuação, combinamos tradição jurídica com 
                inovação tecnológica para oferecer soluções personalizadas e eficientes.
              </p>
              <p className="text-body mb-8">
                Nossa equipe multidisciplinar está preparada para atender desde 
                demandas simples até litígios complexos, sempre com ética, 
                transparência e comprometimento com resultados.
              </p>
              
              <a
                href="#areas"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#areas')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="btn-secondary group"
              >
                CONHEÇA NOSSAS ÁREAS
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>

          {/* Image Column */}
          <div className="lg:col-span-7">
            <div
              className={`transition-all duration-1000 delay-300 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
            >
              <div className="relative overflow-hidden group">
                <img
                  src="/sobre-equipe.jpg"
                  alt="Equipe do Escritório Dr. João Américo"
                  className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-azul-profundo/30 to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
