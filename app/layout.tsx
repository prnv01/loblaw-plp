import type { Metadata } from "next";
import { QueryProvider } from "@/shared/components/QueryProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "Loblaw PLP",
  description: "Product listing page",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  );
}
