import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Himalayan Sanctuary Adventure",
  description: "Explore Nepal, Bhutan and Tibet with Himalayan Sanctuary Adventure.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} h-full w-full antialiased`}
    >
      <body className="flex min-h-full w-full flex-col overflow-x-clip font-sans">
        {children}
      </body>
    </html>
  );
}