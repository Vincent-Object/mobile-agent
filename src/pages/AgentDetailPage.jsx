import { useState } from "react";
import { Icon, Icons } from "../constants/icons";
import { C } from "../constants/colors";
import McpModal from "../components/McpModal";
import EditAgentModal from "../components/EditAgentModal";
import MdRenderer from "../components/MdRenderer";

export default function AgentDetailPage({ agent: initAgent, onBack, onAssign }) {
  const [tab, setTab] = useState("desc");
  const [agent, setAgent] = useState(initAgent);
  const [showMcp, setShowMcp] = useState(false);
  const [showEdit, setShowEdit] = useState(false);

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden", background: C.bg }}>
      <div style={{ background: "#0A1628", padding: "16px 16px 20px", flexShrink: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
          <button onClick={onBack} style={{ background: "rgba(255,255,255,0.1)", border: "none", borderRadius: 8, width: 32, height: 32, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
            <Icon d={Icons.back} size={16} color="#fff" />
          </button>
          <span style={{ fontSize: 15, fontWeight: 700, color: "#fff", flex: 1 }}>智能体详情</span>
          <button onClick={() => setShowEdit(true)} style={{ background: "rgba(255,255,255,0.1)", border: "none", borderRadius: 8, width: 32, height: 32, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
            <Icon d={Icons.edit} size={15} color="#fff" />
          </button>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ width: 56, height: 56, borderRadius: 16, background: agent.color, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <span style={{ fontSize: 20, fontWeight: 800, color: "#fff" }}>{agent.avatar}</span>
          </div>
          <div>
            <div style={{ fontSize: 18, fontWeight: 800, color: "#fff" }}>{agent.name}</div>
            <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 4 }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#4CD964" }} />
              <span style={{ fontSize: 12, color: "rgba(255,255,255,0.6)" }}>活跃中 · {agent.model}</span>
            </div>
          </div>
        </div>
      </div>

      <div style={{ background: "#fff", borderBottom: "1px solid #E4E9F0", padding: "0 16px", display: "flex", flexShrink: 0 }}>
        {[{ id: "desc", label: "智能体信息" }, { id: "md", label: "Agent.md" }].map(btn => (
          <button key={btn.id} onClick={() => setTab(btn.id)} style={{ background: "none", border: "none", padding: "12px 16px", cursor: "pointer", fontSize: 13, fontWeight: tab === btn.id ? 700 : 500, color: tab === btn.id ? "#1A5FB4" : "#8896A7", borderBottom: `2px solid ${tab === btn.id ? "#1A5FB4" : "transparent"}` }}>{btn.label}</button>
        ))}
      </div>

      <div style={{ flex: 1, overflowY: "auto", padding: "16px 14px" }}>
        {tab === "desc" ? (
          <>
            <div style={{ background: "#fff", borderRadius: 14, border: "1px solid #E4E9F0", padding: "14px 16px", marginBottom: 12 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: "#8896A7", letterSpacing: "0.06em", marginBottom: 8 }}>能力描述</div>
              <div style={{ fontSize: 13, color: "#4A5568", lineHeight: 1.7 }}>{agent.desc}</div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 12 }}>
              {[["底层模型", agent.model], ["已完成任务", (agent.tasksDone || 0) + " 次"], ["智能体类型", "自定义"], ["当前状态", "活跃中"]].map(([label, value], i) => (
                <div key={i} style={{ background: "#fff", borderRadius: 12, border: "1px solid #E4E9F0", padding: "12px 14px" }}>
                  <div style={{ fontSize: 11, color: "#8896A7", marginBottom: 4 }}>{label}</div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: "#1A1A2E" }}>{value}</div>
                </div>
              ))}
            </div>
            <div style={{ background: "#fff", borderRadius: 14, border: "1px solid #E4E9F0", padding: "14px 16px", marginBottom: 12 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: "#8896A7", letterSpacing: "0.06em", marginBottom: 10 }}>工具权限</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {agent.toolTags.map((t, i) => <span key={i} style={{ background: "#E8F0FD", color: "#1A5FB4", borderRadius: 8, padding: "4px 10px", fontSize: 12, fontWeight: 600 }}>{t}</span>)}
              </div>
            </div>
            <div style={{ background: "#fff", borderRadius: 14, border: "1px solid #E4E9F0", padding: "14px 16px", marginBottom: 12 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: "#8896A7", letterSpacing: "0.06em", marginBottom: 10 }}>触发条件</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {agent.triggerTags.map((t, i) => <span key={i} style={{ background: "#F3F4F6", color: "#4A5568", borderRadius: 6, padding: "3px 9px", fontSize: 11, fontWeight: 600, fontFamily: "monospace" }}>{t}</span>)}
              </div>
            </div>
            <div style={{ background: "#fff", borderRadius: 14, border: "1px solid #E4E9F0", padding: "14px 16px", marginBottom: 12 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: "#8896A7", letterSpacing: "0.06em" }}>MCP 集成</div>
                <button onClick={() => setShowMcp(true)} style={{ background: "none", border: "none", fontSize: 11, color: "#1A5FB4", fontWeight: 600, cursor: "pointer", padding: 0 }}>查看详情 →</button>
              </div>
              <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                {agent.mcpServers.map((mcp, i) => (
                  <button key={i} onClick={() => setShowMcp(true)} style={{ position: "relative", background: "#F8FAFD", border: "1px solid #E4E9F0", borderRadius: 12, width: 48, height: 48, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, cursor: "pointer", flexShrink: 0 }}>
                    {mcp.icon}
                    <div style={{ position: "absolute", top: -3, right: -3, width: 10, height: 10, borderRadius: "50%", background: mcp.status === "connected" ? "#4CD964" : "#E4E9F0", border: "1.5px solid #fff" }} />
                  </button>
                ))}
                <button onClick={() => setShowMcp(true)} style={{ background: "#F0F4F8", border: "1px dashed #B0BEC5", borderRadius: 12, width: 48, height: 48, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", flexShrink: 0 }}>
                  <Icon d={Icons.plus} size={16} color="#8896A7" />
                </button>
              </div>
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <button onClick={onAssign} style={{ flex: 1, background: agent.color, border: "none", borderRadius: 12, padding: "12px 0", fontSize: 14, fontWeight: 700, color: "#fff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
                <Icon d={Icons.bot} size={16} color="#fff" />指定到新任务
              </button>
              <button style={{ width: 44, height: 44, background: "#fff", border: "1px solid #E4E9F0", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
                <Icon d={Icons.trash} size={16} color="#CF0A2C" />
              </button>
            </div>
          </>
        ) : (
          <div style={{ background: "#0D1117", borderRadius: 14, overflow: "hidden", border: "1px solid rgba(255,255,255,0.08)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 14px", background: "#161B22", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
              <div style={{ display: "flex", gap: 5 }}>
                {["#FF5F57", "#FEBC2E", "#28C840"].map((c, i) => <div key={i} style={{ width: 9, height: 9, borderRadius: "50%", background: c }} />)}
              </div>
              <span style={{ fontSize: 11, color: "rgba(255,255,255,0.35)", fontFamily: "monospace", marginLeft: 4 }}>Agent.md</span>
              <button onClick={() => setShowEdit(true)} style={{ marginLeft: "auto", background: "rgba(255,255,255,0.07)", border: "none", borderRadius: 5, padding: "3px 10px", fontSize: 11, color: "rgba(255,255,255,0.5)", cursor: "pointer" }}>编辑</button>
            </div>
            <MdRenderer content={agent.mdContent} />
          </div>
        )}
      </div>

      {showMcp && <McpModal mcpServers={agent.mcpServers} onClose={() => setShowMcp(false)} />}
      {showEdit && <EditAgentModal agent={agent} onClose={() => setShowEdit(false)} onSave={(updated) => setAgent(updated)} />}
    </div>
  );
}
