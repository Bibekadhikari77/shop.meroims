"use client";

import { useState } from "react";

export default function NewsletterForm() {
  const [done, setDone] = useState(false);

  if (done) {
    return <p className="newsletter__done">✓ You’re subscribed. We’ll send new arrivals and offers your way.</p>;
  }

  return (
    <form
      className="newsletter__form"
      onSubmit={(e) => {
        e.preventDefault();
        // TODO: send the email to the meroIMS backend / mailing list.
        setDone(true);
      }}
    >
      <input type="email" name="email" required placeholder="Your email address" aria-label="Email address" autoComplete="email" />
      <button type="submit" className="btn btn--light">
        Subscribe
      </button>
    </form>
  );
}
