"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Field, inputClass } from "@/components/forms/fields";
import { Turnstile } from "@/components/forms/turnstile";
import { Button } from "@/components/ui/button";
import { budgetOptions, contactSchema, needOptions, type ContactInput } from "@/lib/forms";

export function ContactForm({ compact = false }: { compact?: boolean }) {
  const [status, setStatus] = useState<"idle" | "ok" | "error">("idle");
  const [token, setToken] = useState("");
  const form = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    mode: "onBlur",
    reValidateMode: "onChange",
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      company: "",
      need: "",
      budget: "",
      message: "",
      website: "",
    },
  });

  async function onSubmit(values: ContactInput) {
    setStatus("idle");
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...values, turnstileToken: token }),
    });
    if (response.ok) {
      setStatus("ok");
      form.reset();
      return;
    }
    setStatus("error");
  }

  if (status === "ok") {
    return (
      <p className="rounded-2xl bg-sage-100 p-6 text-text-900" role="status">
        Thank you. We have your note and will reply as soon as we can.
      </p>
    );
  }

  return (
    <form className="grid gap-4" onSubmit={form.handleSubmit(onSubmit)} noValidate>
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
        {...form.register("website")}
      />
      <div className={compact ? "grid gap-4" : "grid gap-4 md:grid-cols-2"}>
        <Field label="Name" htmlFor="name" error={form.formState.errors.name?.message}>
          <input id="name" className={inputClass} autoComplete="name" placeholder=" " {...form.register("name")} />
        </Field>
        <Field label="Email" htmlFor="email" error={form.formState.errors.email?.message}>
          <input id="email" type="email" className={inputClass} autoComplete="email" placeholder=" " {...form.register("email")} />
        </Field>
        {!compact ? (
          <>
            <Field label="Phone" htmlFor="phone" error={form.formState.errors.phone?.message}>
              <input id="phone" className={inputClass} autoComplete="tel" placeholder=" " {...form.register("phone")} />
            </Field>
            <Field label="Company" htmlFor="company" error={form.formState.errors.company?.message}>
              <input id="company" className={inputClass} autoComplete="organization" placeholder=" " {...form.register("company")} />
            </Field>
          </>
        ) : null}
      </div>
      <Field label="What do you need?" htmlFor="need" error={form.formState.errors.need?.message}>
        <select id="need" className={inputClass} required {...form.register("need")}>
          <option value="">Choose one</option>
          {needOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </Field>
      {!compact ? (
        <Field label="Budget range" htmlFor="budget" error={form.formState.errors.budget?.message}>
          <select id="budget" className={inputClass} {...form.register("budget")}>
            <option value="">Optional</option>
            {budgetOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </Field>
      ) : null}
      <Field label="Message" htmlFor="message" error={form.formState.errors.message?.message}>
        <textarea id="message" rows={compact ? 4 : 6} className={`${inputClass} py-3`} placeholder=" " {...form.register("message")} />
      </Field>
      <Turnstile onToken={setToken} />
      {status === "error" ? (
        <p className="text-sm text-danger" role="alert">
          Something went wrong. Please try again, or email us directly.
        </p>
      ) : null}
      <Button type="submit" className="w-fit" disabled={form.formState.isSubmitting}>
        {form.formState.isSubmitting ? "Sending…" : "Send message"}
      </Button>
    </form>
  );
}
