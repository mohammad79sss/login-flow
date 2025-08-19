import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Login flow example",
  description: "this is an example",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
