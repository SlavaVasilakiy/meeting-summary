import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Резюме встречи",
  description: "Краткие итоги встреч и список задач",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
