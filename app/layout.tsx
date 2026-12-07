import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import type { ReactNode } from "react";
import { Clarity } from "@/registry/marcio/ui/clarity";
import { ThemeScript } from "@/registry/marcio/ui/theme-toggle";
import { Toaster } from "@/registry/marcio/ui/toast";
import { TooltipProvider } from "@/registry/marcio/ui/tooltip";
import "./globals.css";

const display = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  weight: ["500", "700", "800"],
});

const sans = IBM_Plex_Sans({
  variable: "--font-plex-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const mono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mwds.marciowendell.com.br"),
  title: { default: "MWDS · @mw/ui", template: "%s · MWDS" },
  description: "Design system pessoal de Márcio Wendell: tokens, componentes e exemplos.",
  openGraph: { type: "website", locale: "pt_BR", siteName: "MWDS · @mw/ui" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  colorScheme: "dark light",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <head>
        <ThemeScript />
      </head>
      <body>
        <TooltipProvider>{children}</TooltipProvider>
        <Toaster />
        <Clarity id="zphah2bsb0" dominio="mwds.marciowendell.com.br" />
      </body>
    </html>
  );
}
