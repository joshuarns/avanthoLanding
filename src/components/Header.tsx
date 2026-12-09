import { site } from "@/lib/site";
import { MapMarkerIcon, PhoneSquareIcon } from "./icons";

export function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-20 px-5 lg:px-[50px]">
      <div className="flex min-h-[83px] items-center justify-between gap-6">
        <ul className="hidden items-center gap-6 text-sm text-white lg:flex">
          <li className="flex items-center gap-2.5">
            <MapMarkerIcon className="size-[15px] text-sky" />
            {site.location}
          </li>
          <li>
            <a href={site.phoneHref} className="flex items-center gap-2.5 hover:text-sky">
              <PhoneSquareIcon className="size-[17px] text-sky" />
              {site.phone}
            </a>
          </li>
        </ul>

        <a
          href={site.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="ml-auto rounded-[25px] bg-whatsapp px-[30px] py-2.5 text-center text-[17px] leading-[19px] font-semibold text-white transition-colors hover:bg-[#1ebe5a]"
        >
          ¡Envíanos Un
          <br />
          WhatsApp!
        </a>
      </div>
    </header>
  );
}
