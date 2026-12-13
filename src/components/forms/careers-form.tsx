"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Field, inputClass } from "@/components/forms/fields";
import { Turnstile } from "@/components/forms/turnstile";
import { Button } from "@/components/ui/button";
import { careersSchema, type CareersInput } from "@/lib/forms";

export function CareersForm() {
  const [status, setStatus] = useState<"idle" | "ok" | "error">("idle");
  const [token, setToken] = useState("");
  const form = useForm<CareersInput>({
    resolver: zodResolver(careersSchema),
    defaultValues: { name: "", email: "", phone: "", role: "", message: "", website: "" },
  });

  async function onSubmit(values: CareersInput) {
    setStatus("idle");
    const response = await fetch("/api/careers", {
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
      <p className="rounded-2xl bg-sage-100 p-6" role="status">
        Thank you. We have your application and will read it with care.
      </p>
    );
  }

  return (
    <form className="grid gap-4" onSubmit={form.handleSubmit(onSubmit)} noValidate>
      <input type="text" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" {...form.register("website")} />
      <Field label="Name" htmlFor="career-name" error={form.formState.errors.name?.message}>
        <input id="career-name" className={inputClass} placeholder=" " {...form.register("name")} />
      </Field>
      <Field label="Email" htmlFor="career-email" error={form.formState.errors.email?.message}>
        <input id="career-email" type="email" className={inputClass} placeholder=" " {...form.register("email")} />
      </Field>
      <Field label="Phone" htmlFor="career-phone" error={form.formState.errors.phone?.message}>
        <input id="career-phone" className={inputClass} placeholder=" " {...form.register("phone")} />
      </Field>
      <Field label="Role you have in mind" htmlFor="career-role" error={form.formState.errors.role?.message}>
        <input id="career-role" className={inputClass} placeholder=" " {...form.register("role")} />
      </Field>
      <Field label="A short note" htmlFor="career-message" error={form.formState.errors.message?.message}>
        <textarea id="career-message" rows={6} className={`${inputClass} py-3`} placeholder=" " {...form.register("message")} />
      </Field>
      <Turnstile onToken={setToken} />
      {status === "error" ? (
        <p className="text-sm text-danger" role="alert">
          Something went wrong. Please try again.
        </p>
      ) : null}
      <Button type="submit" className="w-fit">
        Send application
      </Button>
    </form>
  );
}
