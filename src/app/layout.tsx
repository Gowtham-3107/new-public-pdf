import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "PDF Public Link",
  description: "Publicly accessible PDF",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
