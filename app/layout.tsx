import AppHeader from "@/components/Header/Header";
import "./globals.css";
import TanStackProvider from "@/components/TanStackProvider";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: 'Tasks app',
  icons: {
    icon: './icon.png'
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <TanStackProvider>
          <AppHeader />
          {children}
        </TanStackProvider>
      </body>
    </html>
  );
}
