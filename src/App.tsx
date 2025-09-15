import { useLanguage } from './hooks/useLanguage';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
// import Products from './components/Products';
import Services from './components/Services';
import Contact from './components/Contact';
import Footer from './components/Footer';
import MetaTags from './components/MetaTags';

function App() {
  const { currentLanguage, switchLanguage, t } = useLanguage();

  // Создаем ключевые слова на основе контента
  const generateKeywords = () => {
    const keywords = [
      t.meta?.keywords || 'импорт, продукция, вино, оптимум',
      t.about?.title,
      t.services?.title,
      t.hero?.title
    ].filter(Boolean).join(', ');
    
    return keywords;
  };

  return (
    <div className="min-h-screen">
      <MetaTags
        title={t.meta?.title || "Optimum Distribution - Импорт продукции"}
        description={t.meta?.description || t.about?.description || "Оптимальные решения для импорта качественной продукции"}
        keywords={generateKeywords()}
        currentLanguage={currentLanguage}
      />
      
      <Header
        t={t}
        currentLanguage={currentLanguage}
        onLanguageChange={switchLanguage}
      />
      <Hero t={t} />
      <About t={t} />
      {/* <Products t={t} /> */}
      <Services t={t} />
      <Contact t={t} />
      <Footer t={t} />
    </div>
  );
}

export default App;