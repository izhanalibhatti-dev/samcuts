import type { ReactNode } from "react";
import { Phone } from "lucide-react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { useReveal } from "@/hooks/use-reveal";

export function Layout({ children }: { children: ReactNode }) {
  useReveal();

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Header />
      <main className="flex-1 pt-20 pb-20 md:pb-0">{children}</main>
      <a
        href="tel:+447413536353"
        className="fixed inset-x-4 bottom-4 z-40 flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-gold px-4 py-3.5 text-[15px] font-medium text-background shadow-gold md:hidden"
      >
        <Phone size={16} />
        Call 07413 536353
      </a>
      <Footer />
    </div>
  );
}
