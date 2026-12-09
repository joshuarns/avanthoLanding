import Image from "next/image";
import { site } from "@/lib/site";

export function LiveIn() {
  return (
    <section className="relative isolate overflow-hidden px-5 pt-[100px] pb-[60px] text-center lg:px-[50px]">
      <Image src="/images/avantho-04.jpg" alt="" fill sizes="100vw" className="-z-20 object-cover" />
      <div className="absolute inset-0 -z-10 bg-black/50" aria-hidden="true" />

      <h2 className="text-[30px] leading-[1.3] font-black text-white lg:text-[37px]">
        Vive en el mejor lugar, Vive en...
      </h2>
      <Image
        src={site.logo.src}
        alt="Avantho residencial"
        width={340}
        height={235}
        className="mx-auto mt-5 h-auto w-[240px] lg:w-[340px]"
      />
      <span className="mx-auto mt-[35px] mb-4 block h-[5px] w-[85px] bg-sky" aria-hidden="true" />
    </section>
  );
}
