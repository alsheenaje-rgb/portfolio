"use client";

import { useState } from "react";
import type { FormEvent } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    setSending(true);
    setStatus("");

    try {
      // Replace this URL with your own Formspree endpoint.
      const response = await fetch("https://formspree.io/f/mwlbored", {
        method: "POST",
        body: new FormData(form),
        headers: {
          Accept: "application/json",
        },
      });

      if (!response.ok) {
        throw new Error("Could not send message");
      }

      form.reset();
      setStatus("Thank you! Your message has been sent.");
    } catch {
      setStatus("Sorry, your message could not be sent. Please try again.");
    } finally {
      setSending(false);
    }
  }

  return (
    <section id="contact" className="contact-form-section">
      <h2>Tell us about your project</h2>
      <p className="contact-subtitle">A little detail goes a long way.</p>

      <form onSubmit={handleSubmit}>
        <div className="contact-row">
          <div className="contact-field">
            <label htmlFor="contact-name">Your name</label>
            <input
              id="contact-name"
              name="name"
              placeholder="Name"
              required
            />
          </div>

          <div className="contact-field">
            <label htmlFor="contact-email">Email address</label>
            <input
              id="contact-email"
              name="email"
              type="email"
              placeholder="you@example.com"
              required
            />
          </div>
        </div>

        <div className="contact-field">
          <label htmlFor="contact-subject">Subject</label>
          <input
            id="contact-subject"
            name="subject"
            placeholder="What would you like to work on?"
            required
          />
        </div>

        <div className="contact-field">
          <label htmlFor="contact-message">Your message</label>
          <textarea
            id="contact-message"
            name="message"
            placeholder="Tell us a little about your idea..."
            rows={5}
            required
          />
        </div>

        <div className="contact-actions">
          <button type="submit" disabled={sending}>
            {sending ? "Sending..." : "Send message →"}
          </button>
          <span>Looking forward to hearing from you.</span>
        </div>

        <p role="status" aria-live="polite">{status}</p>
      </form>
    </section>
  );
}