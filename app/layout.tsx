import type { Metadata } from "next";
import { Kanit } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/layout/Sidebar";
import MainContainer from "@/components/layout/MainContainer";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { SidebarProvider } from "@/context/SidebarContext";

const kanit = Kanit({
  subsets: ["latin", "thai"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
  variable: "--font-kanit",
});

export const metadata: Metadata = {
  title: "WMA",
  description: "Description",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${kanit.variable} ${kanit.className} antialiased`}>
        <SidebarProvider>
          <MainContainer>
            {/* BEGIN SIDEBAR */}
            <Sidebar />
            {/* END SIDEBAR */}
            <div className="main-content flex min-h-screen flex-col bg-gray-50">
              {/* BEGIN TOP NAVBAR */}
              <Header />
              {/* END TOP NAVBAR */}

              {/* BEGIN CONTENT AREA */}
              <div className="grow p-6">{children}</div>
              {/* END CONTENT AREA */}

              {/* BEGIN FOOTER */}
              <Footer />
            </div>
          </MainContainer>
        </SidebarProvider>
      </body>
    </html>
  );
}
