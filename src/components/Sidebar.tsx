import Link from "next/link";

export default function Sidebar() {
  return (
    <aside
      style={{
        width: 260,
        height: "100vh",
        background: "#111827",
        color: "#fff",
        padding: 20,
      }}
    >
      <h2 style={{ marginBottom: 30 }}>NN Platform</h2>

      <nav style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <Link href="/">🏠 Dashboard</Link>
        <Link href="/cardapios">📋 Cardápios</Link>
        <Link href="/pedidos">🧾 Pedidos</Link>
        <Link href="/config">⚙️ Configurações</Link>
      </nav>
    </aside>
  );
}