import type { Metadata } from "next";
import type { ReactNode } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { Toaster } from "@/components/ui/sonner";
import { DiaryProvider } from "@/services/diary";
import "@/styles.css";

export const metadata: Metadata = {
  title: "nexo — Nutrición y entrenamiento en casa",
  description: "Controla tu nutrición, entrena en casa y sigue tu progreso.",
  authors: [{ name: "nexo" }],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap"
        />
      </head>
      <body>
        <DiaryProvider>
          <AppShell>{children}</AppShell>
          <Toaster position="top-center" theme="dark" />
        </DiaryProvider>
      </body>
    </html>
  );
}
