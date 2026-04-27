import { useScrollReveal } from '@/hooks/useScrollReveal';
import { SectionLabel } from '@/components/SectionLabel';

const areas = [
  {
    title: 'Direito Civil',
    description: 'Contratos, responsabilidade civil, direito das obrigações e direito de família.',
    image: '/area-civil.jpg',
  },
  {
    title: 'Direito Empresarial',
    description: 'Assessoria societária, contratos comerciais, fusões e aquisições.',
    image: '/area-empresarial.jpg',
  },
  {
    title: 'Direito Trabalhista',
    description: 'Defesa de empregadores e empregados, consultoria preventiva.',
    image: '/area-trabalhista.jpg',
  },
  {
    title: 'Direito Tributário',
    description: 'Planejamento tributário, contencioso administrativo e judicial.',
    image: '/area-tributario.jpg',
  },
  {
    title: 'Direito Imobiliário',
    description: 'Compra e venda, locação, condomínio e regularização de imóveis.',
    image: '/area-imobiliario.jpg',
  },
  {
    title: 'Direito do Consumidor',
    description: 'Defesa dos direitos do consumidor e ações contra práticas abusivas.',
    image: '/area-consumidor.jpg',
  },
  {
    title: 'Direito Previdenciário',
    description: 'Aposentadorias, benefícios INSS, revisão de cálculos.',
    image: '/area-previdenciario.jpg',
  },
  {
    title: 'Advocacia Consultiva',
    description: 'Consultoria preventiva, pareceres jurídicos e análise de riscos.',
    image: '/area-consultiva.jpg',
  },
];

export function AreasAtuacao() {
  const { ref: sectionRef, isVisible } = useScrollReveal(0.05);

  return (
    <section
      id="areas"
      ref={sectionRef}
      className="bg-azul-profundo py-24 md:py-32 lg:py-40"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-20">
        {/* Header */}
        <div className="mb-12 md:mb-16">
          <div
            className={`transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <SectionLabel text="ÁREAS DE ATUAÇÃO" className="mb-6" />
          </div>
          <h2
            className={`heading-2 transition-all duration-700 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            COMO
            <br />
            <span className="text-dourado">PODEMOS AJUDAR</span>
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {areas.map((area, index) => (
            <div
              key={area.title}
              className={`group relative h-[320px] md:h-[380px] overflow-hidden border border-white/15 hover:border-dourado transition-all duration-500 ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-10'
              }`}
              style={{
                transitionDelay: `${150 + index * 100}ms`,
              }}
            >
              {/* Background Image */}
              <div className="absolute inset-0">
                <img
                  src={area.image}
                  alt={area.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.08]"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-azul-profundo via-azul-profundo/40 to-azul-profundo/20 group-hover:from-azul-profundo group-hover:via-azul-profundo/60 group-hover:to-azul-profundo/40 transition-all duration-500" />
              </div>

              {/* Content */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <h3 className="heading-4 mb-2 group-hover:text-dourado transition-colors duration-300">
                  {area.title}
                </h3>
                <p className="text-body text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {area.description}
                </p>
              </div>

              {/* Corner accent */}
              <div className="absolute top-0 right-0 w-0 h-0 border-t-[40px] border-t-dourado border-l-[40px] border-l-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
