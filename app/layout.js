import "./globals.css";

export const metadata = {
  title: "Krypt-O-Lab",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gradient-to-br from-black via-gray-900 to-black text-white min-h-screen">
        {children}
      </body>
    </html>
  );
}