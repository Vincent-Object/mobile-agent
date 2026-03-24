import { useState } from "react";
import { Icon, Icons } from "../constants/icons";
import { MARKET_AGENTS } from "../constants/data";

export default function MarketPage({ myAgents, onAdd, onBack }) {
  const [added, setAdded] = useState([]);
  const [search, setSearch] = useState("");
  const filtered = MARKET_AGENTS.filter(a =>
    !myAgents.find(m => m.id === a.id) &&
    (search === "" || a.name.includes(search) || a.tags.some(t => t.includes(search)))
  );
  const handleAdd = (ag) => {
    setAdded(s => [...s, ag.id]);
    setTimeout(() => onAdd(ag), 600);
  };
  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden", background: "#F0F2F5" }}>
      <div style={{ background: "#0A1628", padding: "16px 16px 14px", flexShrink: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
          <button onClick={onBack} style={{ background: "rgba(255,255,255,0.1)", border: "none", borderRadius: 8, width: 32, height: 32, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
            <Icon d={Icons.back} size={16} color="#fff" />
          </button>
          <div>
            <div style={{ fontSize: 16, fontWeight: 800, color: "#fff" }}>智能体市场</div>
            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.45)", marginTop: 1 }}>发现并添加更多专业智能体</div>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", background: "rgba(255,255,255,0.09)", borderRadius: 10, border: "1px solid rgba(255,255,255,0.12)", padding: "8px 12px", gap: 8 }}>
          <Icon d={Icons.globe} size={15} color="rgba(255,255,255,0.4)" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="搜索智能体..."
            style={{ flex: 1, background: "none", border: "none", outline: "none", fontSize: 13, color: "#fff", fontFamily: "inherit" }} />
        </div>
      </div>
      <div style={{ flex: 1, overflowY: "auto", padding: "16px 14px" }}>
        {filtered.length === 0 && (
          <div style={{ textAlign: "center", padding: "40px 0", color: "#8896A7", fontSize: 13 }}>没有找到匹配的智能体</div>
        )}
        {filtered.map(ag => {
          const isAdded = added.includes(ag.id);
          return (
            <div key={ag.id} style={{ background: "#fff", borderRadius: 14, border: "1px solid #E4E9F0", padding: "14px", marginBottom: 10 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 10 }}>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: ag.color, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <span style={{ fontSize: 16, fontWeight: 800, color: "#fff" }}>{ag.avatar}</span>
                </div>
                <div style={{ flex: 1, overflow: "hidden" }}>
                  <div style={{ fontSize: 14, fontWeight: 700, color: "#1A1A2E" }}>{ag.name}</div>
                  <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 2 }}>
                    <span style={{ fontSize: 11, color: "#8896A7" }}>{ag.author}</span>
                    <span style={{ fontSize: 11, color: "#8896A7" }}>·</span>
                    <Icon d={Icons.star} size={10} color="#F59E0B" strokeWidth={0} />
                    <span style={{ fontSize: 11, color: "#F59E0B", fontWeight: 700 }}>{ag.stars}</span>
                    <span style={{ fontSize: 11, color: "#8896A7" }}>· {ag.installs}</span>
                  </div>
                </div>
                <button onClick={() => !isAdded && handleAdd(ag)} style={{ background: isAdded ? "#E3F6EF" : "#1A5FB4", border: "none", borderRadius: 8, padding: "7px 14px", fontSize: 12, fontWeight: 700, color: isAdded ? "#00875A" : "#fff", cursor: isAdded ? "default" : "pointer", flexShrink: 0, transition: "all .2s" }}>
                  {isAdded ? "✓ 已添加" : "添加"}
                </button>
              </div>
              <div style={{ fontSize: 12, color: "#4A5568", lineHeight: 1.6, marginBottom: 8 }}>{ag.desc}</div>
              <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
                {ag.tags.map((t, i) => <span key={i} style={{ background: "#F4F0FF", color: "#6941C6", borderRadius: 6, padding: "2px 8px", fontSize: 11, fontWeight: 600 }}>{t}</span>)}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
