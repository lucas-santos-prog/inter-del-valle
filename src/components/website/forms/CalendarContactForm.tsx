"use client";

import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { zodResolver } from "@hookform/resolvers/zod";
import { Send } from "lucide-react";
import { Controller, useForm } from "react-hook-form";
import * as z from "zod";

const CalendarContactFormSchema = z.object({
  name: z.string().min(2, "O nome deve conter pelo menos 2 caracteres"),
  email: z.email("E-mail inválido"),
  phone: z.string().max(11, "O telefone deve conter no máximo 11 caracteres"),
  message: z
    .string()
    .min(10, "A mensagem deve conter pelo menos 10 caracteres"),
  eventType: z.string(),
  languages: z.string(),
});

const eventTypes = [
  { id: 1, label: "Resenha" },
  { id: 2, label: "Time oficial" },
  { id: 3, label: "Ambos" },
];

export default function CalendarContactForm() {
  const form = useForm<z.infer<typeof CalendarContactFormSchema>>({
    resolver: zodResolver(CalendarContactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  function onSubmit(data: z.infer<typeof CalendarContactFormSchema>) {
    // Do something with the form values.
    console.log(data);
  }
  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
      <FieldGroup>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {/* name field */}
          <Controller
            name="name"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel
                  htmlFor={`form-${field.name}-field`}
                  className="font-mono text-gray-light/40 text-xs tracking-wider uppercase block mb-2"
                >
                  Nome Completo *
                </FieldLabel>
                <Input
                  {...field}
                  id={`form-${field.name}-field`}
                  aria-invalid={fieldState.invalid}
                  autoComplete="off"
                  placeholder="Seu nome"
                  className="bg-secondary border-white/10 text-white placeholder:text-gray-light/20 focus:border-primary h-12 rounded-none font-body"
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
          {/* email field */}
          <Controller
            name="email"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel
                  htmlFor={`form-${field.name}-field`}
                  className="font-mono text-gray-light/40 text-xs tracking-wider uppercase block mb-2"
                >
                  E-mail *
                </FieldLabel>
                <Input
                  {...field}
                  id={`form-${field.name}-field`}
                  aria-invalid={fieldState.invalid}
                  autoComplete="off"
                  placeholder="seu@email.com"
                  className="bg-secondary border-white/10 text-white placeholder:text-gray-light/20 focus:border-primary h-12 rounded-none font-body"
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {/* phone field */}
          <Controller
            name="phone"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel
                  htmlFor={`form-${field.name}-field`}
                  className="font-mono text-gray-light/40 text-xs tracking-wider uppercase block mb-2"
                >
                  Telefone
                </FieldLabel>
                <Input
                  {...field}
                  id={`form-${field.name}-field`}
                  aria-invalid={fieldState.invalid}
                  autoComplete="off"
                  placeholder="+55 (11) 99999-9999"
                  className="bg-secondary border-white/10 text-white placeholder:text-gray-light/20 focus:border-primary h-12 rounded-none font-body"
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
          {/* event type field */}
          <Controller
            name="eventType"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel
                  htmlFor={`form-${field.name}-field`}
                  className="font-mono text-gray-light/40 text-xs tracking-wider uppercase block mb-2"
                >
                  Interesse *
                </FieldLabel>
                <Select
                  name={field.name}
                  value={field.value}
                  onValueChange={field.onChange}
                >
                  <SelectTrigger
                    id={`form-${field.name}-field`}
                    aria-invalid={fieldState.invalid}
                    className="bg-secondary border-white/10 h-12! text-white rounded-none font-body"
                  >
                    <SelectValue placeholder="Selecione" />
                  </SelectTrigger>
                  <SelectContent
                    position="item-aligned"
                    className="bg-secondary border-white/10"
                  >
                    {eventTypes.map((eventType) => (
                      <SelectItem
                        key={eventType.id}
                        value={eventType.label}
                        className="text-white p-3"
                      >
                        {eventType.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
        </div>
        {/* languages field */}
        <Controller
          name="languages"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel
                htmlFor={`form-${field.name}-field`}
                className="font-mono text-gray-light/40 text-xs tracking-wider uppercase block mb-2"
              >
                Idiomas que pratica/quer praticar
              </FieldLabel>
              <Input
                {...field}
                id={`form-${field.name}-field`}
                aria-invalid={fieldState.invalid}
                autoComplete="off"
                placeholder="Ex: Inglês, Espanhol, Francês..."
                className="bg-secondary border-white/10 text-white placeholder:text-gray-light/20 focus:border-primary h-12 rounded-none font-body"
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
        {/* message field */}
        <Controller
          name="message"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel
                htmlFor={`form-${field.name}-field`}
                className="font-mono text-gray-light/40 text-xs tracking-wider uppercase block mb-2"
              >
                Mensagem
              </FieldLabel>
              <Textarea
                {...field}
                id={`form-${field.name}-field`}
                aria-invalid={fieldState.invalid}
                placeholder="Conte um pouco sobre você e por que quer participar..."
                className="bg-secondary border-white/10 text-white placeholder:text-gray-light/20 focus:border-primary rounded-none font-body resize-none"
              />

              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
      </FieldGroup>
      <button
        type="submit"
        className="w-full flex items-center justify-center gap-3 px-8 py-4 bg-primary text-secondary font-heading text-sm font-bold tracking-[0.2em] uppercase hover:bg-white transition-all duration-300 group"
      >
        Enviar Inscrição
        <Send
          size={16}
          className="group-hover:translate-x-1 transition-transform"
        />
      </button>
    </form>
  );
}
