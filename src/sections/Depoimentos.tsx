import { useScrollReveal } from '@/hooks/useScrollReveal';
import { SectionLabel } from '@/components/SectionLabel';
import { Quote } from 'lucide-react';

const depoimentos = [
  {
    nome: 'João Silva',
    funcao: 'Empresário',
    texto: 'A assessoria jurídica recebida foi fundamental para a expansão do meu negócio. Profissionais competentes e sempre disponíveis. Recomendo sem hesitação.',
  },
  {
    nome: 'Maria Santos',
    funcao: 'Professora',
    texto: 'Resolvi uma questão trabalhista complexa com muita tranquilidade. A equipe me manteve informada em cada etapa do processo. Excelente atendimento.',
  },
  {
    nome: 'Carlos Oliveira',
    funcao: 'Engenheiro',
    texto: 'Excelente atuação no meu caso de direito civil. Recomendo pelo profissionalismo e pela transparência no relacionamento com o cliente.',
  },
];

export function Depoimentos() {
  const { ref: sectionRef, isVisible } = useScrollReveal(0.1);

  return (
    <section
      id="depoimentos"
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
            <SectionLabel text="DEPOIMENTOS" className="mb-6" />
          </div>
          <h2
            className={`heading-2 transition-all duration-700 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            O QUE DIZEM
            <br />
            <span className="text-dourado">NOSSOS CLIENTES</span>
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {depoimentos.map((depoimento, index) => (
            <div
              key={depoimento.nome}
              className={`bg-preto border border-white/15 p-8 md:p-12 transition-all duration-700 hover:border-dourado/50 ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-10'
              }`}
              style={{
                transitionDelay: `${200 + index * 150}ms`,
              }}
            >
              <Quote className="w-8 h-8 text-dourado mb-6" />
              
              <p className="text-white text-base leading-[1.7] mb-8">
                "{depoimento.texto}"
              </p>
              
              <div className="pt-6 border-t border-white/15">
                <p className="text-dourado font-display text-lg font-semibold">
                  {depoimento.nome}
                </p>
                <p className="text-azul-claro text-sm mt-1">
                  {depoimento.funcao}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
