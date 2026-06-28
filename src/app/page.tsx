export default function Home() {
  return (
    <div>
      <h1 style={{ fontSize: 28 }}>Dashboard</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 20,
          marginTop: 20,
        }}
      >
        <div style={cardStyle}>
          <h3>🍔 Cardápios</h3>
          <p>Gerencie seus itens</p>
        </div>

        <div style={cardStyle}>
          <h3>🧾 Pedidos</h3>
          <p>Controle de pedidos</p>
        </div>

        <div style={cardStyle}>
          <h3>⚙️ Sistema</h3>
          <p>Configurações gerais</p>
        </div>
      </div>
    </div>
  );
}

const cardStyle = {
  background: "#fff",
  padding: 20,
  borderRadius: 10,
  boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
};