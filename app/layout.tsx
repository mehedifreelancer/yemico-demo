import type { Metadata } from "next";
import NoInspect from "./components/NoInspect";
import "./globals.css";

export const metadata: Metadata = {
  title: "Yemico — Fresh produce in 3D",
  description: "Farmer and doctor certified fresh produce, viewable in 360° 3D.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <NoInspect />
        {children}
      </body>
    </html>
  );
}
