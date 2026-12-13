import { Route, Routes } from "react-router-dom";
import { Providers } from "./lib/context";
import { Cursor, Preloader, RainCanvas, SoundToggle } from "./components/Ambient";
import { Footer, Nav } from "./components/Chrome";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import ChaiStudio from "./pages/ChaiStudio";
import Cafe from "./pages/Cafe";
import Reviews from "./pages/Reviews";
import Visit from "./pages/Visit";

export default function App() {
  return (
    <Providers>
      <Cursor />
      <RainCanvas />
      <Preloader />
      <Nav />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/chai-studio" element={<ChaiStudio />} />
          <Route path="/the-cafe" element={<Cafe />} />
          <Route path="/reviews" element={<Reviews />} />
          <Route path="/visit" element={<Visit />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
      <SoundToggle />
    </Providers>
  );
}
