import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DC&M LUCKY SLOT",
  description: "DC&M 동아리 박람회 오프라인 슬롯머신 게임",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
