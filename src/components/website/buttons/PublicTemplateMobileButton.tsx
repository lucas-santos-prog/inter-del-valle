"use client";

import { Menu, X } from "lucide-react";
import { Dispatch, SetStateAction } from "react";

export default function PublicTemplateMobileButton({
  mobileOpen,
  setMobileOpen,
}: {
  mobileOpen: boolean;
  setMobileOpen: Dispatch<SetStateAction<boolean>>;
}) {
  return (
    <button
      onClick={() => setMobileOpen(!mobileOpen)}
      className="z-30 lg:hidden text-white p-2 hover:text-primary transition-colors"
    >
      {mobileOpen ? <X size={28} /> : <Menu size={28} />}
    </button>
  );
}
