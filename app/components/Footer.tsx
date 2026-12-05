import { AGENCY_PROFILE } from "../lib/clinic-data";
import { BrandMark } from "./Icons";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-900 text-slate-300">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <BrandMark className="h-9 w-9" />
              <span className="text-base font-semibold text-white">
                {AGENCY_PROFILE.name}
              </span>
            </div>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-400">
              Specialist cattle veterinary agency providing bovine artificial insemination, ultrasound pregnancy diagnostics, calving surgery, and herd immunization across Adamawa State, Nigeria.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold tracking-wider text-green-400 uppercase">
              Navigation
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-300">
              <li>
                <a href="#services" className="hover:text-white">
                  Services
                </a>
              </li>
              <li>
                <a href="#breeding" className="hover:text-white">
                  Breeding Program
                </a>
              </li>
              <li>
                <a href="#proof" className="hover:text-white">
                  Field Proof
                </a>
              </li>
              <li>
                <a href="#professionals" className="hover:text-white">
                  Team
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold tracking-wider text-green-400 uppercase">
              Contact
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-300">
              <li>
                <a
                  href={`tel:${AGENCY_PROFILE.dispatchPhone.replace(/\s+/g, "")}`}
                  className="hover:text-white"
                >
                  {AGENCY_PROFILE.dispatchPhone} (Dispatch)
                </a>
              </li>
              <li>
                <a
                  href={`tel:${AGENCY_PROFILE.emergencyPhone.replace(/\s+/g, "")}`}
                  className="hover:text-white"
                >
                  {AGENCY_PROFILE.emergencyPhone} (24/7 Emergency)
                </a>
              </li>
              <li>
                <a href={`mailto:${AGENCY_PROFILE.generalEmail}`} className="hover:text-white">
                  {AGENCY_PROFILE.generalEmail}
                </a>
              </li>
              <li className="text-slate-400">{AGENCY_PROFILE.headquarters}</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-slate-800 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            © 2026 {AGENCY_PROFILE.name} • Adamawa State, Nigeria.
          </p>
          <p>Languages: {AGENCY_PROFILE.languages.join(" • ")}</p>
        </div>
      </div>
    </footer>
  );
}
