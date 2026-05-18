"use client";
import { AnimatePresence, motion } from "framer-motion";
import { Settings } from "lucide-react";
import Link from "next/link";
import { navLinks } from "./PublicHeaderContainer";
import { UserType } from "./Header";
interface IMenuNavProps {
  mobileOpen: boolean;
  isAdmin: boolean;
  pathname: string;
  user: UserType;
}
export default function MobileNavBar({
  mobileOpen,
  isAdmin,
  pathname,
  user,
}: IMenuNavProps) {
  return (
    <AnimatePresence>
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden bg-secondary-mid/98 backdrop-blur-xl border-t border-primary/20"
        >
          <div className="px-6 py-6 space-y-1">
            {navLinks.map((link, i) => (
              <Link
                key={link.path}
                href={i === 4 && user === null ? "/entrar" : link.path}
                className={` block px-4 py-3 font-heading text-base tracking-widest uppercase transition-all ${
                  pathname === link.path
                    ? "text-primary border-l-2 border-primary"
                    : "text-white/70 hover:text-white hover:border-l-2 hover:border-white/30"
                }`}
              >
                {i === 4 && user === null ? (
                  <span>fazer login</span>
                ) : (
                  link.label
                )}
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
}
