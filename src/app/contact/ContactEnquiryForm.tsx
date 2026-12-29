"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight } from "@phosphor-icons/react";
import { getWhatsAppUrl } from "@/lib/legal";
import type { CONTACT_CONTENT } from "@/lib/contactContent";

const inputClass = "mt-1.5 block w-full rounded-control border border-line bg-white px-3.5 py-2.5 text-base text-ink placeholder:text-ink-2";

export function ContactEnquiryForm({ copy }: { copy: typeof CONTACT_CONTENT.form }) {
  const [error, setError] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const read = (field: string) => String(data.get(field) ?? "").trim();
    const name = read("name");
    const topic = read("topic");
    const message = read("message");

    if (!name || !message || !copy.options.some((option) => option === topic)) {
      setError("Please enter your name and message, and select an enquiry type.");
      return;
    }

    const contactDetails = [
      read("email") && `Account email: ${read("email")}`,
      read("phone") && `WhatsApp number: ${read("phone")}`,
      read("device") && `Device or player: ${read("device")}`,
    ].filter(Boolean);
    const lines = [
      "Hi Australia IPTV, I have an enquiry.",
      "",
      `Enquiry: ${topic}`,
      `Name: ${name}`,
      ...contactDetails,
      "",
      message,
    ];

    setError("");
    window.location.assign(getWhatsAppUrl(lines.join("\n")));
  }

  return (
    <form method="post" onSubmit={submit} className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-semibold text-navy">
          {copy.name.label}
          <input name="name" autoComplete="name" placeholder={copy.name.hint} maxLength={80} required className={inputClass} />
        </label>
        <label className="text-sm font-semibold text-navy">
          {copy.email.label} <span className="font-normal text-ink-2">(optional)</span>
          <input name="email" type="email" autoComplete="email" placeholder={copy.email.hint} maxLength={160} className={inputClass} />
        </label>
        <label className="text-sm font-semibold text-navy">
          {copy.phone.label} <span className="font-normal text-ink-2">(optional)</span>
          <input name="phone" type="tel" autoComplete="tel" placeholder={copy.phone.hint} maxLength={32} className={inputClass} />
        </label>
        <label className="text-sm font-semibold text-navy">
          {copy.topic}
          <select name="topic" defaultValue="" required className={inputClass}>
            <option value="" disabled>Select an enquiry type</option>
            {copy.options.map((option) => <option key={option}>{option}</option>)}
          </select>
        </label>
      </div>
      <label className="block text-sm font-semibold text-navy">
        {copy.device.label}
        <input name="device" placeholder={copy.device.hint} maxLength={125} className={inputClass} />
      </label>
      <label className="block text-sm font-semibold text-navy">
        {copy.message.label}
        <textarea name="message" placeholder={copy.message.hint} required rows={5} maxLength={1000} className={inputClass} />
      </label>
      {error && <p role="alert" className="text-sm text-red">{error}</p>}
      <button
        type="submit"
        aria-describedby="whatsapp-form-note"
        className="inline-flex min-h-11 items-center gap-2 rounded-control bg-red px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-hover"
      >
        {copy.submit}<ArrowRight size={16} aria-hidden="true" />
      </button>
      <p id="whatsapp-form-note" className="text-sm text-ink-2">
        Opens a prefilled WhatsApp message for you to review and send. See our{" "}
        <a href="/privacy-policy/" className="font-semibold text-navy underline">Privacy Policy</a>.
      </p>
      <noscript>
        <p className="text-sm text-navy">Open <a href={getWhatsAppUrl()} className="underline">WhatsApp support</a> to send your enquiry.</p>
      </noscript>
    </form>
  );
}
