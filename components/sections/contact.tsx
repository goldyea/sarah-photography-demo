"use client";

import { useEffect, useRef, useState } from "react";
import { Reveal } from "@/components/reveal";
import { SESSION_TYPES } from "@/lib/data";

type Form = { name: string; email: string; type: string; date: string; message: string };
type Errs = { name?: boolean; email?: boolean; message?: boolean };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function SessionDropdown({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  return (
    <div className="sd-wrap" ref={ref}>
      <button
        type="button"
        className={`sd-trigger ${open ? "sd-open" : ""} ${value ? "sd-has-value" : ""}`}
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <span>{value || "Select —"}</span>
        <span className="sd-arrow">{open ? "↑" : "↓"}</span>
      </button>
      {open && (
        <ul className="sd-list" role="listbox">
          {SESSION_TYPES.map((opt) => (
            <li
              key={opt}
              role="option"
              aria-selected={value === opt}
              className={value === opt ? "sd-selected" : ""}
              onClick={() => { onChange(opt); setOpen(false); }}
            >
              {opt}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function SectionContact() {
  const [form, setForm] = useState<Form>({ name: "", email: "", type: "", date: "", message: "" });
  const [errs, setErrs] = useState<Errs>({});
  const [sent, setSent] = useState(false);

  const upd =
    (k: keyof Form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [k]: e.target.value }));

  const set = (k: keyof Form) => (v: string) => setForm((f) => ({ ...f, [k]: v }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const es: Errs = {};
    if (!form.name.trim()) es.name = true;
    if (!form.email.trim() || !EMAIL_RE.test(form.email)) es.email = true;
    if (!form.message.trim()) es.message = true;
    setErrs(es);
    if (Object.keys(es).length === 0) setSent(true);
    // TODO per-client: wire to /api/lead with Resend send on success.
  };

  if (sent) {
    return (
      <section className="sec contact-sec" id="contact">
        <div className="contact-inner">
          <div className="contact-success">
            <h2>Thank you, {form.name.split(" ")[0]}!</h2>
            <p>
              Your inquiry is in my inbox. I&apos;ll reply within 24 hours to get your session on
              the calendar.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="sec contact-sec" id="contact">
      <Reveal className="sec-head center">
        <span className="mono sec-label">Get in Touch</span>
        <h2>
          Let&apos;s book <em>your session</em>
        </h2>
        <p className="sec-sub">
          Fill out the form below and I&apos;ll be in touch within 24 hours.
        </p>
      </Reveal>
      <Reveal className="contact-inner" delay={60}>
        <form className="contact-form" onSubmit={submit} noValidate>
          <div className="form-row">
            <div className="form-field">
              <label className="mono">
                Name {errs.name && <span className="form-err">*</span>}
              </label>
              <input value={form.name} onChange={upd("name")} placeholder="Your name" />
            </div>
            <div className="form-field">
              <label className="mono">
                Email {errs.email && <span className="form-err">*</span>}
              </label>
              <input
                type="email"
                value={form.email}
                onChange={upd("email")}
                placeholder="you@email.com"
              />
            </div>
          </div>
          <div className="form-row">
            <div className="form-field">
              <label className="mono">Session type</label>
              <SessionDropdown value={form.type} onChange={set("type")} />
            </div>
            <div className="form-field">
              <label className="mono">Preferred date</label>
              <input
                value={form.date}
                onChange={upd("date")}
                placeholder="e.g. October 2026"
              />
            </div>
          </div>
          <div className="form-field full">
            <label className="mono">
              Tell me about your session {errs.message && <span className="form-err">*</span>}
            </label>
            <textarea
              value={form.message}
              onChange={upd("message")}
              rows={3}
              placeholder="Who's being photographed? Any must-have shots? Location preferences?"
            />
          </div>
          <div className="form-actions">
            <button type="submit" className="btn btn-primary">
              Send inquiry <span className="arr">→</span>
            </button>
            <span className="mono form-note">I reply within 24 hours</span>
          </div>
        </form>
      </Reveal>
    </section>
  );
}
