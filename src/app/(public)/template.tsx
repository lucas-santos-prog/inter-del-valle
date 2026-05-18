import PublicFooter from "@/components/website/templates/public-template/PublicFooter";
import Header from "@/components/website/templates/public-template/Header";
import React from "react";

type Props = { children: React.ReactNode };

export default function PublicTemplate({ children }: Props) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <PublicFooter />
    </>
  );
}
