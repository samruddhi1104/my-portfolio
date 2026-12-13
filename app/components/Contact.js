"use client";

import { Mail, MapPin, Send } from "lucide-react";
import { me } from "../data";

export default function Contact() {
  const box = "rounded-2xl border border-white/10 bg-slate";
  const field = "w-full rounded-xl border border-white/10 bg-white/5 p-4 outline-none focus:border-sand";

  function send(event) {
    event.preventDefault();
    const form = new FormData(event.target);
    const subject = encodeURIComponent("Message from " + form.get("name"));
    const body = encodeURIComponent(`${form.get("message")}\n\nReply to: ${form.get("email")}`);
    window.location.href = `mailto:${me.email}?subject=${subject}&body=${body}`;
  }

  return (
    <section id="contact" className="py-24">
      <p className="text-sm font-bold uppercase tracking-widest text-sand">Let&apos;s collaborate</p>
      <h2 className="mt-3 font-heading text-4xl font-extrabold md:text-5xl">Get in touch</h2>

      <div className="mt-14 grid gap-12 md:grid-cols-2">
        <div className="break-words">
          <h3 className="font-heading text-2xl font-bold">Let&apos;s start a conversation</h3>
          <p className="mt-5 leading-8 text-white/60">
            I&apos;m open to internships, full-time roles and freelance projects. Have an idea, or just want to say hello? Drop me a message.
          </p>

          <a href={`mailto:${me.email}`} className={`${box} mt-8 flex items-center gap-4 p-5 hover:border-sand`}>
            <Mail className="shrink-0 text-sand" />
            <span className="min-w-0"><span className="block text-xs text-white/50">Email me</span><b>{me.email}</b></span>
          </a>
          <div className={`${box} mt-4 flex items-center gap-4 p-5`}>
            <MapPin className="shrink-0 text-sand" />
            <span><span className="block text-xs text-white/50">Location</span><b>{me.location}</b></span>
          </div>

          <div className="mt-8 flex gap-3">
            {[["GitHub", me.github], ["LinkedIn", me.linkedin]].map(([label, url]) => (
              <a key={label} href={url} target="_blank" rel="noreferrer"
                className={`${box} px-5 py-3 transition hover:-translate-y-1 hover:bg-sand hover:text-navy`}>
                {label}
              </a>
            ))}
          </div>
        </div>

        <form onSubmit={send} className={`${box} space-y-5 p-6 md:p-10`}>
          <div className="grid gap-5 lg:grid-cols-2">
            <input name="name" placeholder="Your name" aria-label="Your name" required className={field} />
            <input name="email" type="email" placeholder="Your email" aria-label="Your email" required className={field} />
          </div>
          <textarea name="message" placeholder="Your message" aria-label="Your message" rows={5} required className={field} />
          <button className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-sand p-4 font-bold text-navy shadow-lg shadow-sand/30 transition hover:-translate-y-1">
            Send message <Send className="size-4" />
          </button>
        </form>
      </div>

      <footer className="mt-24 border-t border-white/10 pt-8 text-sm text-white/50">
        © 2026 {me.name}. All rights reserved.
      </footer>
    </section>
  );
}