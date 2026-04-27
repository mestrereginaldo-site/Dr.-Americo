import { useScrollReveal } from '@/hooks/useScrollReveal';
import { SectionLabel } from '@/components/SectionLabel';

const galeriaItems = [
  {
    image: '/galeria-recepcao.jpg',
    title: 'Recepção',
    span: 'col-span-1 row-span-1',
  },
  {
    image: '/galeria-reuniao.jpg',
    title: 'Sala de Reuniões',
    span: 'col-span-1 row-span-1',
  },
  {
    image: '/galeria-livros.jpg',
    title: 'Biblioteca Jurídica',
    span: 'col-span-1 row-span-2',
  },
  {
    image: '/galeria-trabalho.jpg',
    title: 'Ambiente de Trabalho',
    span: 'col-span-1 row-span-1',
  },
  {
    image: '/sobre-equipe.jpg',
    title: 'Nossa Equipe',
    span: 'col-span-1 row-span-1',
  },
];

export function Galeria() {
  const { ref: sectionRef, isVisible } = useScrollReveal(0.05);

  return (
    <section
      ref={sectionRef}
      className="bg-azul-profundo py-24 md:py-32 lg:py-40"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-20">
        {/* Header */}
        <div className="mb-16 md:mb-20">
          <div
            className={`transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <SectionLabel text="GALERIA" className="mb-6" />
          </div>
          <h2
            className={`heading-2 transition-all duration-700 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            NOSSO
            <br />
            <span className="text-dourado">ESCRITÓRIO</span>
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-[250px] md:auto-rows-[300px]">
          {galeriaItems.map((item, index) => (
            <div
              key={item.title}
              className={`group relative overflow-hidden ${item.span} ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-10'
              }`}
              style={{
                transitionDelay: `${150 + index * 100}ms`,
                transitionProperty: 'opacity, transform',
                transitionDuration: '700ms',
                transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.08]"
                loading="lazy"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-azul-profundo/0 group-hover:bg-azul-profundo/70 transition-all duration-500 flex items-end">
                <div className="p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <p className="label-section text-dourado mb-1">NOSSO ESPAÇO</p>
                  <h4 className="heading-4">{item.title}</h4>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
