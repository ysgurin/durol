import Image from "next/image";
import { PROFESSIONALS } from "../lib/clinic-data";
import { MailIcon, PhoneIcon } from "./Icons";

export default function ProfessionalsSection() {
  return (
    <section
      id="professionals"
      className="border-b border-slate-200 bg-white py-16 md:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-green-700 uppercase">
            Veterinary Team
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Meet Our Livestock Professionals
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
            Book through our central dispatch desk or contact a specialist
            directly for follow-up herd care across.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {PROFESSIONALS.map((person) => (
            <article
              key={person.id}
              className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white sm:flex-row"
            >
              <div className="relative aspect-[4/4] shrink-0 bg-slate-100 sm:aspect-auto sm:w-44">
                <Image
                  src={person.photoSrc}
                  alt={`${person.name} — ${person.role}`}
                  fill
                  sizes="(max-width: 640px) 100vw, 176px"
                  className="object-cover object-top"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <p className="text-xs font-semibold text-green-700">
                    {person.role}
                  </p>
                  <h3 className="mt-1 text-lg font-semibold text-slate-900">
                    {person.name}
                  </h3>
                  <p className="text-xs text-slate-500">{person.credentials}</p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {person.bio}
                  </p>
                </div>

                <div className="mt-4 space-y-1.5 border-t border-slate-100 pt-3.5 text-xs">
                  <a
                    href={`tel:${person.phone.replace(/\s+/g, "")}`}
                    className="flex items-center gap-2 font-medium text-slate-700 hover:text-green-700"
                  >
                    <PhoneIcon className="h-3.5 w-3.5 text-green-700" />
                    <span>{person.phone}</span>
                  </a>
                  <a
                    href={`mailto:${person.email}`}
                    className="flex items-center gap-2 font-medium text-slate-700 hover:text-green-700"
                  >
                    <MailIcon className="h-3.5 w-3.5 shrink-0 text-green-700" />
                    <span className="truncate">{person.email}</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
