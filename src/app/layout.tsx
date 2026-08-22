import type { Metadata } from "next";
import Link from "next/link";
import "@fontsource/pretendard/400.css";
import "@fontsource/pretendard/500.css";
import "@fontsource/pretendard/600.css";
import "@fontsource/pretendard/700.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Blog",
  description: "A personal technical blog",
};

type RootLayoutProps = Readonly<{
  children: React.ReactNode;
}>;

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body>
        <header className="gnb">
          <div className="gnb-inner">
            <Link className="gnb-identity" href="/">
              @wzyns
            </Link>
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}
