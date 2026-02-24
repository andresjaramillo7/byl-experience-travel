"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { siteConfig } from "@/config/site";
import { leadSchema, type LeadFormData } from "@/lib/validations/lead";
import { Button } from "@/components/ui/Button";

const inlineInputClasses =
  "w-full border-0 border-b border-neutral-300 bg-transparent px-0 py-1.5 text-foreground placeholder:text-neutral-400 focus:border-foreground focus:outline-none focus:ring-0 sm:w-auto sm:min-w-[140px] transition-colors duration-200";

export function LeadForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const { formState: { errors }, handleSubmit, register } = useForm<LeadFormData>({
    resolver: zodResolver(leadSchema),
    defaultValues: { name: "", email: "", phone: "", message: "", honeypot: "" },
  });

  const { fields, labels, messages } = siteConfig.form;

  const l = labels || {};
  const m = messages || {};

  async function onSubmit(data: LeadFormData) {
    setStatus("loading");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        setStatus("error");
        return;
      }
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-lg border border-neutral-200 bg-neutral-50 p-6 text-center">
        <p className="text-foreground">{m.success || "Gracias. Nos pondremos en contacto contigo pronto."}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
      <div style={{ display: "none" }} aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input
          id="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("honeypot")}
        />
      </div>

      <div className="flex flex-col gap-1 text-base leading-relaxed text-foreground">
        <span className="flex flex-wrap items-center gap-1.5">
          <span>Hola, soy</span>
          {fields.name ? (
            <>
              <input
                id="name"
                type="text"
                inputMode="text"
                placeholder="Tu nombre"
                autoComplete="name"
                aria-label={l.name || "Nombre"}
                className={`${inlineInputClasses} ${errors.name ? "border-red-400" : ""}`}
                {...register("name")}
              />
            </>
          ) : null}
        </span>

        <span className="flex flex-wrap items-center gap-1.5">
          <span>Mi correo es</span>
          {fields.email ? (
            <>
              <input
                id="email"
                type="email"
                inputMode="email"
                placeholder="tu@correo.com"
                autoComplete="email"
                aria-label={l.email || "Correo electrónico"}
                className={`${inlineInputClasses} ${errors.email ? "border-red-400" : ""}`}
                {...register("email")}
              />
            </>
          ) : null}
        </span>

        <span className="flex flex-wrap items-center gap-1.5">
          <span>Mi teléfono</span>
          {fields.phone ? (
            <>
              <input
                id="phone"
                type="tel"
                inputMode="tel"
                placeholder="55 1234 5678"
                autoComplete="tel"
                aria-label={l.phone || "Teléfono"}
                className={`${inlineInputClasses} ${errors.phone ? "border-red-400" : ""}`}
                {...register("phone")}
              />
            </>
          ) : null}
        </span>

        <span className="flex flex-wrap items-start gap-1.5">
          <span>Busco</span>
          {fields.message ? (
            <textarea
              id="message"
              placeholder="persianas motorizadas para sala…"
              rows={2}
              aria-label={l.message || "Mensaje"}
              className="w-full resize-none border-0 border-b border-neutral-300 bg-transparent px-0 py-1.5 text-foreground placeholder:text-neutral-400 focus:border-foreground focus:outline-none focus:ring-0 transition-colors duration-200"
              {...register("message")}
            />
          ) : null}
        </span>
      </div>

      <div className="flex flex-col gap-2">
        {errors.name?.message ? (
          <p className="text-xs text-red-500" role="alert">{errors.name.message}</p>
        ) : null}
        {errors.email?.message ? (
          <p className="text-xs text-red-500" role="alert">{errors.email.message}</p>
        ) : null}
        {errors.phone?.message ? (
          <p className="text-xs text-red-500" role="alert">{errors.phone.message}</p>
        ) : null}
        {errors.message?.message ? (
          <p className="text-xs text-red-500" role="alert">{errors.message.message}</p>
        ) : null}
        {status === "error" ? (
          <p className="text-sm text-neutral-500">{m.error || "Algo salió mal. Por favor, intenta de nuevo."}</p>
        ) : null}
      </div>

      <div className="flex flex-col gap-3">
        <Button type="submit" disabled={status === "loading"}>
          {status === "loading" ? (m.loading || "Enviando…") : (l.submit || "Solicitar asesoría")}
        </Button>
        <p className="text-xs text-neutral-400">Usaremos tus datos solo para contactarte.</p>
      </div>
    </form>
  );
}
