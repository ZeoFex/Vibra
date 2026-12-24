import type { Metadata, Viewport } from "next";
import { SplashScreen } from "@/components/brand/splash-screen";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { AuthProvider, PlayerProvider } from "@/lib/contexts/app-context";
import { PlaylistProvider } from "@/lib/contexts/playlist-context";
import { ArtistAuthProvider } from "@/lib/contexts/artist-auth-context";
import { ArtistUploadProvider } from "@/lib/contexts/artist-upload-context";
import { BrowserErrorReporter } from "@/components/monitoring/browser-error-reporter";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vibra | Music streaming",
  description: "Stream music, follow artists and make playlists with help from Vibra AI.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
      data-theme="dark"
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: "try{var t=localStorage.getItem('vibra-theme');document.documentElement.dataset.theme=t==='light'?'light':'dark';}catch(e){}",
          }}
        />
      </head>
      <body className="min-h-full min-h-dvh bg-black text-white">
        <ThemeToggle />
        <SplashScreen />
        <AuthProvider>
          <ArtistAuthProvider>
            <ArtistUploadProvider>
              <PlayerProvider>
                <PlaylistProvider>{children}</PlaylistProvider>
              </PlayerProvider>
            </ArtistUploadProvider>
          </ArtistAuthProvider>
        </AuthProvider>
        <BrowserErrorReporter />
      </body>
    </html>
  );
}
