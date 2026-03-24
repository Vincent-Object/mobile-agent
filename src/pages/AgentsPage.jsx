import { useState } from "react";
import { Icon, Icons } from "../constants/icons";
import { AGENTS_PRESET } from "../constants/data";
import AgentDetailPage from "./AgentDetailPage";
import MarketPage from "./MarketPage";

export default function AgentsPage({ onAssignAgent }) {
  const [myAgents, setMyAgents] = useState(AGENTS_PRESET);
  const [selected, setSelected] = useState(null);
  const [showMarket, setShowMarket] = useState(false);

  if (showMarket) return (
    <MarketPage
      myAgents={myAgents}
      onAdd={(ag) => { setMyAgents(s => [...s, { ...ag, tasksDone: 0, toolTags: ag.tags, triggerTags: [], mcpServers: [], mdContent: "# " + ag.name + "\n\n" + ag.desc }]); }}
      onBack={() => setShowMarket(false)}
    />
  );

  if (selected) return (
    <AgentDetailPage
      agent={selected}
      onBack={() => setSelected(null)}
      onAssign={() => { onAssignAgent(selected.name); setSelected(null); }}
    />
  );

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden", background: "#F0F2F5" }}>
      <div style={{ background: "#0A1628", padding: "16px 16px 20px", flexShrink: 0 }}>
        <div style={{ fontSize: 18, fontWeight: 800, color: "#fff" }}>智能体</div>
        <div style={{ fontSize: 12, color: "rgba(255,255,255,0.45)", marginTop: 2 }}>管理与配置你的智能体</div>
      </div>
      <div style={{ flex: 1, overflowY: "auto", padding: "16px 14px" }}>
        {myAgents.map(ag => (
          <div key={ag.id} onClick={() => setSelected(ag)} style={{ background: "#fff", borderRadius: 14, border: "1px solid #E4E9F0", padding: "14px", marginBottom: 10, cursor: "pointer" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 10 }}>
              <div style={{ width: 44, height: 44, borderRadius: 12, background: ag.color, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <span style={{ fontSize: 16, fontWeight: 800, color: "#fff" }}>{ag.avatar}</span>
              </div>
              <div style={{ flex: 1, overflow: "hidden" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ fontSize: 14, fontWeight: 700, color: "#1A1A2E" }}>{ag.name}</span>
                  <span style={{ fontSize: 10, fontWeight: 700, color: "#00875A", background: "#E3F6EF", borderRadius: 5, padding: "1px 6px" }}>活跃</span>
                </div>
                <div style={{ fontSize: 12, color: "#8896A7", marginTop: 2 }}>{ag.model}</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: 18, fontWeight: 800, color: ag.color }}>{ag.tasksDone || 0}</div>
                <div style={{ fontSize: 10, color: "#8896A7" }}>已完成</div>
              </div>
            </div>
            <div style={{ fontSize: 12, color: "#4A5568", lineHeight: 1.6, marginBottom: 10, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{ag.desc}</div>
            <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
              {(ag.toolTags || []).map((t, i) => <span key={i} style={{ background: "#E8F0FD", color: "#1A5FB4", borderRadius: 6, padding: "2px 8px", fontSize: 11, fontWeight: 600 }}>{t}</span>)}
              {(ag.triggerTags || []).slice(0, 2).map((t, i) => <span key={i} style={{ background: "#F3F4F6", color: "#8896A7", borderRadius: 5, padding: "2px 7px", fontSize: 11, fontFamily: "monospace" }}>{t}</span>)}
            </div>
          </div>
        ))}
        <div style={{ display: "flex", gap: 10, marginTop: 4 }}>
          <button style={{ flex: 1, background: "#E8F0FD", border: "1.5px dashed #1A5FB4", borderRadius: 14, padding: "14px 0", fontSize: 13, fontWeight: 700, color: "#1A5FB4", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
            <Icon d={Icons.plus} size={16} color="#1A5FB4" strokeWidth={2.5} />新建智能体
          </button>
          <button onClick={() => setShowMarket(true)} style={{ flex: 1, background: "#F4F0FF", border: "1.5px dashed #6941C6", borderRadius: 14, padding: "14px 0", fontSize: 13, fontWeight: 700, color: "#6941C6", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
            <Icon d={Icons.market} size={16} color="#6941C6" strokeWidth={2} />智能体市场
          </button>
        </div>
      </div>
    </div>
  );
}
