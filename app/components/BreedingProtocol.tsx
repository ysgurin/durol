import { BREEDING_STEPS } from "../lib/clinic-data";

const BREED_TARGETS = [
  {
    name: "Adamawa Gudali",
    note: "Selected for heavy weaning weights, tick resilience, and calm temperament.",
  },
  {
    name: "White Fulani (Bunaji)",
    note: "Reliable fertility under savannah grazing paired with udder-health selection.",
  },
  {
    name: "F1 Dairy Crossbreeds",
    note: "Bunaji or Gudali dams bred via Artificial Insemination to vetted dairy sires.",
  },
];

export default function BreedingProtocol() {
  return (
    <section id="breeding" className="border-b border-slate-200 bg-white py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wider text-green-700 uppercase">
              Breeding &amp; Genetics Program
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              From Estrus Synchronization to Verified Calf Delivery
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              Planned cow breeding eliminates guesswork, shortens unproductive dry periods, and upgrades herd genetics without risking sexually transmitted infections from unscreened bulls.
            </p>

            <div className="mt-8 border-t border-slate-200 pt-6">
              <h3 className="text-sm font-semibold text-slate-900">
                Breeds &amp; Crosses Supported
              </h3>
              <dl className="mt-4 space-y-4">
                {BREED_TARGETS.map((breed) => (
                  <div key={breed.name}>
                    <dt className="text-sm font-semibold text-slate-800">{breed.name}</dt>
                    <dd className="mt-0.5 text-xs leading-relaxed text-slate-600">{breed.note}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {BREEDING_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-xl border border-slate-200 bg-slate-50 p-6"
              >
                <span className="text-xs font-bold tracking-wider text-green-700 uppercase">
                  Step {item.step} • {item.metric}
                </span>
                <h3 className="mt-2 text-base font-semibold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
