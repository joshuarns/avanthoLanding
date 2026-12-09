import { Amenities } from "@/components/Amenities";
import { BackToTop } from "@/components/BackToTop";
import { Features } from "@/components/Features";
import { Footer } from "@/components/Footer";
import { Gallery } from "@/components/Gallery";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { LiveIn } from "@/components/LiveIn";

export default function Home() {
  return (
    <>
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-white focus:p-2"
      >
        Ir al contenido
      </a>
      <div className="relative">
        <Header />
        <main>
          <Hero />
          <Amenities />
          <LiveIn />
          <Features />
          <Gallery />
        </main>
      </div>
      <Footer />
      <BackToTop />
    </>
  );
}
