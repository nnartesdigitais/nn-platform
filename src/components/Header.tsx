"use client";

import { Bell, Search, UserCircle } from "lucide-react";

export default function Header() {
  return (
    <header
      style={{
        height: 72,
        background: "#ffffff",
        borderBottom: "1px solid #e5e7eb",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 32px",
        position: "sticky",
        top: 0,
        zIndex: 20,
      }}
    >
      {/* Busca */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          background: "#f8fafc",
          border: "1px solid #e5e7eb",
          padding: "10px 16px",
          borderRadius: 12,
          width: 320,
        }}
      >
        <Search size={18} color="#64748b" />

        <input
          placeholder="Pesquisar..."
          style={{
            background: "transparent",
            border: "none",
            outline: "none",
            width: "100%",
            fontSize: 14,
          }}
        />
      </div>


      {/* Área direita */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 20,
        }}
      >

        {/* Notificação */}
        <button
          style={{
            width: 42,
            height: 42,
            borderRadius: 12,
            border: "1px solid #e5e7eb",
            background: "#fff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Bell size={20} color="#475569" />
        </button>


        {/* Usuário */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
          }}
        >
          <UserCircle size={38} color="#2563eb" />

          <div>
            <strong
              style={{
                display: "block",
                fontSize: 14,
              }}
            >
              Nicole
            </strong>

            <span
              style={{
                fontSize: 12,
                color: "#64748b",
              }}
            >
              Administradora
            </span>
          </div>

        </div>

      </div>

    </header>
  );
}