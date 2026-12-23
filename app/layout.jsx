import { Poppins, Oswald  } from "next/font/google";
import "./globals.css";
import TopBanner from "@/components/TopBanner";
import PageLoader from "@/components/PageLoader";
import Header from "@/components/Header";
import HawzimAI from "@/components/HawzimAI";
import Footer from "@/components/Footer";



const poppins = Poppins({
  subsets: ["latin"],     
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
});

const oswald = Oswald({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-oswald", });

export const metadata = {
  title: "Best Freight Forwading company in dubai, UAE.",
  description: "HAWZIM is the best freight forwarding company in Dubai, UAE. A freight forwarding company for air, sea and road cargo. Your trusted freight forwarding company.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${oswald.variable}`}>
      <body>
        <PageLoader/>
        <TopBanner/>
        <Header/>
        <HawzimAI/>
        {children}
        <Footer/>
        </body>
    </html>
  );
}
