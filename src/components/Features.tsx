import Image from "next/image";
import { CheckCircleIcon } from "./icons";

const features = [
  "Acabados de Primera.",
  "Pintura con vitromuros.",
  "Ubicación de gran plusvalía.",
  "Residencial privada.",
  "Vigilancia 24 hrs.",
  "Área común con amenidades.",
];

const photos = [
  { src: "/images/sala-1.png", alt: "Sala" },
  { src: "/images/recamara-principal-7.png", alt: "Recámara principal" },
  { src: "/images/comedor-cocina-1.png", alt: "Comedor y cocina" },
  { src: "/images/bano-completo-1.png", alt: "Baño completo" },
];

export function Features() {
  return (
    <section className="reveal-up px-5 pt-[50px] pb-[55px] lg:px-[50px]">
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-0">
        <div className="lg:px-[25px]">
          <h2 className="text-[13px] leading-[1.3] font-semibold tracking-[1.5px] text-body uppercase">
            Tu mejor opción
          </h2>
          <h2 className="mt-5 text-[34px] leading-[1.3] font-black text-ink lg:text-[45px]">
            Tu hogar, tu estilo, tu historia
          </h2>
          <span className="mt-[35px] block h-[5px] w-[61px] bg-navy" aria-hidden="true" />
          <p className="mt-[35px] border-l border-body pl-2.5 text-[22px] leading-[29px] lg:text-[25px]">
            ¡Bienvenido al nuevo y emocionante Avantho residencial en Soledad de Graciano Sánchez, San Luis Potosí.
          </p>
          <div className="mt-[35px] space-y-3.5 text-[18px] leading-[23px] text-black">
            <p>
              Imagina tu vida en un lugar donde la tranquilidad abraza la naturaleza con más de 3,000 m2 de áreas
              verdes, donde cada día es una nueva oportunidad para vivir tus sueños sin el caos de la ciudad.
            </p>
            <p>
              Avantho es el lugar perfecto para crear un hogar excepcional con alta conectividad y una verdadera
              sensación de privacidad.
            </p>
          </div>
          <ul className="mt-[35px] grid grid-flow-col grid-rows-6 gap-x-[43px] gap-y-[15px] sm:grid-rows-3 sm:[grid-template-columns:276px_276px]">
            {features.map((f) => (
              <li key={f} className="flex items-center gap-2.5">
                <CheckCircleIcon className="size-[17px] shrink-0 text-sky" />
                {f}
              </li>
            ))}
          </ul>
        </div>

        {/* Mosaico escalonado: la columna derecha baja 50px */}
        <div className="grid grid-cols-2 content-start gap-x-6 gap-y-[26px] pb-[50px] lg:px-[25px]">
          {photos.map((p, i) => (
            <Image
              key={p.src}
              src={p.src}
              alt={p.alt}
              width={294}
              height={275}
              sizes="(min-width: 1024px) 294px, 50vw"
              className={`aspect-[294/275] h-auto w-full object-cover ${i % 2 === 1 ? "translate-y-[50px]" : ""}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
