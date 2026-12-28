import { useState } from "react";
export default function Contact() {
  const [sent, setSent] = useState(false);
  function submit(e) { e.preventDefault(); if (e.currentTarget.reportValidity()) { setSent(true); e.currentTarget.reset(); } }
  return <section className="section container contact-page">
    <div><p className="eyebrow">WE'RE HERE TO HELP</p><h1>Let's talk<em>.</em></h1><p>Questions about a piece, a size or your order? Send us a note.</p><div className="contact-detail"><span>EMAIL</span><b>hello@luxewear.example</b></div></div>
    <form className="contact-form" onSubmit={submit}>
      <label>Your name<input name="name" placeholder="Name" required /></label>
      <label>Email address<input name="email" type="email" placeholder="you@example.com" required /></label>
      <label>Message<textarea name="message" rows="5" placeholder="How can we help?" required /></label>
      <button className="button button-dark" type="submit">Send message ↗</button>
      {sent && <p className="success">Thank you. Your message has been recorded in this demo.</p>}
    </form>
  </section>;
}
