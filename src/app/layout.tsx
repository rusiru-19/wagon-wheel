import type { Metadata } from "next"; import "./globals.css";
export const metadata:Metadata={title:"Wagon Wheel | Cricket Analysis",description:"Live cricket shot mapping and presentation."};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
