import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(80),
  email: z.string().trim().email("Please enter a valid email."),
  phone: z.string().trim().max(30).optional().or(z.literal("")),
  company: z.string().trim().max(80).optional().or(z.literal("")),
  need: z.string().trim().min(2, "Please tell us what you need.").max(80),
  budget: z.string().trim().max(40).optional().or(z.literal("")),
  message: z.string().trim().min(10, "Please add a short message.").max(4000),
  website: z.string().max(0).optional().or(z.literal("")),
  turnstileToken: z.string().optional(),
});

export const careersSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(80),
  email: z.string().trim().email("Please enter a valid email."),
  phone: z.string().trim().max(30).optional().or(z.literal("")),
  role: z.string().trim().max(80).optional().or(z.literal("")),
  message: z.string().trim().min(10, "Please tell us a little about yourself.").max(4000),
  website: z.string().max(0).optional().or(z.literal("")),
  turnstileToken: z.string().optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type CareersInput = z.infer<typeof careersSchema>;

export const budgetOptions = [
  "[CONFIRM] Not sure yet",
  "[CONFIRM] Under a small project range",
  "[CONFIRM] Mid-size project",
  "[CONFIRM] Larger or ongoing",
] as const;

export const needOptions = [
  "Websites",
  "Software",
  "Security",
  "Infrastructure",
  "Automation",
] as const;
