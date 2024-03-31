import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

// Login Scheme
const loginScheme = z.object({
  username: z.string().min(2, {
    message: "Username must be at least 2 characters.",
  }),
  password: z.string().min(8, {
    message: "password at least 8 characters.",
  }),
});

export const useLoginScheme = () => {
  const form = useForm<z.infer<typeof loginScheme>>({
    resolver: zodResolver(loginScheme),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  function onSubmit(values: z.infer<typeof loginScheme>) {
    console.log(values);
  }

  return { form, onSubmit };
};

// Bucket form scheme
const buckerFormScheme = z.object({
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

export const useBucketFormScheme = () => {
  const form = useForm<z.infer<typeof buckerFormScheme>>({
    resolver: zodResolver(buckerFormScheme),
    defaultValues: {
      city: "",
      rayon: "",
      nomer_doma: "",
      kwartira: "",
      podyezd: "",
      phone_number: "",
      comment: "",
    },
  });

  function onSubmit(values: z.infer<typeof buckerFormScheme>) {
    console.log(values);
  }

  return { form, onSubmit };
};
