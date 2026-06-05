import "./globals.css";

export const metadata = {
  title: "Mansfield Club | Премиальный барбершоп",
  description:
    "Премиальный барбершоп в центре города: стрижки, бритье, уход за бородой и персональный сервис."
};

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
