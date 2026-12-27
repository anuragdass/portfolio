"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";
import { profile } from "@/content/profile";
import { getSupabase } from "@/lib/supabase";

type Status = "idle" | "loading" | "success" | "error";
type FieldKey = "name" | "email" | "message";
type FieldErrors = Partial<Record<FieldKey, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const FIELDS: { key: FieldKey; label: string; type: string; autoComplete?: string; maxLength: number }[] = [
  { key: "name", label: "Name", type: "text", autoComplete: "name", maxLength: 120 },
  { key: "email", label: "Email", type: "email", autoComplete: "email", maxLength: 254 },
  { key: "message", label: "Message", type: "textarea", maxLength: 5000 },
];

function validate(values: Record<FieldKey, string>): FieldErrors {
  const errors: FieldErrors = {};
  if (values.name.length < 2) errors.name = "Enter your name, at least 2 characters.";
  if (!EMAIL_RE.test(values.email)) errors.email = "Enter an email address, like name@example.com.";
  if (values.message.length < 10) errors.message = "Write a message of at least 10 characters.";
  return errors;
}

async function send(values: Record<FieldKey, string>): Promise<boolean> {
  try {
    const supabase = await getSupabase();
    if (!supabase) return false;
    const { error } = await supabase.from("contact_messages").insert(values);
    return !error;
  } catch {
    return false;
  }
}

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get("_hp")) return;

    const read = (key: FieldKey) => String(data.get(key) ?? "").trim();
    const values = { name: read("name"), email: read("email"), message: read("message") };
    const found = validate(values);
    setErrors(found);
    const first = FIELDS.find((f) => found[f.key]);
    if (first) {
      setStatus("idle");
      form.querySelector<HTMLElement>(`#${first.key}`)?.focus();
      return;
    }

    setStatus("loading");
    setStatus((await send(values)) ? "success" : "error");
  }

  const fieldClass = (key: FieldKey) =>
    `mt-2 block w-full border bg-bg px-4 py-3 text-fg ${errors[key] ? "border-2 border-fg" : "border-field"}`;

  return (
    <section id="contact" data-stage="dark" aria-labelledby="contact-title" className="px-5 py-28 sm:px-8 lg:px-12 lg:py-44">
      <div className="mx-auto grid max-w-[88rem] gap-16 lg:grid-cols-12 lg:gap-12">
        <div className="relative lg:col-span-7">
          {/* The 3D speech bubble is drawn here on large screens. */}
          <div data-bubble aria-hidden="true" className="absolute right-0 top-0 hidden aspect-square w-[30%] lg:block" />
          <h2 id="contact-title" className="display display-section enter">
            Let’s talk
          </h2>
          <div className="mt-10 flex flex-col gap-8 sm:flex-row sm:items-end lg:flex-col lg:items-start xl:flex-row xl:items-end">
            <Image
              src="/images/portrait-contact.webp"
              alt="Anurag Das smiling, seated at a table"
              width={1200}
              height={1500}
              className="h-auto w-52 shrink-0 sm:w-64"
            />
            <ul className="w-fit text-lg">
              <li>
                <a className="link tap [overflow-wrap:anywhere]" href={`mailto:${profile.email}`}>{profile.email}</a>
              </li>
              <li>
                <a className="link tap" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
              </li>
              <li>
                <a className="link tap" href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
              </li>
              <li className="tap text-muted">{profile.location}</li>
            </ul>
          </div>
        </div>

        <div className="border border-line bg-bg p-6 sm:p-9 lg:col-span-5">
          {status === "success" ? (
            <p role="status" className="title text-2xl">
              Message sent. Thank you, I’ll reply by email.
            </p>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <input
                type="text"
                name="_hp"
                aria-hidden="true"
                tabIndex={-1}
                autoComplete="off"
                className="pointer-events-none absolute h-0 w-0 opacity-0"
              />
              {FIELDS.map((f) => {
                const shared = {
                  id: f.key,
                  name: f.key,
                  required: true,
                  maxLength: f.maxLength,
                  "aria-invalid": Boolean(errors[f.key]),
                  "aria-describedby": errors[f.key] ? `${f.key}-error` : undefined,
                  onInput: () => setErrors((prev) => ({ ...prev, [f.key]: undefined })),
                  className: fieldClass(f.key),
                };
                return (
                  <div key={f.key}>
                    <label htmlFor={f.key} className="font-semibold">{f.label}</label>
                    {f.type === "textarea" ? (
                      <textarea {...shared} rows={5} />
                    ) : (
                      <input {...shared} type={f.type} autoComplete={f.autoComplete} />
                    )}
                    {errors[f.key] && (
                      <p id={`${f.key}-error`} className="mt-2 text-base">{errors[f.key]}</p>
                    )}
                  </div>
                );
              })}
              {status === "error" && (
                <p role="alert" className="border border-fg px-4 py-3">
                  Your message wasn’t sent. Try again, or email me at{" "}
                  <a className="link" href={`mailto:${profile.email}`}>{profile.email}</a>.
                </p>
              )}
              <button type="submit" disabled={status === "loading"} className="button button-solid w-full">
                {status === "loading" ? "Sending…" : "Send message"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
