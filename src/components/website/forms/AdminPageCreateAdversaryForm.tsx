"use client";

import * as z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

const CreateAdversarySchema = z.object({
  teamName: z
    .string()
    .min(6, "O nome do time deve conter no mínimo 6 caractéres"),
  presidentId: z.string(),
});
export default function AdminPageCreateAdversaryForm(presidentId: string) {
  const form = useForm({
    resolver: zodResolver(CreateAdversarySchema),
    defaultValues: {
      teamName: "",
      presidentId,
    },
  });
  return <div>AdminPageCreateAdversaryForm</div>;
}
