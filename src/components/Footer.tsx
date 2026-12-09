import Image from "next/image";
import { site } from "@/lib/site";
import { MapMarkerOutlineIcon } from "./icons";

export function Footer() {
  return (
    <footer className="border-t-[10px] border-sky bg-navy px-5 pt-[50px] pb-[25px] lg:px-[50px]">
      <div className="pt-2.5 text-center">
        <Image src={site.logo.src} alt="Avantho residencial" width={196} height={136} className="mx-auto h-auto w-[196px]" />
        <p className="mt-5 text-white">
          Imagina tu vida en un lugar donde la tranquilidad se encuentra con la modernidad…
        </p>
        <p className="mt-[18px] flex items-center justify-center gap-2.5 text-white">
          <MapMarkerOutlineIcon className="size-[19px] shrink-0 text-sky" />
          {site.location}
        </p>
      </div>

      <div className="mt-[50px] flex flex-col items-center justify-between gap-3 border-t border-body px-2.5 pt-[25px] text-white sm:flex-row">
        <p>Derechos Reservados - AVANTHO 2025</p>
        <a href={site.privacyHref} target="_blank" rel="noopener noreferrer" className="hover:text-sky">
          Aviso de Privacidad
        </a>
      </div>
    </footer>
  );
}
