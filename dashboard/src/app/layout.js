import "./globals.css";
import Sidebar from "@/components/Sidebar";

export const metadata = {
  title: "CausalFunnel Analytics",
  description: "User behavior analytics dashboard",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className="app-layout">
          <Sidebar />
          <main className="main-content">
            <div className="content-container">
              {children}
            </div>
          </main>
        </div>
      </body>
    </html>
  );
}
