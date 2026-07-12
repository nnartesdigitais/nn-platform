"use client";

import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";

type Props = {
  children: React.ReactNode;
};

export default function AdminLayout({ children }: Props) {
  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        background: "#f5f7fb",
      }}
    >

      {/* Menu lateral */}
      <Sidebar />


      {/* Área principal */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          minWidth: 0,
        }}
      >

        {/* Cabeçalho */}
        <Header />


        {/* Conteúdo */}
        <main
          style={{
            flex: 1,
            padding: 32,
          }}
        >
          {children}
        </main>

      </div>

    </div>
  );
}