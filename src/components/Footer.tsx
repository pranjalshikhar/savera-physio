import Link from "next/link";
import { services } from "@/lib/services";
import { areas } from "@/lib/areas";
import { phoneDisplay, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-ink text-[#c5dad8]">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 text-sm sm:px-6 md:grid-cols-4">
        <div className="space-y-2">
          <p className="font-display text-xl font-bold text-white">{site.name}</p>
          <p>{site.tagline}</p>
          <p>
            <a href={`tel:${site.phone}`} className="underline">{phoneDisplay}</a>
          </p>
          <p>
            <a href={`mailto:${site.email}`} className="underline">{site.email}</a>
          </p>
          <p>{site.address}</p>
        </div>
        <div>
          <p className="mb-3 font-semibold text-white">Services</p>
          <ul className="space-y-2">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="hover:text-white">{s.name}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-2">
          <p className="mb-3 font-semibold text-white">Areas we serve in Pune</p>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2 sm:grid-cols-3">
            {areas.map((a) => (
              <li key={a.slug}>
                <Link href={`/areas/${a.slug}`} className="hover:text-white">{a.name}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/15">
        <p className="mx-auto max-w-6xl px-4 py-6 text-xs leading-relaxed sm:px-6">
          Physiotherapy supports, and does not replace, medical care. If you have severe pain, chest pain, sudden weakness or trouble breathing, seek emergency help.
          © {new Date().getFullYear()} {site.name}.
        </p>
      </div>
    </footer>
  );
}
