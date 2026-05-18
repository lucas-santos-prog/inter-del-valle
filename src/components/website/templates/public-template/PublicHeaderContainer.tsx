"use client";

import { Dispatch, SetStateAction, useEffect, useState } from "react";
import { usePathname } from "next/navigation";

import { Menu, X, Settings } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const navLinks = [
  { label: "Início", path: "/" },
  { label: "Sobre", path: "/sobre" },
  { label: "Jogadores", path: "/jogadores" },
  { label: "Calendário", path: "/calendario" },
  { label: "Minha Conta", path: "/minha-conta" },
];

interface IMenuNavProps {
  mobileOpen: boolean;
  isAdmin: boolean;
  pathname: string;
}

const MobileMenuNav = ({ mobileOpen, isAdmin, pathname }: IMenuNavProps) => (
  <AnimatePresence>
    {mobileOpen && (
      <motion.div
        initial={{ opacity: 0, height: 0 }}
        animate={{ opacity: 1, height: "auto" }}
        exit={{ opacity: 0, height: 0 }}
        className="md:hidden bg-secondary-mid/98 backdrop-blur-xl border-t border-primary/20"
      >
        <div className="px-6 py-6 space-y-1">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              href={link.path}
              className={`block px-4 py-3 font-heading text-base tracking-widest uppercase transition-all ${
                pathname === link.path
                  ? "text-primary border-l-2 border-primary"
                  : "text-white/70 hover:text-white hover:border-l-2 hover:border-white/30"
              }`}
            >
              {link.label}
            </Link>
          ))}
          {isAdmin && (
            <Link
              href="/admin"
              className={`flex items-center gap-2 px-4 py-3 font-heading text-base tracking-widest uppercase transition-all ${
                pathname === "/admin"
                  ? "text-primary border-l-2 border-primary"
                  : "text-white/70 hover:text-white"
              }`}
            >
              <Settings size={14} /> Admin
            </Link>
          )}
          {/* RequestParticipationLink */}
          <Link
            href="/calendario#participar"
            className="block mt-4 px-4 py-3 bg-primary text-secondary font-heading text-base font-bold tracking-widest uppercase text-center rounded-sm"
          >
            Quero Participar
          </Link>
        </div>
      </motion.div>
    )}
  </AnimatePresence>
);

const LargeMenuNav = ({
  mobileOpen,
  isAdmin,
  pathname,
  setMobileOpen,
}: IMenuNavProps & {
  setMobileOpen: Dispatch<SetStateAction<boolean>>;
}) => (
  <div className="lg:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="flex items-center justify-between h-20">
      {/* Logo */}
      <Link href="/" className="flex items-center gap-3 group">
        <img
          src={"/assets/inter-logo.png"}
          alt="Inter del Valle"
          className="h-12 w-12 object-contain group-hover:scale-110 transition-transform duration-300"
        />
        <div className="hidden sm:block">
          <span className="font-heading text-xl font-bold text-white tracking-wider">
            INTER DEL VALLE
          </span>
          <span className="block text-primary text-[10px] font-mono tracking-[0.3em] uppercase">
            Speak · Play · Repeat
          </span>
        </div>
      </Link>

      {/* Desktop Links */}
      <div className="hidden md:flex items-center gap-1">
        {navLinks.map((link) => (
          <Link
            key={link.path}
            href={link.path}
            className={`px-4 py-2 font-heading text-sm tracking-widest uppercase transition-all duration-300 relative group ${
              pathname === link.path
                ? "text-primary"
                : "text-white/70 hover:text-white"
            }`}
          >
            {link.label}
            <span
              className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-primary transition-all duration-300 ${
                pathname === link.path ? "w-full" : "w-0 group-hover:w-full"
              }`}
            />
          </Link>
        ))}
        {isAdmin && (
          <Link
            href="/admin"
            className={`px-4 py-2 font-heading text-sm tracking-widest uppercase transition-all duration-300 relative group flex items-center gap-1.5 ${
              pathname === "/admin"
                ? "text-primary"
                : "text-white/70 hover:text-white"
            }`}
          >
            <Settings size={13} />
            Admin
            <span
              className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-primary transition-all duration-300 ${pathname === "/admin" ? "w-full" : "w-0 group-hover:w-full"}`}
            />
          </Link>
        )}
        <Button asChild>
          <Link
            href="/calendario#participar"
            className="ml-4 px-6 py-2.5 text-white font-heading text-sm font-bold tracking-widest uppercase hover:bg-primary/90 transition-all duration-300 rounded-sm"
          >
            Quero Participar
          </Link>
        </Button>
      </div>

      {/* Mobile Toggle */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="z-30 lg:hidden text-white p-2 hover:text-primary transition-colors"
      >
        {mobileOpen ? <X size={28} /> : <Menu size={28} />}
      </button>
    </div>
  </div>
);

type UserType = {
  id: string;
  createdAt: Date;
  updatedAt: Date;
  email: string;
  emailVerified: boolean;
  name: string;
  image?: string | null | undefined;
  role: string;
};

interface IPublicHeaderContainerProps {
  user: UserType;
}

export default function PublicHeaderContainer({
  user,
}: IPublicHeaderContainerProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const pathname = usePathname();

  const isAdmin = user.role === "ADMIN";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setMobileOpen(false), [pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-secondary/95 backdrop-blur-md shadow-xl shadow-black/20"
          : "bg-transparent"
      }`}
    >
      <LargeMenuNav
        isAdmin={isAdmin}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
        pathname={pathname}
      />
      <MobileMenuNav
        isAdmin={isAdmin}
        mobileOpen={mobileOpen}
        pathname={pathname}
      />
    </header>
  );
}
