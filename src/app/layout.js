
import "./globals.css";

export const metadata = {
  title: "StockPilot | Inventory Management",
  description: "Manage products, stock and orders efficiently.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}