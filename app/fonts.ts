import { IBM_Plex_Sans_Arabic, Manrope } from "next/font/google";

const latin = Manrope({ subsets: ["latin"], variable: "--font-latin" });
const arabic = IBM_Plex_Sans_Arabic({ subsets: ["arabic"], weight: ["400", "500", "600", "700"], variable: "--font-arabic" });

export const fontVariables = `${latin.variable} ${arabic.variable}`;
