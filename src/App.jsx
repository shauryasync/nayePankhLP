import Navbar from "./components/layout/Navbar";

function App() {
  return (
    <div className="min-h-screen bg-stone-50">
      <Navbar />

      <main className="pt-20">
        <section
          id="home"
          className="flex min-h-screen items-center justify-center"
        >
          <h1 className="text-4xl font-bold text-stone-700"></h1>
        </section>
      </main>
    </div>
  );
}

export default App;
