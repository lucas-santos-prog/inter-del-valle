"use client";

import { Dispatch, SetStateAction } from "react";
import LogoLinkButton from "../../buttons/LogoLinkButton";
import DesktopNavBar from "./DesktopNavBar";
import { navLinks } from "./PublicHeaderContainer";
import PublicTemplateMobileButton from "../../buttons/PublicTemplateMobileButton";

interface IMenuNavProps {
  mobileOpen: boolean;
  isAdmin: boolean;
  pathname: string;
}

export default function PublicNavBar({
  mobileOpen,
  isAdmin,
  pathname,
  setMobileOpen,
}: IMenuNavProps & {
  setMobileOpen: Dispatch<SetStateAction<boolean>>;
}) {
  return (
    <div className="lg:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between h-20">
        <LogoLinkButton />
        <DesktopNavBar
          navLinks={navLinks}
          pathname={pathname}
          isAdmin={isAdmin}
        />
        <PublicTemplateMobileButton
          mobileOpen={mobileOpen}
          setMobileOpen={setMobileOpen}
        />
      </div>
    </div>
  );
}
