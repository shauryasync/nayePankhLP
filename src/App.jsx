import Navbar from "./components/layout/Navbar";
import Hero from "./components/sections/Hero";
import Motive from "./components/sections/Motive";
import Programs from "./components/sections/Programs";
import ImpactStats from "./components/sections/ImpactStats";
import Testimonials from "./components/sections/Testimonials";
function App() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-stone-50">
      <Navbar />

      <main className="pt-20">
        <Hero />
        <Motive />
        <Programs />
        <ImpactStats />
        <Testimonials />
      </main>
    </div>
  );
}

export default App;
