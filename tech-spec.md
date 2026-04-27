# O5 - Tech Spec

## 1. Arquitetura de Componentes

### 1.1 Organização

```
src/
├── sections/           # Seções da página
│   ├── Hero.tsx
│   ├── Sobre.tsx
│   ├── AreasAtuacao.tsx
│   ├── Diferenciais.tsx
│   ├── Depoimentos.tsx
│   ├── Galeria.tsx
│   └── CTAFinal.tsx
├── components/         # Componentes reutilizáveis
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── MobileMenu.tsx
│   ├── SectionLabel.tsx
│   ├── AreaCard.tsx
│   ├── DepoimentoCard.tsx
│   ├── CountUpNumber.tsx
│   └── AnimatedSection.tsx
├── hooks/              # Custom hooks
│   ├── useScrollReveal.ts
│   ├── useCountUp.ts
│   └── useLenis.ts
├── lib/                # Utilitários
│   └── utils.ts
├── types/
│   └── index.ts
└── App.tsx
```

### 1.2 Composição por Seção

| Seção | Componentes Importados |
|---|---|
| Hero | SectionLabel, botão primário |
| Sobre | SectionLabel, H2, botão secundário, imagem |
| Áreas de Atuação | SectionLabel, H2, grid de AreaCard |
| Diferenciais | SectionLabel, H2, CountUpNumber |
| Depoimentos | SectionLabel, H2, grid de DepoimentoCard |
| Galeria | SectionLabel, H2, grid com imagens e overlay |
| CTA Final | H2, botão primário, botão secundário |
| Footer | Logo, links de navegação, ícones sociais |

### 1.3 Decisões de Componentização

- **AreaCard**: Componente reutilizável para cards de áreas de atuação. Recebe imagem, título e descrição via props.
- **DepoimentoCard**: Componente para cards de depoimentos. Recebe nome, função e texto via props.
- **CountUpNumber**: Componente para animação de contagem numérica. Recebe valor final e duração.
- **AnimatedSection**: Wrapper genérico para animação de revelação via scroll.
- **SectionLabel**: Componente padronizado para labels de seção (indicador dourado + texto maiúsculo).
- **MobileMenu**: Menu fullscreen com animação de abertura/fechamento.

---

## 2. Catálogo de Animações

### 2.1 Animações de Scroll

| Animação | Biblioteca | Implementação | Complexidade |
|---|---|---|---|
| Revelação de seção (fade + slide up) | Framer Motion | `motion.div` com `whileInView`, `initial={{ opacity: 0, y: 40 }}`, `animate={{ opacity: 1, y: 0 }}` | Média |
| Paralaxe de imagem de fundo | GSAP ScrollTrigger | `gsap.to` com `scrollTrigger: { scrub: true }` | Média |
| Stagger de cards | Framer Motion | `staggerChildren: 0.1` em `variants` do container | Baixa |

### 2.2 Animações de Interação

| Animação | Biblioteca | Implementação | Complexidade |
|---|---|---|---|
| Hover em cards (zoom + overlay) | CSS + Tailwind | `group-hover:scale-[1.08]`, `group-hover:opacity-60` | Baixa |
| Hover em botões | CSS + Tailwind | `hover:bg-white hover:text-[#071B2A]` | Baixa |
| Sublinhado de links | CSS | Pseudo-elemento `::after` com `scaleX` | Baixa |
| Animação do hamburger | CSS + React state | Classes condicionais para rotação | Baixa |
| Contagem numérica | Custom hook | `requestAnimationFrame` com easing | Média |

### 2.3 Animações de Transição

| Animação | Biblioteca | Implementação | Complexidade |
|---|---|---|---|
| Abertura do menu fullscreen | Framer Motion | `AnimatePresence` + `motion.div` com `scaleY` | Alta |
| Stagger de itens do menu | Framer Motion | `staggerChildren: 0.08` | Baixa |
| Revelação do hero | Framer Motion | Sequência de `motion.div` com delays | Média |

### 2.4 Efeitos Especiais

| Efeito | Biblioteca | Implementação | Complexidade |
|---|---|---|---|
| Smooth scroll global | Lenis | Inicialização no `useEffect` de App | Baixa |
| Paralaxe sutil em CTA | GSAP ScrollTrigger | `gsap.to` com `yPercent` e `scrub` | Média |

### 2.5 Decisões de Bibliotecas

- **Framer Motion**: Escolhida para animações de scroll e transições por sua API declarativa e integração com React.
- **GSAP + ScrollTrigger**: Escolhida para paralaxe e animações complexas de scroll por seu controle preciso.
- **Lenis**: Escolhida para smooth scroll por ser leve e performática.
- **CSS puro**: Para hovers simples, sublinhados e animações do hamburger.

---

## 3. Estado e Lógica

### 3.1 Estado Global

- **Idioma**: Estado simples em App.tsx ("PT" | "EN" | "ES"). Passado via props para Header, Footer e seções.
- **Menu mobile**: Estado local em Header.tsx (`isMenuOpen: boolean`).

### 3.2 Estado Local

| Componente | Estado | Tipo |
|---|---|---|
| Header | `isMenuOpen` | `boolean` |
| Header | `isScrolled` | `boolean` |
| CountUpNumber | `currentValue` | `number` |
| MobileMenu | `isClosing` | `boolean` (para AnimatePresence) |

### 3.3 Hooks Customizados

| Hook | Descrição |
|---|---|
| `useScrollReveal` | Detecta quando elemento entra no viewport e retorna `ref` + `isVisible` |
| `useCountUp` | Anima contagem de 0 até valor final com duração e easing configuráveis |
| `useLenis` | Inicializa e gerencia instância do Lenis para smooth scroll |

### 3.4 Lógica de Negócio

- **Animação de contagem**: Usar `requestAnimationFrame` com easing `easeOutExpo`.
- **Paralaxe**: Calcular posição baseada no progresso de scroll do elemento.
- **Header scroll**: Listener de scroll que altera `isScrolled` após 50px de scroll.

---

## 4. Dependências

### 4.1 Lista de Dependências

| Pacote | Versão | Uso |
|---|---|---|
| `react` | ^18.3.0 | Framework UI |
| `react-dom` | ^18.3.0 | Renderização DOM |
| `framer-motion` | ^11.0.0 | Animações de scroll e transições |
| `gsap` | ^3.12.0 | Animações complexas de scroll e paralaxe |
| `lenis` | ^1.1.0 | Smooth scroll |
| `tailwindcss` | ^3.4.0 | Estilização |
| `lucide-react` | ^0.400.0 | Ícones |
| `clsx` | ^2.1.0 | Concatenação condicional de classes |
| `tailwind-merge` | ^2.3.0 | Merge de classes Tailwind |

### 4.2 Dev Dependencies

| Pacote | Versão | Uso |
|---|---|---|
| `typescript` | ^5.4.0 | Tipagem estática |
| `vite` | ^5.2.0 | Bundler |
| `@vitejs/plugin-react` | ^4.3.0 | Plugin React para Vite |
| `autoprefixer` | ^10.4.0 | Prefixos CSS automáticos |
| `postcss` | ^8.4.0 | Processamento CSS |

### 4.3 Fontes

- **Google Fonts** (carregadas via `<link>` no `index.html`):
  - Cormorant Garamond (600, 700)
  - DM Sans (400, 500)

### 4.4 Justificativa

- **Framer Motion** em vez de GSAP para animações simples: API mais declarativa, melhor integração com React.
- **GSAP** para paralaxe: controle mais preciso de scrub e transformações.
- **Lenis** em vez de `scroll-behavior: smooth`: performance superior, especialmente em animações sincronizadas.
- **Lucide React** em vez de SVG manual: consistência, manutenibilidade, acessibilidade built-in.

---

## 5. Performance

### 5.1 Otimizações

- **Imagens**: Formato WebP com fallback, `loading="lazy"`, dimensões explícitas.
- **Fontes**: `display=swap`, pré-carregamento das fontes críticas.
- **Animações**: Usar `transform` e `opacity` apenas, `will-change` em elementos com paralaxe.
- **Code splitting**: Vite faz splitting automático por entry points.

### 5.2 Acessibilidade

- `@media (prefers-reduced-motion: reduce)`: desabilitar todas as animações.
- `aria-label` em todos os botões e ícones.
- Focus visible com outline Dourado.
- Contraste mínimo 4.5:1 em todos os textos.

---

## 6. Decisões Técnicas Específicas

### 6.1 Grid CSS

- Usar `grid-template-columns: repeat(12, 1fr)` para layout base em desktop.
- Ajustar para `repeat(4, 1fr)` em mobile.
- Cards de áreas de atuação: `grid-template-columns: repeat(4, 1fr)` em desktop, `repeat(2, 1fr)` em tablet, `1fr` em mobile.

### 6.2 Imagens de Fundo

- Usar `background-image` com `background-size: cover` e `background-position: center`.
- Overlay via pseudo-elemento `::before` ou div absoluta com `rgba(7, 27, 42, 0.5)`.
- Paralaxe via `transform: translateY()` controlado por JS, nunca `background-attachment: fixed`.

### 6.3 Menu Mobile

- `position: fixed`, `inset: 0`, `z-index: 100`.
- `AnimatePresence` do Framer Motion para entrada/saída animada.
- Fechar com Escape, clique fora, ou botão X.

### 6.4 Smooth Scroll

- Inicializar Lenis no `useEffect` de App.tsx.
- Integrar com GSAP ScrollTrigger via `lenis.on('scroll', ScrollTrigger.update)`.
- Destruir instância no cleanup do useEffect.

---

## 7. Checklist de Implementação

### 7.1 Setup

- [ ] Inicializar projeto com Vite + React + TypeScript + Tailwind
- [ ] Instalar dependências (framer-motion, gsap, lenis, lucide-react)
- [ ] Configurar Google Fonts no index.html
- [ ] Configurar cores e fontes no tailwind.config.js

### 7.2 Componentes Base

- [ ] SectionLabel
- [ ] AnimatedSection
- [ ] AreaCard
- [ ] DepoimentoCard
- [ ] CountUpNumber

### 7.3 Layout

- [ ] Header (desktop + mobile)
- [ ] MobileMenu
- [ ] Footer

### 7.4 Seções

- [ ] Hero
- [ ] Sobre
- [ ] Áreas de Atuação
- [ ] Diferenciais
- [ ] Depoimentos
- [ ] Galeria
- [ ] CTA Final

### 7.5 Animações

- [ ] Revelação de seção com scroll
- [ ] Stagger de cards
- [ ] Paralaxe de imagens
- [ ] Hover em cards
- [ ] Contagem numérica animada
- [ ] Animação do menu mobile
- [ ] Smooth scroll global

### 7.6 Polimento

- [ ] Responsividade (desktop, tablet, mobile)
- [ ] Acessibilidade (focus, aria, reduced motion)
- [ ] Performance (lazy loading, otimização de imagens)
- [ ] Testes em diferentes navegadores
