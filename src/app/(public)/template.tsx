import PublicFooter from "@/components/website/templates/public-template/PublicFooter";
import PublicHeader from "@/components/website/templates/public-template/PublicHeader";
import React from "react";

type Props = { children: React.ReactNode };

export default function PublicTemplate({ children }: Props) {
  return (
    <>
      <PublicHeader />
      <main>{children}</main>
      <PublicFooter />
    </>
  );
}
