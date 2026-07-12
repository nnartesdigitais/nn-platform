import "./globals.css";
import AdminLayout from "@/components/layout/AdminLayout";

export const metadata = {
  title: "NN Platform",
  description: "NN Artes Digitais Platform",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-br">
      <body>
        <AdminLayout>
          {children}
        </AdminLayout>
      </body>
    </html>
  );
}