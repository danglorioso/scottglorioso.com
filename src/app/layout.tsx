import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Rubik } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import PlayerProvider from "./components/PlayerProvider";
import allSongData from "./data/allSongData";
import { Track } from "./types/track";
import { Analytics } from "@vercel/analytics/next";

const inter = Inter({ subsets: ["latin"] });

const rubik = Rubik({
  variable: "--font-rubik",
  subsets: ["latin"]
});

export const metadata: Metadata = {
  title: "Scott Glorioso - Singer, Songwriter, Sound Engineer, Producer",
  description: "Singer, Songwriter, Sound Engineer, Producer",
};

// Only the fields the audio player needs, since these are sent to the browser
const tracks: Record<string, Track> = Object.fromEntries(
  Object.entries(allSongData).map(([id, { title, album, artist, coverImage, audioFile }]) => [
    id,
    { id, title, album, artist, coverImage, audioFile },
  ])
);

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.className}>
      <body
        className={`${rubik.variable} bg-black antialiased flex flex-col min-h-screen`}
      >
        <PlayerProvider tracks={tracks}>
        {/* Header */}
        <div className="flex-shrink-0">
          <Header />
        </div>

        {/* Main Content */}
        <main className="flex-grow">{children}</main>

        {/* Footer */}
        <div className="flex-shrink-0">
          <Footer />
        </div>
        </PlayerProvider>

        {/* Analytics */}
        <Analytics />
      </body>
    </html>
  );
}
