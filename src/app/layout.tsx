import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { getCurrentUser } from "@/lib/auth";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Dev Aashi Institute — Learn. Innovate. Lead.",
  description:
    "Physical Computer Education and Professional IT Training Institute. Learn MS Office, Tally Prime with GST, Graphic Designing, Web Development, Programming, and Data Analytics.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const user = await getCurrentUser();

  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable}`}>
      <body className="min-h-screen flex flex-col bg-white text-[#202033]">
        <Navbar initialUser={user} />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
