"use client";
import { motion } from "framer-motion";
import Link from "next/link";

import CreateAccountForm from "@/components/website/forms/CreateAccountForm";
import Image from "next/image";

export default function CreateAccountClientSection() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-md lg:flex lg:max-w-full lg:items-center lg:justify-center"
    >
      <div className="w-full max-w-xl flex flex-col items-center justify-center">
        <Link href="/" className="flex items-center justify-center gap-2 mb-8">
          <div className="relative aspect-square h-80">
            <Image src={"/assets/inter-logo.png"} fill alt="" />
          </div>
        </Link>
        <div className="text-center mb-6">
          <h1 className="font-heading text-2xl font-bold text-foreground">
            Seja bem-vindo(a)!{" "}
          </h1>
          <p className="text-muted-foreground mt-1 text-sm">
            Venha fazer parte do nosso time
          </p>
        </div>
        <div className="text-center mt-6">
          <Link
            href="/"
            className="text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            ← Voltar ao site
          </Link>
        </div>
      </div>

      <div className="bg-secondary rounded-3xl p-8 shadow-xl w-full max-w-xl border border-border">
        <CreateAccountForm />
        <div className="mt-6 text-center">
          <p className="text-muted-foreground text-sm">
            Já tem conta?{" "}
            <Link
              href="/entrar"
              className="text-primary font-bold hover:underline"
            >
              Fazer login
            </Link>
          </p>
        </div>
      </div>
    </motion.div>
  );
}
