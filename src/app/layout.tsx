import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/components/portfolio/theme-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Kazi Nafis Nawaz — NOC Engineer & Network Support Specialist",
  description:
    "Portfolio of Kazi Nafis Nawaz: MCA Networking graduate (CGPA 9.59), skilled in TCP/IP, routing, switching, VLANs, VPN, firewalls, network monitoring & troubleshooting. 7+ industry internships across Cisco, Fortinet, Juniper, Palo Alto, AWS & Azure.",
  keywords: [
    "Kazi Nafis Nawaz",
    "NOC Engineer",
    "Network Support Engineer",
    "Network Engineer",
    "IT Infrastructure",
    "Networking",
    "TCP/IP",
    "Routing and Switching",
    "VLAN",
    "VPN",
    "Firewall",
    "Cisco Packet Tracer",
    "Wireshark",
    "Junos CLI",
    "FortiGate",
    "Palo Alto",
    "AWS",
    "Azure",
    "Network Monitoring",
    "IT Support",
    "MCA Networking",
    "SRMIST",
    "Portfolio",
  ],
  authors: [{ name: "Kazi Nafis Nawaz" }],
  creator: "Kazi Nafis Nawaz",
  icons: {
    icon: [
      {
        url:
          "data:image/svg+xml," +
          encodeURIComponent(
            `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="7" fill="#0e1a18"/><path d="M9 22V10h2.4l5.6 8.2V10H19v12h-2.4l-5.6-8.2V22H9z" fill="#34d399"/></svg>`
          ),
      },
    ],
  },
  openGraph: {
    title: "Kazi Nafis Nawaz — NOC Engineer & Network Support Specialist",
    description:
      "MCA Networking graduate (CGPA 9.59). 7+ industry internships across Cisco, Fortinet, Juniper, Palo Alto, AWS & Azure.",
    type: "website",
    siteName: "Kazi Nafis Nawaz Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kazi Nafis Nawaz — NOC Engineer & Network Support",
    description:
      "Networking & IT infrastructure specialist. TCP/IP, routing, switching, firewalls, VPN & network monitoring.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
