import Header from './components/Header';
import Hero from './components/Hero';
import Journey from './components/Journey';
import PersonalTouch from './components/PersonalTouch';
import Services from './components/Services';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <Journey />
      <PersonalTouch />
      <Services />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
