import { Instagram, Facebook, Linkedin, Phone, Mail, MapPin } from 'lucide-react';

const navLinks = [
  { label: 'Início', href: '#inicio' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Áreas de Atuação', href: '#areas' },
  { label: 'Depoimentos', href: '#depoimentos' },
  { label: 'Contato', href: '#contato' },
];

const areaLinks = [
  { label: 'Direito Civil', href: '#areas' },
  { label: 'Direito Empresarial', href: '#areas' },
  { label: 'Direito Trabalhista', href: '#areas' },
  { label: 'Direito Tributário', href: '#areas' },
  { label: 'Direito Imobiliário', href: '#areas' },
];

export function Footer() {
  const handleNavClick = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-preto">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-20 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Column 1 - Brand */}
          <div>
            <h3 className="font-display text-2xl font-bold text-white mb-6">
              Dr. João Américo
            </h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-dourado mt-0.5 shrink-0" />
                <p className="text-azul-claro text-sm">
                  Av. Tancredo Neves, 2539, Sala 2609<br />
                  Caminho das Árvores, Salvador - BA
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-dourado shrink-0" />
                <a href="tel:+557199999999" className="text-azul-claro text-sm hover:text-dourado transition-colors">
                  (71) 99999-9999
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-dourado shrink-0" />
                <a href="mailto:contato@drjoaoamerico.adv.br" className="text-azul-claro text-sm hover:text-dourado transition-colors">
                  contato@drjoaoamerico.adv.br
                </a>
              </div>
            </div>
          </div>

          {/* Column 2 - Navigation */}
          <div>
            <h4 className="label-section mb-6">Navegação</h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    className="text-azul-claro text-sm hover:text-dourado transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 - Areas */}
          <div>
            <h4 className="label-section mb-6">Áreas de Atuação</h4>
            <ul className="space-y-3">
              {areaLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    className="text-azul-claro text-sm hover:text-dourado transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 - Social */}
          <div>
            <h4 className="label-section mb-6">Redes Sociais</h4>
            <div className="flex gap-4 mb-8">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center border border-white/15 text-white hover:border-dourado hover:text-dourado transition-all duration-300"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center border border-white/15 text-white hover:border-dourado hover:text-dourado transition-all duration-300"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center border border-white/15 text-white hover:border-dourado hover:text-dourado transition-all duration-300"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
            <a
              href="#"
              className="text-azul-claro text-sm hover:text-dourado transition-colors"
            >
              Política de Privacidade
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/15">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-20 py-6">
          <p className="text-azul-claro text-sm text-center">
            © 2025 Dr. João Américo Advocacia. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
