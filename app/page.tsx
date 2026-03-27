import Header from './components/Header';
import Hero from './components/Hero';
import BridgeExperience from './components/BridgeExperience';
import FutureInterpretation from './components/FutureInterpretation';
import Footer from './components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <BridgeExperience />
      <FutureInterpretation />
      <Footer />
    </div>
  );
}
