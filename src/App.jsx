import Header from "./components/Header";
import Home from "./pages/Home";

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Header />

      <main className="bg-white">
        <Home />
      </main>
    </div>
  );
}

export default App;
