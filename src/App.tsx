import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Benefits } from "./components/Benefits";
import { Process } from "./components/Process";
import { Flavors } from "./components/Flavors";
import { Ingredients } from "./components/Ingredients";
import { Faq } from "./components/Faq";
import { Preorder } from "./components/Preorder";
import { Footer } from "./components/Footer";

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Benefits />
        <Process />
        <Flavors />
        <Ingredients />
        <Faq />
        <Preorder />
      </main>
      <Footer />
    </>
  );
}

export default App;
