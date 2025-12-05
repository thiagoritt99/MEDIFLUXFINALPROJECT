import type { Metadata } from "next";
import "./globals.css";
import { Plus_Jakarta_Sans as FontSans } from "next/font/google";
import { ThemeProvider } from "next-themes";

import { cn } from "@/lib/utils";
import { ToastContainer } from 'react-toastify';
import Footer from "@/components/Footer";
import Sidebar from "@/components/Sidebar";
import { getAllSpecialties } from "./actions/getAllSpecialties";

const fontSans = FontSans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "MediFlux",
  description:
    "Um sistema de gestão de pacientes em saúde projetado para agilizar o registro de pacientes, agendamento de consultas e gerenciamento de registros médicos para prestadores de serviços de saúde.",
  icons: {
    icon: "/assets/icons/logo-icon.png",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const specialties = await getAllSpecialties()
  return (
    <html lang="en">
      <body
        className={cn(
          "min-h-screen bg-dark-300 font-sans antialiased",
          fontSans.variable
        )}
      >
        <ThemeProvider attribute="class" defaultTheme="dark">
          <Sidebar specialties={specialties} />
          {children}
          <Footer/>
        </ThemeProvider>
        <ToastContainer/>
      </body>
    </html>
  );
}
