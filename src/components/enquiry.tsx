"use client";

import { useState } from "react";
import { instagramDm, works } from "@/data/works";
import { useGallery } from "./gallery";

const COMMISSION = "A commissioned painting";

/** Writes the message for the visitor, copies it, and opens a chat with the artist. */
export function Enquiry() {
  const { subject, setSubject } = useGallery();
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [note, setNote] = useState("");
  const [status, setStatus] = useState("");

  const about =
    subject === COMMISSION ? "I would like to talk about a commissioned painting."
    : subject ? `I would like to know more about “${subject}”.`
    : "I would like to know more about your paintings.";
  const message = [
    `Hello Kofi,${name.trim() ? ` I’m ${name.trim()}${city.trim() ? `, writing from ${city.trim()}` : ""}.` : city.trim() ? ` I’m writing from ${city.trim()}.` : ""}`,
    about,
    note.trim(),
  ].filter(Boolean).join("\n\n");

  const send = async (e: React.FormEvent) => {
    e.preventDefault();
    // Opened first: browsers block new tabs once the click has gone stale.
    window.open(instagramDm, "_blank", "noopener");
    try {
      await navigator.clipboard.writeText(message);
      setStatus("Message copied. Paste it into the Instagram chat that just opened.");
    } catch {
      setStatus("Your browser didn’t allow copying. Select the message above, then paste it into the Instagram chat.");
    }
  };

  return (
    <form className="enquiry" onSubmit={send}>
      <label>
        I’m asking about
        <select value={subject} onChange={(e) => setSubject(e.target.value)}>
          <option value="">The paintings in general</option>
          <option>{COMMISSION}</option>
          {works.map((w) => <option key={w.slug}>{w.title}</option>)}
        </select>
      </label>
      <label>
        Your name
        <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
      </label>
      <label>
        Your city
        <input value={city} onChange={(e) => setCity(e.target.value)} autoComplete="address-level2" />
      </label>
      <label className="enquiry__wide">
        Anything to add
        <textarea rows={3} value={note} onChange={(e) => setNote(e.target.value)} />
      </label>
      <div className="enquiry__wide enquiry__message">
        <h3>Your message</h3>
        <p>{message}</p>
      </div>
      <button className="button">Copy and open Instagram</button>
      <p className="enquiry__status" role="status">{status}</p>
    </form>
  );
}
