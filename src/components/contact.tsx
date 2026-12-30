"use client";
import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";

export function Inquiry({ services }: { services: string[] }) {
  const [status, setStatus] = useState("");
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("Preparing…");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const data = await response.json();
      if (!response.ok) return setStatus(data.error);
      window.location.href = data.draft;
      setStatus("Send the draft in your email app. If it didn’t open, use the email address below.");
    } catch {
      setStatus("Couldn’t create a draft. Please use the email address below.");
    }
  }
  return (
    <form className="inquiry" onSubmit={submit}>
      <label>
        Name
        <input required name="name" maxLength={100} autoComplete="name" placeholder="Your name" />
      </label>
      <label>
        Email
        <input
          required
          type="email"
          name="email"
          maxLength={254}
          autoComplete="email"
          placeholder="you@example.com"
        />
      </label>
      <label>
        Topic
        <select name="service" defaultValue="" required>
          <option value="" disabled>
            Choose a topic
          </option>
          {services.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </label>
      <label>
        How can I help?
        <textarea required rows={4} maxLength={1500} name="message" placeholder="Your message…" />
      </label>
      <button className="pill filled" disabled={status === "Preparing…"}>
        Open email draft <ArrowUpRight size={19} />
      </button>
      <p role="status">{status}</p>
    </form>
  );
}
