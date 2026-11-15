"use client";
import { useState } from "react";
import { Plus_Jakarta_Sans } from "next/font/google";
import { ThemeProvider } from "next-themes";
import Footer from "@/Component/Footer/footer";
import "./globals.css";
import Navbar from "@/Component/Navbar/navbar";
import IntroAnimation from "@/Component/IntroAnimation/IntroAnimation";
import FloatingBackground from "@/Component/FloatingBackground/FloatingBackground";
import VisitNotifier from "@/Component/VisitNotifier/VisitNotifier";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
});

export default function RootLayout({ children }) {
  const [showIntro, setShowIntro] = useState(true);

  return (
    // suppressHydrationWarning: next-themes <html> e data-theme set kore, tai dorkar
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${jakarta.variable} antialiased`}
        style={{
          fontFamily: "var(--font-jakarta), 'Plus Jakarta Sans', sans-serif",
        }}
      >
         <VisitNotifier />
        {/* defaultTheme="light": prothom visit e Light.
            enableSystem: "system" option e device er setting follow kore.
            Choice localStorage e save hoy. */}
        <ThemeProvider
          attribute="data-theme"
          defaultTheme="light"
          enableSystem
          themes={["light", "dark"]}
        >
          <FloatingBackground />

          {showIntro && <IntroAnimation onComplete={() => setShowIntro(false)} />}

          <div
            className={`relative z-10 ${
              showIntro ? "opacity-0" : "opacity-100 transition-opacity duration-500"
            }`}
          >
            <Navbar /> 
            {children}
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}