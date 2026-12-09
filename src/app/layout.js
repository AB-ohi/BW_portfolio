import { Plus_Jakarta_Sans } from "next/font/google";
import ClientLayout from "./ClientLayout";
import "./globals.css";
import profileImg from "../../public/profile_img/profilePicture.png";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
});

export const metadata = {
  metadataBase: new URL("https://ohi-khan.netlify.app/"),
  title: "Abu Sime Khan Ohi — Full Stack Developer",
  description:
    "React, Next.js, Node.js & React Native developer based in Bangladesh.",
  openGraph: {
    title: "Abu Sime Khan Ohi — Full Stack Developer",
    description: "React, Next.js, Node.js & React Native developer.",
    url: "/",
    siteName: "Ohi Portfolio",
    images: [
      {
        url: profileImg.src,
        width: 1200,
        height: 630,
        alt: "Ohi - Full Stack Developer",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Abu Sime Khan Ohi — Full Stack Developer",
    description: "React, Next.js, Node.js & Express.js.",
    images: [profileImg.src],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${jakarta.variable} antialiased`}
        style={{
          fontFamily: "var(--font-jakarta), 'Plus Jakarta Sans', sans-serif",
        }}
      >
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
