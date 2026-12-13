"use client";

import { useId, useState, type FormEvent } from "react";
import { cabins } from "@/data/site";
import { whatsappTextLink } from "@/lib/whatsapp";
import { WhatsappIcon } from "./icons";

/** "2026-01-15" → "15/01/2026" */
const fmt = (d: string) => (d ? d.split("-").reverse().join("/") : "");

/**
 * Mini formulario que NO envía nada a un servidor:
 * arma el texto y abre WhatsApp con todo completo.
 */
export function ContactForm() {
  const id = useId();
  const [form, setForm] = useState({ nombre: "", entrada: "", salida: "", personas: "2", cabana: "" });
  const set = (k: keyof typeof form) => (e: { target: { value: string } }) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cabana = cabins.find((c) => c.id === form.cabana);
    const lines = [
      `Hola! ${form.nombre ? `Soy ${form.nombre.trim()}. ` : ""}Quería consultar disponibilidad en Cabañas Tierrafiel.`,
      form.entrada && `Entrada: ${fmt(form.entrada)}`,
      form.salida && `Salida: ${fmt(form.salida)}`,
      `Personas: ${form.personas}`,
      cabana ? `Cabaña: ${cabana.name.toLowerCase()} (${cabana.capacity})` : "Cabaña: la que esté disponible",
    ].filter(Boolean);
    window.open(whatsappTextLink(lines.join("\n")), "_blank", "noopener,noreferrer");
  };

  const field =
    "mt-1.5 block min-h-12 w-full rounded-sm border border-bisonte/50 bg-crema px-3.5 text-base text-tinta placeholder:text-bisonte-texto/70 focus:border-bosque focus:outline-none focus-visible:ring-2 focus-visible:ring-bosque/30";
  const label = "text-xs font-medium tracking-[0.14em] text-bisonte-texto uppercase";

  return (
    <form onSubmit={onSubmit} className="mt-7 grid gap-5 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <label htmlFor={`${id}-nombre`} className={label}>
          Nombre
        </label>
        <input id={`${id}-nombre`} className={field} value={form.nombre} onChange={set("nombre")} autoComplete="given-name" placeholder="Tu nombre" />
      </div>
      <div>
        <label htmlFor={`${id}-entrada`} className={label}>
          Entrada
        </label>
        <input id={`${id}-entrada`} type="date" className={field} value={form.entrada} onChange={set("entrada")} required />
      </div>
      <div>
        <label htmlFor={`${id}-salida`} className={label}>
          Salida
        </label>
        <input
          id={`${id}-salida`}
          type="date"
          className={field}
          value={form.salida}
          min={form.entrada || undefined}
          onChange={set("salida")}
          required
        />
      </div>
      <div>
        <label htmlFor={`${id}-personas`} className={label}>
          Personas
        </label>
        <select id={`${id}-personas`} className={field} value={form.personas} onChange={set("personas")}>
          {[1, 2, 3, 4, 5].map((n) => (
            <option key={n} value={n}>
              {n}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor={`${id}-cabana`} className={label}>
          Cabaña
        </label>
        <select id={`${id}-cabana`} className={field} value={form.cabana} onChange={set("cabana")}>
          <option value="">Cualquiera</option>
          {cabins.map((c) => (
            <option key={c.id} value={c.id}>
              {c.shortName} ({c.capacity})
            </option>
          ))}
        </select>
      </div>
      <button type="submit" className="btn-primary sm:col-span-2">
        <WhatsappIcon className="size-4" />
        Enviar consulta por WhatsApp
      </button>
    </form>
  );
}
