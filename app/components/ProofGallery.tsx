"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { PROOF_ITEMS, ProofItem } from "../lib/clinic-data";
import { CloseIcon } from "./Icons";

type MediaFilter = "all" | "video" | "image";

const FILTERS: { id: MediaFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "video", label: "Videos" },
  { id: "image", label: "Photos" },
];

export default function ProofGallery() {
  const [activeFilter, setActiveFilter] = useState<MediaFilter>("all");
  const [selectedItem, setSelectedItem] = useState<ProofItem | null>(null);

  useEffect(() => {
    if (!selectedItem) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedItem(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedItem]);

  const videoItems = PROOF_ITEMS.filter(
    (item) =>
      item.type === "video" &&
      (activeFilter === "all" || activeFilter === "video"),
  );
  const imageItems = PROOF_ITEMS.filter(
    (item) =>
      item.type === "image" &&
      (activeFilter === "all" || activeFilter === "image"),
  );

  return (
    <section
      id="proof"
      className="border-b border-slate-200 bg-slate-50 py-16 md:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Verified Breeding &amp; Herd Outcomes
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
              Documented field interventions across covering ultrasound
              pregnancy scans, cleared breeding bulls, synchronized calving
              results, and herd vaccination drives.
            </p>
          </div>

          <div
            className="inline-flex rounded-lg border border-slate-200 bg-white p-1"
            role="tablist"
            aria-label="Filter field documentation"
          >
            {FILTERS.map((filter) => {
              const active = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? "bg-green-700 text-white"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {videoItems.length > 0 && (
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {videoItems.map((item) => (
              <article
                key={item.id}
                className="overflow-hidden rounded-xl border border-slate-200 bg-white"
              >
                <div className="bg-slate-900">
                  <video
                    controls
                    playsInline
                    preload="metadata"
                    poster={item.imageSrc}
                    className="aspect-video w-full object-cover"
                  >
                    <source src={item.videoSrc} type="video/webm" />
                    Your browser does not support HTML5 video playback.
                  </video>
                </div>

                <div className="p-5">
                  <p className="text-xs font-medium text-green-700">
                    {item.location} • {item.outcome}
                  </p>
                  <h3 className="mt-1.5 text-base font-semibold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.summary}
                  </p>
                  <p className="mt-3 text-xs text-slate-500">
                    {item.leadSpecialist} • {item.breed}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}

        {imageItems.length > 0 && (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {imageItems.map((item) => (
              <article
                key={item.id}
                className="group overflow-hidden rounded-xl border border-slate-200 bg-white"
              >
                <button
                  type="button"
                  onClick={() => setSelectedItem(item)}
                  className="relative block aspect-[16/10] w-full overflow-hidden bg-slate-100 text-left"
                  aria-label={`Open full view for ${item.title}`}
                >
                  <Image
                    src={item.imageSrc}
                    alt={`${item.title} — ${item.location}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </button>

                <div className="p-5">
                  <p className="text-xs font-medium text-green-700">
                    {item.location} • {item.outcome}
                  </p>
                  <h3 className="mt-1.5 text-base font-semibold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.summary}
                  </p>
                  <p className="mt-3 text-xs text-slate-500">
                    {item.leadSpecialist} • {item.breed}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {selectedItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-xs"
          onClick={() => setSelectedItem(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="proof-modal-title"
        >
          <div
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-xl border border-slate-200 bg-white shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3.5">
              <span className="text-xs font-medium text-slate-500">
                {selectedItem.location} • {selectedItem.dateLabel}
              </span>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                aria-label="Close photo modal"
              >
                <CloseIcon className="h-5 w-5" />
              </button>
            </div>

            <div className="relative aspect-[16/10] w-full bg-slate-950">
              <Image
                src={selectedItem.imageSrc}
                alt={selectedItem.title}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>

            <div className="p-6">
              <h3
                id="proof-modal-title"
                className="text-lg font-semibold text-slate-900"
              >
                {selectedItem.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {selectedItem.summary}
              </p>
              <p className="mt-4 text-xs font-medium text-slate-500">
                Lead: {selectedItem.leadSpecialist} • Breed:{" "}
                {selectedItem.breed} • Outcome: {selectedItem.outcome}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
