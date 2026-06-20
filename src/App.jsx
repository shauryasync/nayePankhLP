import Navbar from "./components/layout/Navbar";
import Hero from "./components/sections/Hero";
import Motive from "./components/sections/Motive";
import Programs from "./components/sections/Programs";
import ImpactStats from "./components/sections/ImpactStats";
import Testimonials from "./components/sections/Testimonials";
import Gallery from "./components/sections/Gallery";
import Footer from "./components/layout/Footer";

function App() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-stone-50 text-stone-800 transition-colors duration-300 dark:bg-stone-950 dark:text-stone-100">
      <Navbar />

      <main className="pt-20">
        <Hero />
        <Motive />
        <Programs />
        <ImpactStats />
        <Testimonials />
        <Gallery />
      </main>
      <Footer />
    </div>
  );
}

export default App;
