import { useScrollReveal } from '@/hooks/useScrollReveal';
import { SectionLabel } from '@/components/SectionLabel';
import { CountUpNumber } from '@/components/CountUpNumber';

const diferenciais = [
  {
    number: 15,
    suffix: '+',
    title: 'Anos de Experiência',
    description: 'Mais de uma década de atuação com casos de sucesso em todas as instâncias.',
  },
  {
    number: 500,
    suffix: '+',
    title: 'Casos Atendidos',
    description: 'Centenas de clientes satisfeitos e resultados positivos em nossa trajetória.',
  },
  {
    number: 24,
    suffix: 'h',
    title: 'Atendimento Contínuo',
    description: 'Disponibilidade para atender suas demandas com agilidade e comprometimento.',
  },
  {
    number: 98,
    suffix: '%',
    title: 'Índice de Satisfação',
    description: 'Clientes que recomendam nossos serviços pela excelência e dedicação.',
  },
];

export function Diferenciais() {
  const { ref: sectionRef, isVisible } = useScrollReveal(0.1);

  return (
    <section
      ref={sectionRef}
      className="bg-preto py-24 md:py-32 lg:py-40"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-20">
        {/* Header */}
        <div className="mb-16 md:mb-20">
          <div
            className={`transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <SectionLabel text="POR QUE NOS ESCOLHER" className="mb-6" />
          </div>
          <h2
            className={`heading-2 transition-all duration-700 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            NOSSOS
            <br />
            <span className="text-dourado">DIFERENCIAIS</span>
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {diferenciais.map((item, index) => (
            <div
              key={item.title}
              className={`transition-all duration-700 ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-10'
              }`}
              style={{
                transitionDelay: `${200 + index * 150}ms`,
              }}
            >
              <div className="mb-4">
                <CountUpNumber
                  end={item.number}
                  suffix={item.suffix}
                  className="heading-2 text-dourado"
                  duration={2500}
                />
              </div>
              <h3 className="heading-4 text-white mb-3">{item.title}</h3>
              <p className="text-body">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
