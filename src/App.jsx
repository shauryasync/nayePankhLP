import Navbar from "./components/layout/Navbar";
import Hero from "./components/sections/Hero";
import Motive from "./components/sections/Motive";

function App() {
  return (
    <div className="min-h-screen bg-stone-50">
      <Navbar />

      <main className="pt-20">
        <Hero />
        <Motive />
      </main>
    </div>
  );
}

export default App;
