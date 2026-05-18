"use client";
import { motion } from "framer-motion";
import { ShieldOff } from "lucide-react";
import Link from "next/link";

export default function Unauthorized() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-navy px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-md"
      >
        <div className="w-20 h-20 mx-auto flex items-center justify-center bg-orange/10 border border-orange/20 mb-8">
          <ShieldOff size={36} className="text-orange" />
        </div>
        <div className="flex items-center justify-center gap-3 mb-4">
          <span className="w-8 h-px bg-orange/40" />
          <span className="font-mono text-orange text-xs tracking-[0.4em] uppercase">
            403
          </span>
          <span className="w-8 h-px bg-orange/40" />
        </div>
        <h1 className="font-heading text-4xl sm:text-5xl font-bold text-white mb-4">
          ACESSO <span className="text-orange">NEGADO</span>
        </h1>
        <p className="text-gray-light/50 font-body text-lg leading-relaxed mb-10">
          Você não tem permissão para acessar esta página.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-8 py-3 bg-orange text-navy font-heading text-sm font-bold tracking-[0.2em] uppercase hover:bg-white transition-colors duration-300"
        >
          Voltar ao Início
        </Link>
      </motion.div>
    </div>
  );
}
