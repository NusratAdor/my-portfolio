import { Sora } from "next/font/google";
import "./globals.css";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata = {
  title: "Nusrat Portfolio",
  description:
    "Full Stack Developer specializing in MERN, PERN and Next.js applications.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${sora.variable} font-sans bg-slate-50 text-slate-900 dark:bg-[#0b0f1a] dark:text-slate-100 transition-colors duration-300`}
      >
        {children}
      </body>
    </html>
  );
}