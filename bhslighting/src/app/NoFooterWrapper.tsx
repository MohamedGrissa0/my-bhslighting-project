// 👇 This needs to be a client component because usePathname is a client-side hook
"use client";
import { usePathname } from "next/navigation";
import Footer from "../Components/Footer";

export default function NoFooterWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const hideFooterRoutes = ["/commande"]; // add any other routes you want to hide footer

  const shouldHideFooter = hideFooterRoutes.includes(pathname);

  return (
    <>
      {children}
      {!shouldHideFooter && <Footer />}
    </>
  );
}

