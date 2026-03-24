import { useState } from "react";
import { Icon, Icons } from "./constants/icons";
import NavTab from "./components/NavTab";
import ChatPage from "./pages/ChatPage";
import AgentsPage from "./pages/AgentsPage";
import TodoPage from "./pages/TodoPage";
import ArtifactPage from "./pages/ArtifactPage";

const TABS = [
  { id: "chat", icon: "chat", label: "对话" },
  { id: "agents", icon: "bot", label: "智能体" },
  { id: "todo", icon: "todo", label: "待办" },
  { id: "artifact", icon: "artifact", label: "制品" },
  { id: "mine", icon: "mine", label: "我的" },
];

export default function App() {
  const [tab, setTab] = useState("chat");
  const [todoHL, setTodoHL] = useState(null);
  const [prefilledAgent, setPrefilledAgent] = useState(null);

  const handleTabChange = (newTab, extra) => {
    setTab(newTab);
    if (newTab === "todo" && extra) setTodoHL(extra);
    else if (newTab !== "todo") setTodoHL(null);
  };

  return (
    <div style={{ width: 390, height: 844, maxWidth: 390, margin: "0 auto", background: "#F0F2F5", display: "flex", flexDirection: "column", fontFamily: "-apple-system, 'PingFang SC', sans-serif", position: "relative", overflow: "hidden" }}>
      {/* Status bar */}
      <div style={{ background: "#0A1628", padding: "14px 20px 0", display: "flex", justifyContent: "space-between", alignItems: "center", flexShrink: 0 }}>
        <span style={{ fontSize: 13, fontWeight: 700, color: "#fff" }}>9:41</span>
        <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
          <div style={{ display: "flex", gap: 2, alignItems: "flex-end", height: 12 }}>
            {[4, 6, 8, 10, 12].map((h, i) => <div key={i} style={{ width: 3, height: h, borderRadius: 1, background: i < 4 ? "#fff" : "rgba(255,255,255,0.3)" }} />)}
          </div>
          <div style={{ width: 22, height: 11, borderRadius: 3, border: "1.5px solid rgba(255,255,255,0.6)", display: "flex", alignItems: "center", padding: "1px 2px" }}>
            <div style={{ flex: 1, height: "100%", background: "#4CD964", borderRadius: 1.5 }} />
          </div>
        </div>
      </div>

      {/* Page content */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        {tab === "chat" && <ChatPage onTabChange={handleTabChange} prefilledAgent={prefilledAgent} onClearPrefill={() => setPrefilledAgent(null)} />}
        {tab === "agents" && <AgentsPage onAssignAgent={(name) => { setPrefilledAgent(name); handleTabChange("chat"); }} />}
        {tab === "todo" && <TodoPage highlightId={todoHL} />}
        {tab === "artifact" && <ArtifactPage />}
        {tab === "mine" && (
          <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color: "#8896A7" }}>
            <Icon d={Icons.mine} size={40} color="#E4E9F0" />
            <span style={{ fontSize: 14, marginTop: 12 }}>我的页面</span>
          </div>
        )}
      </div>

      {/* Bottom nav */}
      <div style={{ background: "#fff", borderTop: "1px solid #E4E9F0", display: "flex", paddingBottom: 8, flexShrink: 0 }}>
        {TABS.map(t => (
          <NavTab key={t.id} icon={t.icon} label={t.label} active={tab === t.id}
            onClick={() => handleTabChange(t.id)}
            badge={t.id === "todo" ? 2 : 0} />
        ))}
      </div>
    </div>
  );
}
