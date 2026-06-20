import Navbar from "./components/layout/Navbar";
import Hero from "./components/sections/Hero";

function App() {
  return (
    <div className="min-h-screen bg-stone-50">
      <Navbar />

      <main className="pt-20">
        <Hero />
      </main>
    </div>
  );
}

export default App;
