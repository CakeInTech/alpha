import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CustomsClearance from './components/CustomsClearance';
import FreightForwarding from './components/FreightForwarding';
import Services from './components/Services';
import AboutUs from './components/AboutUs';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-background-50">
      <Navbar />
      <main>
        <Hero />
        <CustomsClearance />
        <AboutUs />
        <Services />
        <FreightForwarding />
        <Contact />
        <Footer />
      </main>
    </div>
  );
}
