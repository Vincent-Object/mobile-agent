import { Icon, Icons } from "../constants/icons";

export default function AgentListModal({ agents, onClose }) {
  return (
    <div style={{ position: "absolute", inset: 0, zIndex: 9999, display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
      <div onClick={onClose} style={{ position: "absolute", inset: 0, background: "rgba(10,22,40,0.5)" }} />
      <div style={{ position: "relative", background: "#fff", borderRadius: "20px 20px 0 0", padding: "0 0 32px" }}>
        <div style={{ display: "flex", justifyContent: "center", paddingTop: 12 }}><div style={{ width: 40, height: 4, borderRadius: 2, background: "#E4E9F0" }} /></div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 20px 16px" }}>
          <div style={{ fontSize: 16, fontWeight: 700, color: "#1A1A2E" }}>参与智能体</div>
          <button onClick={onClose} style={{ background: "#F0F4F8", border: "none", borderRadius: 20, width: 32, height: 32, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
            <Icon d={Icons.close} size={16} color="#4A5568" />
          </button>
        </div>
        <div style={{ padding: "0 16px" }}>
          {agents.map((ag, i) => (
            <div key={ag.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 4px", borderBottom: i < agents.length - 1 ? "1px solid #F0F4F8" : "none" }}>
              <div style={{ width: 40, height: 40, borderRadius: 12, background: ag.color, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <span style={{ fontSize: 14, fontWeight: 800, color: "#fff" }}>{ag.avatar}</span>
              </div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 700, color: "#1A1A2E" }}>{ag.name}</div>
                <div style={{ fontSize: 12, color: "#8896A7", marginTop: 1 }}>智能体 · 执行中</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
