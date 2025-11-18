import "./globals.css";
import Sidebar from "../components/Sidebar";

export const metadata = {
  title: "B2B Panel",
  description: "Admin Panel for B2B booking system",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="flex">
        <Sidebar />

        <main className="ml-64 w-full p-10">
          {children}
        </main>
      </body>
    </html>
  );
}
