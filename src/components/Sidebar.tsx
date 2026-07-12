"use client";

import Link from "next/link";
import {
  LayoutDashboard,
  Users,
  Package,
  Utensils,
  ShoppingBag,
  Megaphone,
  Camera,
  Sparkles,
  Settings,
} from "lucide-react";

const menuItems = [
  {
    name: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "Clientes",
    href: "/clientes",
    icon: Users,
  },
  {
    name: "Serviços",
    href: "/servicos",
    icon: Package,
  },
  {
    name: "Cardápios",
    href: "/cardapios",
    icon: Utensils,
  },
  {
    name: "Pedidos",
    href: "/pedidos",
    icon: ShoppingBag,
  },
  {
    name: "Campanhas",
    href: "/campanhas",
    icon: Megaphone,
  },
  {
    name: "NN Moments",
    href: "/moments",
    icon: Camera,
  },
  {
    name: "IA Studio",
    href: "/ia",
    icon: Sparkles,
  },
  {
    name: "Configurações",
    href: "/config",
    icon: Settings,
  },
];

export default function Sidebar() {
  return (
    <aside
      style={{
        width: 270,
        minHeight: "100vh",
        background: "#0f172a",
        color: "#ffffff",
        padding: "24px 16px",
        display: "flex",
        flexDirection: "column",
        position: "sticky",
        top: 0,
      }}
    >
      {/* Logo */}
      <div
        style={{
          padding: "0 12px 30px",
          borderBottom: "1px solid rgba(255,255,255,0.1)",
          marginBottom: 24,
        }}
      >
        <h1
          style={{
            fontSize: 22,
            fontWeight: 700,
            margin: 0,
          }}
        >
          NN Platform
        </h1>

        <p
          style={{
            marginTop: 6,
            color: "#94a3b8",
            fontSize: 13,
          }}
        >
          NN Artes Digitais
        </p>
      </div>


      {/* Menu */}
      <nav
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 8,
          flex: 1,
        }}
      >
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <Link
              key={item.name}
              href={item.href}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                padding: "12px 14px",
                borderRadius: 12,
                color: "#e2e8f0",
                fontSize: 14,
                transition: "0.2s",
              }}
            >
              <Icon size={19} />

              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>


      {/* Rodapé */}
      <div
        style={{
          borderTop: "1px solid rgba(255,255,255,0.1)",
          paddingTop: 20,
          marginTop: 20,
        }}
      >
        <p
          style={{
            fontSize: 12,
            color: "#94a3b8",
            margin: 0,
          }}
        >
          Plataforma NN
        </p>

        <p
          style={{
            fontSize: 12,
            color: "#64748b",
            marginTop: 5,
          }}
        >
          Versão 1.0
        </p>
      </div>

    </aside>
  );
}