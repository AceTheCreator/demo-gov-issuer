import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Demo Government · Test PID",
  description: "Issues test personal identity documents (PID) into an EUDI wallet. Demo only.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
