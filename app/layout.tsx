import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://thirdeyeinterior.in"),
  title: {
    default: "ThirdEye Interior | Luxury Interior Design Studio in India",
    template: "%s | ThirdEye Interior"
  },
  description:
    "ThirdEye Interior creates premium residential, commercial, modular kitchen, furniture, decor, and 3D visualization experiences for urban India.",
  keywords: [
    "interior designer India",
    "luxury interiors",
    "modular kitchen design",
    "home interior design",
    "commercial interior design"
  ],
  openGraph: {
    title: "ThirdEye Interior",
    description: "Transforming Spaces into Experiences",
    images: [
      {
        url: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=80",
        width: 1600,
        height: 1000
      }
    ]
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="noise font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
