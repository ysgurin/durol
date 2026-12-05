"use client";

import { FormEvent, useState } from "react";
import { AGENCY_PROFILE } from "../lib/clinic-data";
import { CheckIcon, MailIcon, MapPinIcon, PhoneIcon } from "./Icons";

interface FormState {
  ownerName: string;
  phone: string;
  lga: string;
  service: string;
  notes: string;
}

const INITIAL_FORM: FormState = {
  ownerName: "",
  phone: "",
  lga: "Yola North / Jimeta",
  service: "Cow Breeding & Artificial Insemination",
  notes: "",
};

const ADAMAWA_LGAS = [
  "Yola North / Jimeta",
  "Yola South",
  "Girei",
  "Fufore",
  "Mayo-Belwa",
  "Numan / Demsa",
  "Ganye / Jada",
  "Song / Gombi",
  "Mubi North / Mubi South",
  "Other Adamawa LGA",
];

export default function ContactSection() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [submitted, setSubmitted] = useState<FormState | null>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.ownerName.trim() || !form.phone.trim()) return;
    setSubmitted({ ...form });
  };

  const buildBookingMessage = (data: FormState) =>
    [
      `Hello ${AGENCY_PROFILE.name},`,
      `I would like to book a veterinary dispatch:`,
      `- Name / Ranch: ${data.ownerName}`,
      `- Phone / WhatsApp: ${data.phone}`,
      `- Location (Adamawa): ${data.lga}`,
      `- Service Needed: ${data.service}`,
      data.notes ? `- Notes: ${data.notes}` : null,
    ]
      .filter(Boolean)
      .join("\n");

  const whatsappHref = submitted
    ? `https://wa.me/${AGENCY_PROFILE.dispatchPhoneRaw}?text=${encodeURIComponent(
        buildBookingMessage(submitted)
      )}`
    : `https://wa.me/${AGENCY_PROFILE.dispatchPhoneRaw}`;

  const mailtoHref = submitted
    ? `mailto:${AGENCY_PROFILE.generalEmail}?subject=${encodeURIComponent(
        `Dispatch Request: ${submitted.service} (${submitted.lga})`
      )}&body=${encodeURIComponent(buildBookingMessage(submitted))}`
    : `mailto:${AGENCY_PROFILE.generalEmail}`;

  return (
    <section id="contact" className="bg-slate-50 py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-green-700 uppercase">
            Central Dispatch &amp; Inquiries
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Contact {AGENCY_PROFILE.name}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
            Reach our central dispatch desk to schedule breeding campaigns, ultrasound diagnostics, or 24/7 emergency calving support across Adamawa State.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <h3 className="text-sm font-semibold text-slate-900">Direct Agency Contacts</h3>

              <dl className="mt-5 space-y-4 text-sm">
                <div>
                  <dt className="text-xs font-medium text-slate-500">Central Dispatch &amp; WhatsApp</dt>
                  <dd className="mt-1">
                    <a
                      href={`tel:${AGENCY_PROFILE.dispatchPhone.replace(/\s+/g, "")}`}
                      className="inline-flex items-center gap-2 font-semibold text-slate-900 hover:text-green-700"
                    >
                      <PhoneIcon className="h-4 w-4 text-green-700" />
                      {AGENCY_PROFILE.dispatchPhone}
                    </a>
                  </dd>
                </div>

                <div>
                  <dt className="text-xs font-medium text-slate-500">24/7 Emergency Calving Line</dt>
                  <dd className="mt-1">
                    <a
                      href={`tel:${AGENCY_PROFILE.emergencyPhone.replace(/\s+/g, "")}`}
                      className="inline-flex items-center gap-2 font-semibold text-slate-900 hover:text-green-700"
                    >
                      <PhoneIcon className="h-4 w-4 text-green-700" />
                      {AGENCY_PROFILE.emergencyPhone}
                    </a>
                  </dd>
                </div>

                <div className="border-t border-slate-100 pt-4">
                  <dt className="text-xs font-medium text-slate-500">General Inquiries</dt>
                  <dd className="mt-1">
                    <a
                      href={`mailto:${AGENCY_PROFILE.generalEmail}`}
                      className="inline-flex items-center gap-2 font-medium text-slate-900 hover:text-green-700"
                    >
                      <MailIcon className="h-4 w-4 text-green-700" />
                      {AGENCY_PROFILE.generalEmail}
                    </a>
                  </dd>
                </div>

                <div>
                  <dt className="text-xs font-medium text-slate-500">Cow Breeding &amp; Genetics</dt>
                  <dd className="mt-1">
                    <a
                      href={`mailto:${AGENCY_PROFILE.breedingEmail}`}
                      className="inline-flex items-center gap-2 font-medium text-slate-900 hover:text-green-700"
                    >
                      <MailIcon className="h-4 w-4 text-green-700" />
                      {AGENCY_PROFILE.breedingEmail}
                    </a>
                  </dd>
                </div>

                <div className="border-t border-slate-100 pt-4">
                  <dt className="text-xs font-medium text-slate-500">Headquarters &amp; Hours</dt>
                  <dd className="mt-1 flex items-start gap-2 text-slate-700">
                    <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-green-700" />
                    <span>{AGENCY_PROFILE.headquarters}</span>
                  </dd>
                  <dd className="mt-2 text-xs text-slate-500">{AGENCY_PROFILE.hours}</dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-7">
            <h3 className="text-lg font-semibold text-slate-900">
              Schedule a Farm Visit
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              Provide your ranch details below to prepare a dispatch request for our team.
            </p>

            {submitted ? (
              <div className="mt-6 rounded-xl border border-green-200 bg-green-50/60 p-6">
                <div className="flex items-center gap-2.5 text-green-800">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-green-700 text-white">
                    <CheckIcon className="h-4 w-4" />
                  </span>
                  <h4 className="text-base font-semibold">Dispatch Request Ready</h4>
                </div>

                <dl className="mt-4 grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-xs text-slate-500">Name / Ranch</dt>
                    <dd className="font-medium text-slate-900">{submitted.ownerName}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Phone / WhatsApp</dt>
                    <dd className="font-medium text-slate-900">{submitted.phone}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Location</dt>
                    <dd className="font-medium text-slate-900">{submitted.lga}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Service</dt>
                    <dd className="font-medium text-slate-900">{submitted.service}</dd>
                  </div>
                </dl>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-lg bg-green-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-green-800"
                  >
                    Send via WhatsApp
                  </a>
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    Send via Email
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(null);
                      setForm(INITIAL_FORM);
                    }}
                    className="inline-flex items-center justify-center rounded-lg px-3 py-2.5 text-sm font-medium text-slate-600 hover:text-slate-900"
                  >
                    Reset
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="ownerName" className="block text-xs font-semibold text-slate-700">
                    Your Name / Ranch Name *
                  </label>
                  <input
                    id="ownerName"
                    type="text"
                    required
                    value={form.ownerName}
                    onChange={(e) => setForm({ ...form, ownerName: e.target.value })}
                    placeholder="e.g. Alhaji Bello / Sebore Ranch"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-green-700 focus:outline-none focus:ring-1 focus:ring-green-700"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-xs font-semibold text-slate-700">
                    Phone / WhatsApp Number *
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="e.g. +234 803 ..."
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-green-700 focus:outline-none focus:ring-1 focus:ring-green-700"
                  />
                </div>

                <div>
                  <label htmlFor="lga" className="block text-xs font-semibold text-slate-700">
                    Location in Adamawa State
                  </label>
                  <select
                    id="lga"
                    value={form.lga}
                    onChange={(e) => setForm({ ...form, lga: e.target.value })}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-green-700 focus:outline-none focus:ring-1 focus:ring-green-700"
                  >
                    {ADAMAWA_LGAS.map((lga) => (
                      <option key={lga} value={lga}>
                        {lga}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="service" className="block text-xs font-semibold text-slate-700">
                    Primary Veterinary Service
                  </label>
                  <select
                    id="service"
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-green-700 focus:outline-none focus:ring-1 focus:ring-green-700"
                  >
                    <option value="Cow Breeding & Artificial Insemination">
                      Cow Breeding &amp; Artificial Insemination
                    </option>
                    <option value="Ultrasound Pregnancy Diagnosis">
                      Ultrasound Pregnancy Diagnosis
                    </option>
                    <option value="Bull Soundness Examination">
                      Bull Soundness Examination
                    </option>
                    <option value="Calving Assistance / Emergency">
                      Calving Assistance / Emergency
                    </option>
                    <option value="Herd Health & Vaccination Drive">
                      Herd Health &amp; Vaccination Drive
                    </option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="notes" className="block text-xs font-semibold text-slate-700">
                    Herd Size, Breed &amp; Clinical Notes
                  </label>
                  <textarea
                    id="notes"
                    rows={3}
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    placeholder="Share cattle breeds, estimated herd size, or urgent clinical details..."
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-green-700 focus:outline-none focus:ring-1 focus:ring-green-700"
                  />
                </div>

                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    className="w-full rounded-lg bg-green-700 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-green-800 sm:w-auto"
                  >
                    Prepare Dispatch Request
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
