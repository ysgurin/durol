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
        buildBookingMessage(submitted),
      )}`
    : `https://wa.me/${AGENCY_PROFILE.dispatchPhoneRaw}`;

  const mailtoHref = submitted
    ? `mailto:${AGENCY_PROFILE.generalEmail}?subject=${encodeURIComponent(
        `Dispatch Request: ${submitted.service} (${submitted.lga})`,
      )}&body=${encodeURIComponent(buildBookingMessage(submitted))}`
    : `mailto:${AGENCY_PROFILE.generalEmail}`;

  return (
    <section id="contact" className="bg-slate-50 py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Contact {AGENCY_PROFILE.name}
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <h3 className="text-sm font-semibold text-slate-900">
                Direct Contacts
              </h3>

              <dl className="mt-5 space-y-4 text-sm">
                <div>
                  <dt className="text-xs font-medium text-slate-500">
                    Phone &amp; WhatsApp
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={`tel:${AGENCY_PROFILE.dispatchPhone.replace(/\s+/g, "")}`}
                      className="inline-flex items-center gap-2 font-semibold text-slate-900 hover:text-green-700"
                    >
                      <PhoneIcon className="h-4 w-4 text-green-700" />
                      {AGENCY_PROFILE.dispatchPhone}
                    </a>
                  </dd>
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

                <div></div>

                <div className="border-t border-slate-100 pt-4">
                  <dt className="text-xs font-medium text-slate-500">
                    Email Inquiries
                  </dt>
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
              </dl>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-7">
            <div className="border-t border-slate-100 pt-4">
              <dt className="text-xs font-medium text-slate-500">
                Headquarters &amp; Hours
              </dt>
              <dd className="mt-1 flex items-start gap-2 text-slate-700">
                <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-green-700" />
                <span>{AGENCY_PROFILE.headquarters}</span>
              </dd>
              <dd className="mt-2 text-xs text-slate-500">
                {AGENCY_PROFILE.hours}
              </dd>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
