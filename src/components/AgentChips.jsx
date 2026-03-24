export default function AgentChips({ agents, onShowAll }) {
  const visible = agents.slice(0, 2);
  const overflow = agents.length - 2;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
      {visible.map(ag => (
        <div key={ag.id} style={{ display: "inline-flex", alignItems: "center", gap: 4, background: ag.color + "18", borderRadius: 20, padding: "2px 8px 2px 4px" }}>
          <div style={{ width: 16, height: 16, borderRadius: "50%", background: ag.color, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ fontSize: 8, fontWeight: 800, color: "#fff" }}>{ag.avatar}</span>
          </div>
          <span style={{ fontSize: 11, fontWeight: 600, color: ag.color }}>{ag.name}</span>
        </div>
      ))}
      {overflow > 0 && (
        <button onClick={onShowAll} style={{ background: "#F0F4F8", border: "none", borderRadius: 20, padding: "2px 8px", fontSize: 11, fontWeight: 700, color: "#1A5FB4", cursor: "pointer" }}>
          +{overflow} 查看
        </button>
      )}
    </div>
  );
}
