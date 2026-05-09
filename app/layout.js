import "./globals.css";

export const metadata = {
  title: "For Romaisa",
  description: "A soft and sincere apology.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
