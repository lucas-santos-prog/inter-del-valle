"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

import { Settings } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

import PublicNavBar from "./PublicNavBar";
import { UserType } from "./Header";
import MobileNavBar from "./MobileNavBar";

export const navLinks = [
  { label: "Início", path: "/" },
  { label: "Sobre", path: "/sobre" },
  { label: "Jogadores", path: "/jogadores" },
  { label: "Calendário", path: "/calendario" },
  { label: "Minha Conta", path: "/minha-conta" },
];

interface IPublicHeaderContainerProps {
  user: UserType;
}

export default function PublicHeaderContainer({
  user,
}: IPublicHeaderContainerProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const pathname = usePathname();

  const isAdmin = user && user.role === "ADMIN" ? true : false;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setMobileOpen(false), [pathname]);

  return (
    <div
      className={`fixed top-0 left-0 right-0 z-30 transition-all duration-500 ${
        scrolled
          ? "bg-secondary/95 backdrop-blur-md shadow-xl shadow-black/20"
          : "bg-transparent"
      }`}
    >
      <PublicNavBar
        isAdmin={isAdmin}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
        pathname={pathname}
      />
      <MobileNavBar
        isAdmin={isAdmin}
        mobileOpen={mobileOpen}
        pathname={pathname}
        user={user}
      />
    </div>
  );
}
