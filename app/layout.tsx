import AppHeader from "@/components/AppHeader/AppHeader";
import TanStackProvider from "@/components/TanStackProvider";
import "./globals.css";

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
