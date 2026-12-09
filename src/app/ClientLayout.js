"use client";

import { useState } from "react";
import { ThemeProvider } from "next-themes";
import Footer from "@/Component/Footer/footer";
import Navbar from "@/Component/Navbar/navbar";
import IntroAnimation from "@/Component/IntroAnimation/IntroAnimation";
import FloatingBackground from "@/Component/FloatingBackground/FloatingBackground";
import VisitNotifier from "@/Component/VisitNotifier/VisitNotifier";

export default function ClientLayout({ children }) {
  const [showIntro, setShowIntro] = useState(true);

  return (
    <>
      <VisitNotifier />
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
    </>
  );
}
