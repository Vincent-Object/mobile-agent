import { useState } from "react";
import { Icon, Icons } from "../constants/icons";
import { TEAMS } from "../constants/data";

export default function ShareModal({ taskTitle, onClose }) {
  const [selected, setSelected] = useState([]);
  const [sent, setSent] = useState(false);
  const toggle = (id) => setSelected(s => s.includes(id) ? s.filter(x => x !== id) : [...s, id]);
  const handleSend = () => { if (!selected.length) return; setSent(true); setTimeout(onClose, 1200); };
  return (
    <div style={{ position: "absolute", inset: 0, zIndex: 9999, display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
      <div onClick={onClose} style={{ position: "absolute", inset: 0, background: "rgba(10,22,40,0.55)" }} />
      <div style={{ position: "relative", background: "#fff", borderRadius: "20px 20px 0 0", padding: "0 0 32px", maxHeight: "70vh", display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", justifyContent: "center", paddingTop: 12 }}><div style={{ width: 40, height: 4, borderRadius: 2, background: "#E4E9F0" }} /></div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 20px 16px" }}>
          <div>
            <div style={{ fontSize: 16, fontWeight: 700, color: "#1A1A2E" }}>分享任务</div>
            <div style={{ fontSize: 12, color: "#8896A7", marginTop: 2, maxWidth: 240, overflow: "hidden", whiteSpace: "nowrap", textOverflow: "ellipsis" }}>{taskTitle}</div>
          </div>
          <button onClick={onClose} style={{ background: "#F0F4F8", border: "none", borderRadius: 20, width: 32, height: 32, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
            <Icon d={Icons.close} size={16} color="#4A5568" />
          </button>
        </div>
        <div style={{ flex: 1, overflowY: "auto", padding: "0 16px" }}>
          {TEAMS.map(team => {
            const sel = selected.includes(team.id);
            return (
              <div key={team.id} onClick={() => toggle(team.id)} style={{ display: "flex", alignItems: "center", gap: 14, padding: "12px 4px", borderBottom: "1px solid #F0F4F8", cursor: "pointer" }}>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: sel ? "#1A5FB4" : "#E8F0FD", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15, fontWeight: 700, color: sel ? "#fff" : "#1A5FB4", flexShrink: 0 }}>{team.avatar}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 600, color: "#1A1A2E" }}>{team.name}</div>
                  <div style={{ fontSize: 12, color: "#8896A7", marginTop: 1 }}>{team.members} 名成员</div>
                </div>
                <div style={{ width: 22, height: 22, borderRadius: "50%", border: `2px solid ${sel ? "#1A5FB4" : "#E4E9F0"}`, background: sel ? "#1A5FB4" : "transparent", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {sel && <Icon d={Icons.check} size={12} color="#fff" strokeWidth={2.5} />}
                </div>
              </div>
            );
          })}
        </div>
        <div style={{ padding: "16px 16px 0" }}>
          {sent ? (
            <div style={{ background: "#E3F6EF", borderRadius: 12, padding: "14px 20px", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, color: "#00875A", fontWeight: 600, fontSize: 14 }}>
              <Icon d={Icons.check} size={18} color="#00875A" strokeWidth={2.5} />已发送给 {selected.length} 个团队
            </div>
          ) : (
            <button onClick={handleSend} style={{ width: "100%", background: selected.length ? "#1A5FB4" : "#E4E9F0", border: "none", borderRadius: 12, padding: "14px 0", fontSize: 15, fontWeight: 700, color: selected.length ? "#fff" : "#8896A7", cursor: selected.length ? "pointer" : "default" }}>
              {selected.length ? `发送给 ${selected.length} 个团队` : "请选择团队"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
