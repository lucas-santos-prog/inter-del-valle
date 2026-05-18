import { Button } from "@/components/ui/button";
import { Settings } from "lucide-react";
import Link from "next/link";

export default function DesktopNavBar({
  navLinks,
  pathname,
  isAdmin,
}: {
  navLinks: {
    label: string;
    path: string;
  }[];
  pathname: string;
  isAdmin: boolean;
}) {
  return (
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
  );
}
