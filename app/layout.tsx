import type { Metadata } from "next";
import "./globals.css";
import BottomNav from "@/components/BottomNav";

export const metadata: Metadata = {
  title: "TeamStar",
  description: "Sports team management app",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="page-content">
          {children}
        </div>
        <BottomNav />
      </body>
    </html>
  );
}
