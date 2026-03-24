import { Icon, Icons } from "../constants/icons";

export default function McpModal({ mcpServers, onClose }) {
  return (
    <div style={{ position: "absolute", inset: 0, zIndex: 9999, display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
      <div onClick={onClose} style={{ position: "absolute", inset: 0, background: "rgba(10,22,40,0.55)" }} />
      <div style={{ position: "relative", background: "#fff", borderRadius: "20px 20px 0 0", paddingBottom: 32 }}>
        <div style={{ display: "flex", justifyContent: "center", paddingTop: 12 }}>
          <div style={{ width: 40, height: 4, borderRadius: 2, background: "#E4E9F0" }} />
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 20px 16px" }}>
          <div style={{ fontSize: 16, fontWeight: 700, color: "#1A1A2E" }}>MCP 集成服务</div>
          <button onClick={onClose} style={{ background: "#F0F4F8", border: "none", borderRadius: 20, width: 32, height: 32, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
            <Icon d={Icons.close} size={16} color="#4A5568" />
          </button>
        </div>
        <div style={{ padding: "0 16px" }}>
          {mcpServers.map((mcp, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 4px", borderTop: i > 0 ? "1px solid #F0F4F8" : "none" }}>
              <div style={{ width: 44, height: 44, borderRadius: 12, background: "#F8FAFD", border: "1px solid #E4E9F0", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 }}>{mcp.icon}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: "#1A1A2E" }}>{mcp.name}</div>
                <div style={{ fontSize: 12, color: "#8896A7", marginTop: 2 }}>{mcp.desc}</div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 4, flexShrink: 0 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                  <div style={{ width: 7, height: 7, borderRadius: "50%", background: mcp.status === "connected" ? "#4CD964" : "#E4E9F0" }} />
                  <span style={{ fontSize: 12, fontWeight: 700, color: mcp.status === "connected" ? "#00875A" : "#8896A7" }}>
                    {mcp.status === "connected" ? "已连接" : "未连接"}
                  </span>
                </div>
                <button style={{ background: mcp.status === "connected" ? "#F0F4F8" : "#E8F0FD", border: "none", borderRadius: 6, padding: "3px 10px", fontSize: 11, fontWeight: 600, color: mcp.status === "connected" ? "#8896A7" : "#1A5FB4", cursor: "pointer" }}>
                  {mcp.status === "connected" ? "断开" : "连接"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
