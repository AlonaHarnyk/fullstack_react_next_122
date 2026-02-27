import AppHeader from "@/components/Header/Header";
import "./globals.css";
import TanStackProvider from "@/components/TanStackProvider";
import { Metadata } from "next";
import AuthProvider from "@/components/AuthProvider";

export const metadata: Metadata = {
  title: "App",
  icons: {
    icon: "./icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <TanStackProvider>
          <AuthProvider>
            <AppHeader />
            {children}
          </AuthProvider>
        </TanStackProvider>
      </body>
    </html>
  );
}
