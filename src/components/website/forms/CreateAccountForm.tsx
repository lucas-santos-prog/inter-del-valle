"use client";

import * as z from "zod";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";

import { Eye, EyeOff } from "lucide-react";
import { IoIosFootball } from "react-icons/io";

const CreateAccountSchema = z.object({
  name: z.string().min(3, "O nome deve ter pelo menos 3 caracteres"),
  email: z.email("Insira um endereço de email válido"),
  password: z.string().min(6, "A senha deve ter pelo menos 6 caracteres"),
  confirmPassword: z.string(),
});

type FormValues = z.infer<typeof CreateAccountSchema>;

const defaultValues: FormValues = {
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
};

export default function CreateAccountForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(CreateAccountSchema),
    defaultValues: defaultValues,
  });

  async function onSubmit(data: FormValues) {
    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          password: data.password,
        }),
      });

      if (!response.ok) {
        throw new Error("Erro ao criar conta.");
      }

      toast.success("Conta criada com sucesso!");
      router.push("/");
    } catch (error) {
      toast.error(
        "Erro ao tentar criar sua conta, por favor, tente novamente.",
      );
    }
  }
  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
      <FieldGroup>
        {/* Name Field */}
        <Controller
          name="name"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="create-account-form-name-field">
                Seu nome completo *
              </FieldLabel>
              <Input
                {...field}
                id="create-account-form-name-field"
                aria-invalid={fieldState.invalid}
                placeholder="Qual seu nome?"
                autoComplete="off"
                className="mt-1 rounded-xl"
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        {/* Email Field */}
        <Controller
          name="email"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="create-account-form-email-field">
                Email *
              </FieldLabel>
              <Input
                {...field}
                id="create-account-form-email-field"
                aria-invalid={fieldState.invalid}
                placeholder="seu@email.com"
                autoComplete="off"
                className="mt-1 rounded-xl"
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        {/* Password Field */}
        <Controller
          name="password"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="create-account-form-password-field">
                Senha *
              </FieldLabel>
              <div className="relative mt-1">
                <Input
                  {...field}
                  id="create-account-form-password-field"
                  type={showPassword ? "text" : "password"}
                  aria-invalid={fieldState.invalid}
                  placeholder="Crie uma senha segura"
                  autoComplete="off"
                  className="pr-10 rounded-xl"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        {/* Confirm Password Field */}
        <Controller
          name="confirmPassword"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="create-account-form-confirm-password-field">
                Confirmar senha *
              </FieldLabel>
              <div className="relative mt-1">
                <Input
                  {...field}
                  id="create-account-form-confirm-password-field"
                  type={showConfirmPassword ? "text" : "password"}
                  aria-invalid={fieldState.invalid}
                  placeholder="Repita sua senha"
                  autoComplete="off"
                  className="pr-10 rounded-xl"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showConfirmPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
      </FieldGroup>

      <p className="text-xs text-muted-foreground">
        Ao criar sua conta, você concorda com nossos termos de uso.
      </p>

      <Button
        type="submit"
        className="w-full bg-primary text-white font-bold rounded-full py-5 text-base shadow-lg shadow-primary/30"
      >
        <IoIosFootball className="w-4 h-4 mr-2 fill-white" /> Criar minha conta
      </Button>
    </form>
  );
}
