import Image from "next/image";
import { AGENCY_PROFILE } from "../lib/clinic-data";

export default function Hero() {
  return (
    <section id="top" className="border-b border-slate-200 bg-white">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="lg:col-span-6">
          <p className="text-xs font-semibold tracking-wider text-green-700 uppercase">
            {AGENCY_PROFILE.location}
          </p>

          <h1 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Specialist Cattle Health &amp; Precision Cow Breeding.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600">
            <strong className="font-semibold text-slate-900">{AGENCY_PROFILE.name}</strong> brings together licensed bovine veterinarians, theriogenologists, surgeons, and AI technicians—led by{" "}
            <strong className="font-semibold text-slate-900">Dr. Yusuf Salihu</strong>—to deliver structured breeding programs, ultrasound diagnostics, and mobile herd care across Adamawa State.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-lg bg-green-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-green-800"
            >
              Book Veterinary Dispatch
            </a>
            <a
              href="#professionals"
              className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition-colors hover:border-slate-400 hover:bg-slate-50"
            >
              Meet the Team
            </a>
          </div>

          <dl className="mt-10 grid grid-cols-3 gap-6 border-t border-slate-200 pt-6">
            <div>
              <dt className="text-xs font-medium text-slate-500">Diagnostics</dt>
              <dd className="mt-1 text-sm font-semibold text-slate-900">35-Day Ultrasound</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-500">Genetics</dt>
              <dd className="mt-1 text-sm font-semibold text-slate-900">Timed AI &amp; Sires</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-500">Coverage</dt>
              <dd className="mt-1 text-sm font-semibold text-slate-900">21 Adamawa LGAs</dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-6">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
            <Image
              src="/images/hero-vet-cattle.jpg"
              alt="Lead veterinarian Dr. Yusuf Salihu examining a White Fulani Bunaji cow on pasture in Adamawa State"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
