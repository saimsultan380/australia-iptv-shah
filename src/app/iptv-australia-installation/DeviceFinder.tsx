"use client";

import { useEffect, useState } from "react";
import { MagnifyingGlass } from "@phosphor-icons/react";

type Device = { id: string; label: string; terms?: string };

const popular = ["firestick", "android-tv", "samsung", "lg", "iphone-ipad", "apple-tv", "windows", "roku"];

function openDeviceGuide(id: string) {
  const target = document.getElementById(id);
  if (target instanceof HTMLDetailsElement) target.open = true;
}

export function DeviceFinder({ devices }: { devices: readonly Device[] }) {
  const [query, setQuery] = useState("");
  const search = query.trim().toLowerCase();
  const words = search.split(/\s+/);
  const results = search
    ? devices.filter(({ label, id, terms }) => {
        const searchable = `${label.toLowerCase()} ${id} ${terms ?? ""}`;
        return words.every((word) => searchable.includes(word));
      })
    : popular.map((id) => devices.find((device) => device.id === id)).filter((device) => device !== undefined);

  useEffect(() => {
    function expandTarget() {
      openDeviceGuide(window.location.hash.slice(1));
    }

    expandTarget();
    window.addEventListener("hashchange", expandTarget);
    return () => window.removeEventListener("hashchange", expandTarget);
  }, []);

  return (
    <div className="rounded-frame border border-line bg-white p-5 sm:p-7">
      <label htmlFor="guide-device-search" className="text-sm font-semibold text-navy">Find your device or IPTV player</label>
      <div className="relative mt-2">
        <MagnifyingGlass aria-hidden="true" size={20} className="pointer-events-none absolute left-3.5 top-3 text-navy" />
        <input
          id="guide-device-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Try Firestick, Samsung, iPhone or VLC"
          aria-controls="guide-device-results"
          className="w-full rounded-control border border-line bg-white px-3.5 py-2.5 pl-11 text-base text-ink"
        />
      </div>
      <div id="guide-device-results" className="mt-4 flex flex-wrap gap-2">
        {results.map(({ id, label }) => (
          <a key={id} href={`#${id}`} onClick={() => openDeviceGuide(id)} className="rounded-control border border-line bg-navy-50 px-3 py-2 text-sm font-semibold text-navy hover:border-navy">
            {label}
          </a>
        ))}
      </div>
      <p className="mt-3 text-sm text-ink-2" aria-live="polite">
        {search ? (results.length ? `${results.length} matching ${results.length === 1 ? "guide" : "guides"}` : "No matching guide. Browse all device groups below.") : "Popular guides"}
      </p>
    </div>
  );
}
