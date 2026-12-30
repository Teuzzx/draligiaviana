import Header from './components/Header';
import Footer from './components/Footer';
import WhatsAppFloat from './components/WhatsAppFloat';
import ContourBackground from './components/ContourBackground';
import Hero from './sections/Hero';
import About from './sections/About';
import Treatments from './sections/Treatments';
import Results from './sections/Results';
import Team from './sections/Team';
import Reviews from './sections/Reviews';
import Experience from './sections/Experience';
import Faq from './sections/Faq';
import Contact from './sections/Contact';

/**
 * Ordem da página — narrativa de decisão:
 *   1. Quem cuida (Hero + Sobre)
 *   2. O que é feito no rosto (Procedimentos faciais)
 *   3. Prova visual (Resultados)
 *   4. Mais cuidados (Corpo)
 *   5. Confiança de quem já foi atendido (Avaliações)
 *   6. Como funciona o atendimento (Experiência)
 *   7. Dúvidas (FAQ)
 *   8. Ação (Contato)
 *
 * O fundo Contorno Dourado fica fixo atrás de todo o conteúdo.
 */
export default function App() {
  return (
    <>
      <ContourBackground />
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:bg-ink focus:px-4 focus:py-3 focus:text-sm focus:text-ivory"
      >
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <Hero />
        <About />
        <Treatments />
        <Results />
        <Team />
        <Reviews />
        <Experience />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
