import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Impact from './components/Impact';
import Projects from './components/Projects';
import Architecture from './components/Architecture';
import Experience from './components/Experience';
import SRESection from './components/SRESection';
import TechStack from './components/TechStack';
import Blog from './components/Blog';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';

export default function App() {
  return (
    <>
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Impact />
        <Projects />
        <Architecture />
        <Experience />
        <SRESection />
        <TechStack />
        <Blog />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
