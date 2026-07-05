import { LanguageProvider } from "./i18n/LanguageContext";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Benefits from "./components/Benefits";
import DyeRange from "./components/DyeRange";
import Industries from "./components/Industries";
import QuoteProcess from "./components/QuoteProcess";
import Quality from "./components/Quality";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import FloatingWhatsApp from "./components/FloatingWhatsApp";

export default function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-ink-950 text-white antialiased">
        <Header />
        <main>
          <Hero />
          <Benefits />
          <DyeRange />
          <Industries />
          <QuoteProcess />
          <Quality />
          <About />
          <Contact />
        </main>
        <Footer />
        <FloatingWhatsApp />
      </div>
    </LanguageProvider>
  );
}
