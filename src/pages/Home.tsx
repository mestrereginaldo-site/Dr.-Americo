import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Hero } from '@/sections/Hero';
import { Sobre } from '@/sections/Sobre';
import { AreasAtuacao } from '@/sections/AreasAtuacao';
import { Diferenciais } from '@/sections/Diferenciais';
import { Depoimentos } from '@/sections/Depoimentos';
import { Galeria } from '@/sections/Galeria';
import { CTAFinal } from '@/sections/CTAFinal';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Sobre />
        <AreasAtuacao />
        <Diferenciais />
        <Depoimentos />
        <Galeria />
        <CTAFinal />
      </main>
      <Footer />
    </>
  );
}
