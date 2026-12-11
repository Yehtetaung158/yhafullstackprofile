import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { useTheme } from './hooks/useTheme';
import { Contact } from './sections/Contact';
import { Hero } from './sections/Hero';
import { Proverb } from './sections/Proverb';
import { Projects } from './sections/Projects';
import { Skills } from './sections/Skills';

export function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen overflow-x-clip bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main className="relative">
        <Hero theme={theme} />
        <Proverb />
        <div className="relative z-10 border-t border-[var(--border-subtle)] bg-[var(--bg-primary)]">
          <Projects />
          <div className="relative z-10 bg-[var(--bg-primary)] lg:-mt-[65vh]">
            <Skills />
            <div className="relative z-20 flex flex-col justify-between border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] lg:min-h-[calc(100vh-4rem)]">
              <Contact />
              <Footer />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
