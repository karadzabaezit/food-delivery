import { z } from "zod";

// Login Scheme
export const loginScheme = z.object({
  email: z.string().min(2, {
    message: "Username must be at least 2 characters.",
  }),
  password: z.string().min(8, {
    message: "password at least 8 characters.",
  }),
});

// Register Scheme
export const registerScheme = z.object({
  username: z.string().min(2, {
    message: "Username must be at least 54 characters.",
  }),
  email: z.string().min(2, {
    message: "Username must be at least 2 characters.",
  }),
  password: z.string().min(8, {
    message: "password at least 8 characters.",
  }),
  phone: z.string().min(11, {
    message: "enter valid phone number",
  }),
});

// Bucket form scheme
export const buckerFormScheme = z.object({
  city: z.string().min(2, {
    message: "city must be at least 2 characters.",
  }),
  rayon: z.string().min(8, {
    message: "rayon at least 8 characters.",
  }),
  nomer_doma: z.string().min(8, {
    message: "nomer_doma at least 8 characters.",
  }),
  kwartira: z.string().min(8, {
    message: "kwartira at least 8 characters.",
  }),
  podyezd: z.string().min(8, {
    message: "podyezd at least 8 characters.",
  }),
  phone_number: z.string().min(8, {
    message: "phone_number at least 8 characters.",
  }),
  comment: z.string().min(8, {
    message: "comment at least 8 characters.",
  }),
});
