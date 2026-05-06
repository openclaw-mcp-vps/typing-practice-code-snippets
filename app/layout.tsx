import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CodeType — Practice Typing with Real Code",
  description: "Improve your typing speed and accuracy by retyping famous code repositories. Practice with React source, Linux kernel, and more."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="2fb2d89c-aa6a-465d-8005-16dc6576587a"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
