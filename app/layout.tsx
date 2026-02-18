import AppHeader from "@/components/AppHeader/AppHeader";
import TanStackProvider from "@/components/TanStackProvider";
import "./globals.css";
import { Metadata } from "next";
import { Roboto, Hanalei } from "next/font/google";


const roboto = Roboto({
  variable: '--font-roboto',
  subsets: ['latin'],
  weight: ['400', '700']
})

const hanalei = Hanalei({
  variable: '--font-hanalei',
  subsets: ['latin'],
  weight: ['400']
})

export const metadata: Metadata = {
  title: "Products App",
  description: "App with information about available products",
  openGraph: {
    type: "website",
    url: "https://example.com",
    title: "Products App",
    description: "My Website Description",
    siteName: "Products App",
    images: [
      {
        url: "https://example.com/og.png",
        width: 600,
        height: 300,
        alt: "product image",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${roboto.variable} ${hanalei.variable}`}>
        <TanStackProvider>
          <AppHeader />
          {children}
        </TanStackProvider>
      </body>
    </html>
  );
}
