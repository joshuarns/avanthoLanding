"use client";

import Autoplay from "embla-carousel-autoplay";
import useEmblaCarousel from "embla-carousel-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "./icons";

const photos = [
  { src: "/images/sala-2.png", alt: "Sala", w: 1000, h: 750 },
  { src: "/images/pb.jpg", alt: "Plano de planta baja", w: 1000, h: 1333 },
  { src: "/images/comedor-cocina-3.png", alt: "Comedor y cocina", w: 1000, h: 750 },
  { src: "/images/medio-bano-1.png", alt: "Medio baño", w: 1000, h: 1333 },
  { src: "/images/recamara-pb-1.png", alt: "Recámara en planta baja", w: 1000, h: 750 },
];

export function Gallery() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" }, [
    Autoplay({ delay: 5000, stopOnInteraction: false, stopOnMouseEnter: true }),
  ]);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const prev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const next = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (lightbox !== null && !d.open) d.showModal();
    if (lightbox === null && d.open) d.close();
  }, [lightbox]);

  const step = (dir: 1 | -1) =>
    setLightbox((i) => (i === null ? i : (i + dir + photos.length) % photos.length));

  return (
    <section aria-label="Galería" className="px-5 pb-[100px] lg:px-[50px]">
      <div className="relative px-[30px] lg:pr-[55px]">
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="-ml-5 flex touch-pan-y">
            {photos.map((p, i) => (
              <div key={p.src} className="min-w-0 shrink-0 grow-0 basis-full pl-5 sm:basis-1/2 lg:basis-1/3">
                <button
                  type="button"
                  onClick={() => setLightbox(i)}
                  className="block aspect-square w-full cursor-zoom-in overflow-hidden"
                  aria-label={`Ampliar imagen: ${p.alt}`}
                >
                  <Image
                    src={p.src}
                    alt={p.alt}
                    width={400}
                    height={400}
                    sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                    className="size-full object-cover"
                  />
                </button>
              </div>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={prev}
          aria-label="Anterior"
          className="absolute top-1/2 left-0 -translate-y-1/2 cursor-pointer text-navy hover:text-sky"
        >
          <ChevronLeftIcon className="size-[30px]" />
        </button>
        <button
          type="button"
          onClick={next}
          aria-label="Siguiente"
          className="absolute top-1/2 right-0 -translate-y-1/2 cursor-pointer text-navy lg:right-[25px] hover:text-sky"
        >
          <ChevronRightIcon className="size-[30px]" />
        </button>
      </div>

      <dialog
        ref={dialogRef}
        onClose={() => setLightbox(null)}
        onClick={(e) => e.target === e.currentTarget && setLightbox(null)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        className="m-auto max-h-none max-w-none bg-transparent p-0 backdrop:bg-black/90"
      >
        {lightbox !== null && (
          <div className="relative flex h-[100dvh] w-[100vw] items-center justify-center p-4 sm:p-16">
            <Image
              src={photos[lightbox].src}
              alt={photos[lightbox].alt}
              width={photos[lightbox].w}
              height={photos[lightbox].h}
              sizes="100vw"
              className="max-h-full w-auto max-w-full object-contain"
            />
            <button
              type="button"
              onClick={() => setLightbox(null)}
              aria-label="Cerrar"
              className="absolute top-4 right-5 cursor-pointer text-4xl leading-none text-white/80 hover:text-white"
            >
              ×
            </button>
            <button type="button" onClick={() => step(-1)} aria-label="Imagen anterior"
              className="absolute top-1/2 left-2 -translate-y-1/2 cursor-pointer text-white/80 hover:text-white">
              <ChevronLeftIcon className="size-10" />
            </button>
            <button type="button" onClick={() => step(1)} aria-label="Imagen siguiente"
              className="absolute top-1/2 right-2 -translate-y-1/2 cursor-pointer text-white/80 hover:text-white">
              <ChevronRightIcon className="size-10" />
            </button>
          </div>
        )}
      </dialog>
    </section>
  );
}
