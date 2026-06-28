import "./globals.css";
import Sidebar from "@/components/Sidebar";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-br">
      <body style={{ margin: 0, display: "flex", fontFamily: "Arial" }}>
        <Sidebar />

        <main
          style={{
            flex: 1,
            padding: 24,
            background: "#f5f5f5",
            minHeight: "100vh",
          }}
        >
          {children}
        </main>
      </body>
    </html>
  );
}