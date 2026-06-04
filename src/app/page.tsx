import Navbar from '../components/layout/Navbar';
import Hero from '../components/sections/Hero';
import Services from '../components/sections/Services';
import Showcase from '../components/sections/Showcase';
import Pricing from '../components/sections/Pricing';
import HowItWorks from '../components/sections/HowItWorks';
import Footer from '../components/layout/Footer';

const HomePage = () => {
  return (
    <div className="flex min-h-screen flex-col bg-white overflow-x-hidden selection:bg-blue-600 selection:text-white">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Services />
        <Showcase />
        <Pricing />
        <HowItWorks />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
