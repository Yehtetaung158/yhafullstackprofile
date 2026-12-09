import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { useTheme } from './hooks/useTheme';
import { Contact } from './sections/Contact';
import { Experience } from './sections/Experience';
import { Hero } from './sections/Hero';
import { Projects } from './sections/Projects';
import { Skills } from './sections/Skills';

export function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen overflow-x-clip bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main className="relative">
        <Hero theme={theme} />
        <div className="relative z-10 border-t border-[var(--border-subtle)] bg-[var(--bg-primary)]">
          <Projects />
          <div className="relative z-10 bg-[var(--bg-primary)] lg:-mt-[calc(165vh-4rem)]">
            <Skills />
            <div className="relative z-10 bg-[var(--bg-primary)] lg:-mt-[calc(165vh-4rem)]">
              <Experience />
              <div className="relative z-20 flex flex-col justify-between border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] lg:-mt-[100vh] lg:min-h-[calc(100vh-4rem)]">
                <Contact />
                <Footer />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
