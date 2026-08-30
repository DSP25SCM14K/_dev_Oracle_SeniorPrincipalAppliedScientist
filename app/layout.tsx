import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://dsp25scm14k.github.io/_dev_Oracle_SeniorPrincipalAppliedScientist/"),
  title: "Dev Kumar — Senior Principal Applied Scientist",
  description: "Computer vision and biometrics leader turning research objectives into evaluated, production-grade AI systems.",
  openGraph: {title:"Dev Kumar — Senior Principal Applied Scientist",description:"Set the direction. Make vision real.",images:["og.png"]},
  twitter: {card:"summary_large_image",title:"Dev Kumar — Senior Principal Applied Scientist",description:"Set the direction. Make vision real.",images:["og.png"]},
  icons:{icon:"favicon.svg"},
};

export default function RootLayout({children}:Readonly<{children:React.ReactNode}>){return <html lang="en"><body>{children}</body></html>}
