"use client";

import { useActionState } from "react";
import { sendContact, type ContactState } from "@/app/actions";

const initialState: ContactState = { status: "idle" };

const fieldClass =
  "block w-full rounded-[5px] border border-line bg-white py-1.5 pr-3 pl-[30px] text-base leading-6 text-black outline-none focus:border-sky focus:ring-2 focus:ring-sky/30";

export function ContactForm() {
  const [state, formAction, pending] = useActionState(sendContact, initialState);

  const error = (name: keyof NonNullable<ContactState["errors"]>) =>
    state.errors?.[name] ? (
      <span id={`${name}-error`} className="mt-1 block text-sm text-[#ff6b6b]">
        {state.errors[name]}
      </span>
    ) : null;

  return (
    <form action={formAction} noValidate className="flex flex-col gap-5" aria-label="Formulario de contacto">
      <div>
        <label htmlFor="nombre" className="sr-only">Nombre Completo</label>
        <input id="nombre" name="nombre" type="text" placeholder="Nombre Completo" autoComplete="name"
          required aria-invalid={!!state.errors?.nombre} aria-describedby="nombre-error" className={`${fieldClass} h-[50px]`} />
        {error("nombre")}
      </div>
      <div>
        <label htmlFor="email" className="sr-only">Correo Electrónico</label>
        <input id="email" name="email" type="email" placeholder="Correo Electrónico" autoComplete="email"
          required aria-invalid={!!state.errors?.email} aria-describedby="email-error" className={`${fieldClass} h-[50px]`} />
        {error("email")}
      </div>
      <div>
        <label htmlFor="telefono" className="sr-only">Teléfono</label>
        <input id="telefono" name="telefono" type="tel" placeholder="Teléfono" autoComplete="tel"
          required aria-invalid={!!state.errors?.telefono} aria-describedby="telefono-error" className={`${fieldClass} h-[50px]`} />
        {error("telefono")}
      </div>
      <div>
        <label htmlFor="mensaje" className="sr-only">Mensaje</label>
        <textarea id="mensaje" name="mensaje" placeholder="Mensaje" rows={6}
          className={`${fieldClass} h-[176px] resize-y pt-[15px]`} />
      </div>
      <button
        type="submit"
        disabled={pending}
        className="h-[47px] w-full cursor-pointer rounded-[5px] bg-sky px-[72px] text-[15px] tracking-[1.5px] text-white uppercase transition-colors hover:bg-navy disabled:cursor-wait disabled:opacity-70"
      >
        {pending ? "Enviando…" : "Enviar"}
      </button>
      {state.message ? (
        <p
          role="status"
          className={`rounded-[5px] border px-4 py-2 text-[15px] text-white ${
            state.status === "success" ? "border-whatsapp" : "border-[#ffb900]"
          }`}
        >
          {state.message}
        </p>
      ) : null}
    </form>
  );
}
