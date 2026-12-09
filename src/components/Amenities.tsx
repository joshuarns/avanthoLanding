import Image from "next/image";

const amenities = [
  { title: "Alberca", icon: "/images/Antaro-Amenidades-Alberca-azul-1-1.png", ring: "border-navy" },
  { title: "Asador", icon: "/images/Antaro-Amenidades-Asadores-2.png", ring: "border-sky" },
  { title: "Casa Club", icon: "/images/Antaro-Amenidades-CasaClub-azul-1.png", ring: "border-navy" },
  { title: "Juegos Infantiles", icon: "/images/Antaro-Amenidades-JuegosInfantiles-1.png", ring: "border-sky" },
  { title: "Canchas Usos Multiples", icon: "/images/Antaro-Amenidades-CanchasMultiusos-azul-1.png", ring: "border-navy" },
];

export function Amenities() {
  return (
    <section className="relative z-10 px-5 pb-[50px] lg:px-[50px]">
      <div className="-mt-[77px] bg-white px-5 pt-10 text-center lg:px-0">
        <h2 className="text-[25px] leading-[1.3] font-black text-ink">Amenidades</h2>
        <span className="mx-auto mt-[35px] block h-[5px] w-[93px] bg-navy" aria-hidden="true" />
        <p className="mx-auto mt-[35px] max-w-[795px]">
          En Avantho pensamos siempre en tu comodidad, por lo que ponemos a tu disposicion diversas amenidades
        </p>

        <ul className="mt-11 mb-[26px] grid grid-cols-1 gap-y-10 sm:grid-cols-3 lg:grid-cols-5 lg:gap-5">
          {amenities.map(({ title, icon, ring }) => (
            <li key={title} className="flex flex-col items-center px-2.5">
              <Image
                src={icon}
                alt=""
                width={107}
                height={107}
                className={`size-[107px] rounded-full border-[3px] ${ring}`}
              />
              <h3 className="mt-[15px] text-[23px] leading-[1.3] font-black text-ink">{title}</h3>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
