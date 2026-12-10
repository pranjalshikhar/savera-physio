"use client";

import { useState } from "react";
import { site } from "@/lib/site";

type Status = "idle" | "sending" | "sent" | "error";

const needs = [
  "Back, neck or joint pain",
  "After surgery or fracture",
  "Stroke or neurological recovery",
  "Sports injury",
  "Elderly care and mobility",
  "Child development",
  "Something else",
];

const field = "h-12 w-full rounded-lg border-[1.5px] border-[#b7cdca] bg-white px-3 text-base text-ink";

export function LeadForm({ defaultNeed, source = "website" }: { defaultNeed?: string; source?: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setError("");
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    if (data.company) { setStatus("sent"); return; } // honeypot
    try {
      if (site.leadEndpoint) {
        const res = await fetch(site.leadEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ name: data.name, phone: data.phone, need: data.need, source }),
        });
        if (!res.ok) throw new Error("Could not send your request. Please call us instead.");
      } else if (site.whatsapp) {
        const text = `Hi, I'd like to book a home physiotherapy visit.\nName: ${data.name}\nPhone: ${data.phone}\nNeed: ${data.need}`;
        window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
      } else {
        window.location.href = `mailto:${site.email}?subject=${encodeURIComponent("Home physiotherapy visit request")}&body=${encodeURIComponent(`Name: ${data.name}\nPhone: ${data.phone}\nNeed: ${data.need}`)}`;
      }
      setStatus("sent");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="rounded-xl bg-tint p-5 font-medium leading-relaxed text-teal-dark">
        Thanks, your request is in. We'll call you shortly to confirm your visit.
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4" noValidate={false}>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="name" className="text-sm font-semibold">Full name</label>
        <input id="name" name="name" required minLength={2} maxLength={80} autoComplete="name" className={field} />
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="phone" className="text-sm font-semibold">Mobile number</label>
        <input id="phone" name="phone" type="tel" required inputMode="numeric" pattern="[6-9][0-9]{9}" title="10-digit Indian mobile number" autoComplete="tel-national" className={field} />
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="need" className="text-sm font-semibold">What do you need help with?</label>
        <select id="need" name="need" defaultValue={defaultNeed ?? needs[0]} className={field}>
          {needs.map((n) => (
            <option key={n}>{n}</option>
          ))}
        </select>
      </div>
      {/* Honeypot: hidden from people, filled by bots */}
      <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      {status === "error" && (
        <p role="alert" className="text-sm font-medium text-red-700">{error}</p>
      )}
      <button
        type="submit"
        disabled={status === "sending"}
        className="min-h-12 rounded-full bg-teal font-semibold text-white transition hover:bg-teal-dark disabled:opacity-60"
      >
        {status === "sending" ? "Sending…" : "Request a call back"}
      </button>
    </form>
  );
}
