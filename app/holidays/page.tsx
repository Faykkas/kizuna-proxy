import type { Metadata } from "next";
import HolidaysClient from "./HolidaysClient";

export const metadata: Metadata = {
  title: "Holidays: December 11 – January 6 | Kizuna Proxy",
  description: "Kizuna Proxy is on holiday from December 11 to January 6. We still answer emails, online orders continue, in-store and event orders can be booked for January. Last shipments: December 20.",
  alternates: { canonical: "https://kizunaproxy.com/holidays" },
  openGraph: { images: ["https://kizunaproxy.com/og-image.png"], title: "Kizuna Proxy holidays: December 11 – January 6", url: "https://kizunaproxy.com/holidays" },
};

export default function HolidaysPage() {
  return <HolidaysClient />;
}
