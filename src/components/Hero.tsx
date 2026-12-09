import Image from "next/image";
import { site } from "@/lib/site";
import { ContactForm } from "./ContactForm";
import { HeroSlideshow } from "./HeroSlideshow";

export function Hero() {
  return (
    <section id="content" className="relative isolate overflow-hidden">
      <HeroSlideshow />

      <div className="relative grid gap-10 px-5 pt-[110px] pb-[120px] lg:grid-cols-2 lg:gap-0 lg:pt-[68px] lg:pr-[7%] lg:pb-[10%] lg:pl-[8%]">
        {/* Columna de texto */}
        <div className="lg:pt-[37px] lg:pr-[25px]">
          <Image
            src={site.logo.src}
            alt="Avantho residencial"
            width={203}
            height={141}
            preload
            className="h-auto w-[160px] lg:w-[203px]"
          />
          <h1 className="mt-5 text-[40px] leading-[1.3] font-black text-white lg:text-[60px]">
            Espacio para crecer
          </h1>
          <span className="mt-[35px] block h-[5px] w-[58px] bg-sky" aria-hidden="true" />
          <div className="mt-[35px] space-y-3.5 border-l border-white pl-[25px] text-[20px] leading-[27px] text-white lg:text-[25px]">
            <p>
              ¿Cansado del ruido de la ciudad? En Avantho, la tranquilidad es tu nuevo vecino. Imagina vivir
              conectado con todo lo que necesitas, pero lejos del caos.
            </p>
            <p>¡Descubre la paz que te espera y da el primer paso hacia tu hogar ideal!</p>
          </div>
        </div>

        {/* Formulario */}
        <div className="rounded-[30px] border border-sky/60 bg-ink/58 p-6 lg:p-[36px] lg:pb-[88px]">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
