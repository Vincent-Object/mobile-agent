import { useState } from "react";
import { Icon, Icons } from "../constants/icons";
import { C, statusConfig } from "../constants/colors";
import { AGENTS_PRESET } from "../constants/data";

export default function TaskDetailPage({ task, onBack, onUpdateAgents }) {
  const [filterAgent, setFilterAgent] = useState("all");
  const [showAddAgent, setShowAddAgent] = useState(false);
  const [confirmRemove, setConfirmRemove] = useState(null);
  const [taskAgents, setTaskAgents] = useState(task.agents);

  const st = statusConfig[task.status] || { label: "已完成", bg: "#E3F6EF", color: "#00875A", dot: "#00875A" };
  const visibleSteps = filterAgent === "all" ? task.steps : task.steps.filter(s => s.agentId === filterAgent);

  const handleRemoveAgent = (agentId) => {
    const next = taskAgents.filter(a => a.id !== agentId);
    setTaskAgents(next);
    onUpdateAgents && onUpdateAgents(task.id, next);
    setConfirmRemove(null);
    if (filterAgent === agentId) setFilterAgent("all");
  };

  const handleAddAgent = (ag) => {
    if (taskAgents.find(a => a.id === ag.id)) return;
    const next = [...taskAgents, ag];
    setTaskAgents(next);
    onUpdateAgents && onUpdateAgents(task.id, next);
    setShowAddAgent(false);
  };

  const availableToAdd = AGENTS_PRESET.filter(a => !taskAgents.find(t => t.id === a.id));

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden", background: C.bg }}>
      <div style={{ background: C.bgDeep, padding: "16px 16px 0", flexShrink: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
          <button onClick={onBack} style={{ background: "rgba(255,255,255,0.1)", border: "none", borderRadius: 8, width: 32, height: 32, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", flexShrink: 0 }}>
            <Icon d={Icons.back} size={16} color="#fff" />
          </button>
          <div style={{ flex: 1, overflow: "hidden" }}>
            <div style={{ fontSize: 13, fontWeight: 800, color: "#fff", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{task.title}</div>
          </div>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 5, background: "rgba(255,255,255,0.1)", borderRadius: 20, padding: "4px 10px 4px 7px", flexShrink: 0 }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: st.dot }} />
            <span style={{ fontSize: 11, fontWeight: 600, color: "#fff" }}>{st.label}</span>
          </div>
        </div>
        <div style={{ display: "flex", gap: 6, overflowX: "auto", paddingBottom: 14, scrollbarWidth: "none" }}>
          <button onClick={() => setFilterAgent("all")} style={{ flexShrink: 0, background: filterAgent === "all" ? "rgba(255,255,255,0.2)" : "rgba(255,255,255,0.07)", border: `1px solid ${filterAgent === "all" ? "rgba(255,255,255,0.4)" : "rgba(255,255,255,0.12)"}`, borderRadius: 20, padding: "5px 12px", fontSize: 12, fontWeight: 700, color: "#fff", cursor: "pointer" }}>全部</button>
          {taskAgents.map(ag => (
            <button key={ag.id} onClick={() => setFilterAgent(ag.id)}
              style={{ flexShrink: 0, display: "flex", alignItems: "center", gap: 5, background: filterAgent === ag.id ? ag.color + "cc" : "rgba(255,255,255,0.07)", border: `1px solid ${filterAgent === ag.id ? ag.color : "rgba(255,255,255,0.12)"}`, borderRadius: 20, padding: "5px 10px 5px 6px", fontSize: 12, fontWeight: 700, color: "#fff", cursor: "pointer" }}>
              <div style={{ width: 18, height: 18, borderRadius: "50%", background: ag.color, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <span style={{ fontSize: 9, fontWeight: 800, color: "#fff" }}>{ag.avatar}</span>
              </div>
              {ag.name.replace("开发专家", "").replace("专家", "")}
            </button>
          ))}
        </div>
      </div>

      <div style={{ flex: 1, overflowY: "auto", padding: "16px 14px 12px" }}>
        <div style={{ background: "#fff", borderRadius: 12, border: "1px solid #E4E9F0", padding: "12px 16px", marginBottom: 14 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
            <span style={{ fontSize: 12, fontWeight: 700, color: C.textSecond }}>整体进度</span>
            <span style={{ fontSize: 12, fontWeight: 800, color: C.blue }}>{Math.round(task.steps.filter(s => s.done).length / task.steps.length * 100)}%</span>
          </div>
          <div style={{ height: 6, background: "#F0F4F8", borderRadius: 3, overflow: "hidden" }}>
            <div style={{ height: "100%", background: `linear-gradient(90deg, ${C.blue}, #4A90D9)`, borderRadius: 3, width: `${task.steps.filter(s => s.done).length / task.steps.length * 100}%`, transition: "width .4s" }} />
          </div>
          <div style={{ display: "flex", gap: 12, marginTop: 10 }}>
            {taskAgents.map(ag => {
              const agSteps = task.steps.filter(s => s.agentId === ag.id);
              const done = agSteps.filter(s => s.done).length;
              return (
                <div key={ag.id} style={{ display: "flex", alignItems: "center", gap: 5 }}>
                  <div style={{ width: 8, height: 8, borderRadius: "50%", background: ag.color }} />
                  <span style={{ fontSize: 11, color: C.textMuted }}>{ag.name.replace("开发专家", "").replace("专家", "")} {done}/{agSteps.length}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div style={{ position: "relative", paddingLeft: 28 }}>
          <div style={{ position: "absolute", left: 7, top: 8, bottom: 8, width: 2, background: "#E4E9F0", borderRadius: 1 }} />
          {visibleSteps.length === 0 && (
            <div style={{ textAlign: "center", padding: "30px 0", color: C.textMuted, fontSize: 13 }}>该智能体暂无步骤</div>
          )}
          {visibleSteps.map((step, i) => (
            <div key={i} style={{ position: "relative", marginBottom: i < visibleSteps.length - 1 ? 16 : 0 }}>
              <div style={{ position: "absolute", left: -28, top: 3, width: 16, height: 16, borderRadius: "50%", background: step.done ? "#00875A" : step.active ? C.blue : "#E4E9F0", border: step.active ? `2px solid ${C.blue}` : "none", display: "flex", alignItems: "center", justifyContent: "center" }}>
                {step.done ? <Icon d={Icons.check} size={8} color="#fff" strokeWidth={2.5} /> : step.active ? <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#fff" }} /> : null}
              </div>
              <div style={{ background: "#fff", borderRadius: 10, border: `1px solid ${step.active ? C.blue + "40" : "#E4E9F0"}`, padding: "10px 12px", boxShadow: step.active ? `0 0 0 2px ${C.blue}18` : "none" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 5 }}>
                  <div style={{ background: step.agentColor + "18", borderRadius: 5, padding: "2px 7px" }}>
                    <span style={{ fontSize: 10, fontWeight: 800, color: step.agentColor }}>{step.agent}</span>
                  </div>
                  {step.time && <span style={{ fontSize: 10, color: C.textMuted, marginLeft: "auto" }}>{step.time}</span>}
                </div>
                <div style={{ fontSize: 13, color: step.active ? C.textPrimary : step.done ? C.textSecond : C.textMuted, lineHeight: 1.5 }}>{step.text}</div>
                {step.active && (
                  <div style={{ display: "flex", gap: 4, marginTop: 8, alignItems: "center" }}>
                    <div style={{ display: "flex", gap: 3 }}>
                      {[0, 1, 2].map(d => <div key={d} style={{ width: 5, height: 5, borderRadius: "50%", background: C.blue }} />)}
                    </div>
                    <span style={{ fontSize: 11, color: C.blue }}>处理中…</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ background: "#fff", borderTop: "1px solid #E4E9F0", padding: "12px 14px 16px", flexShrink: 0 }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: C.textMuted, letterSpacing: "0.06em", marginBottom: 10 }}>参与智能体</div>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          {taskAgents.map(ag => (
            <div key={ag.id} style={{ position: "relative" }}>
              <button onClick={() => setConfirmRemove(confirmRemove === ag.id ? null : ag.id)}
                style={{ width: 44, height: 44, borderRadius: 12, background: ag.color, border: "none", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", boxShadow: confirmRemove === ag.id ? `0 0 0 2px #fff, 0 0 0 4px ${ag.color}` : "none" }}>
                <span style={{ fontSize: 16, fontWeight: 800, color: "#fff" }}>{ag.avatar}</span>
              </button>
              <div style={{ textAlign: "center", fontSize: 10, color: C.textMuted, marginTop: 3, width: 44 }}>
                {ag.name.replace("开发专家", "").replace("专家", "")}
              </div>
              {confirmRemove === ag.id && (
                <div style={{ position: "absolute", bottom: 64, left: "50%", transform: "translateX(-50%)", background: "#1A1A2E", borderRadius: 10, padding: "8px 12px", zIndex: 10, whiteSpace: "nowrap", boxShadow: "0 4px 16px rgba(0,0,0,0.25)" }}>
                  <div style={{ fontSize: 12, color: "#fff", marginBottom: 8, fontWeight: 600 }}>移除此智能体？</div>
                  <div style={{ display: "flex", gap: 6 }}>
                    <button onClick={() => handleRemoveAgent(ag.id)} style={{ background: "#CF0A2C", border: "none", borderRadius: 6, padding: "5px 10px", fontSize: 11, fontWeight: 700, color: "#fff", cursor: "pointer" }}>移除</button>
                    <button onClick={() => setConfirmRemove(null)} style={{ background: "rgba(255,255,255,0.15)", border: "none", borderRadius: 6, padding: "5px 10px", fontSize: 11, color: "#fff", cursor: "pointer" }}>取消</button>
                  </div>
                  <div style={{ position: "absolute", bottom: -6, left: "50%", transform: "translateX(-50%)", width: 12, height: 12, background: "#1A1A2E", clipPath: "polygon(0 0,100% 0,50% 100%)" }} />
                </div>
              )}
            </div>
          ))}
          {availableToAdd.length > 0 && (
            <div>
              <button onClick={() => setShowAddAgent(true)} style={{ width: 44, height: 44, borderRadius: 12, background: "#F0F4F8", border: "1.5px dashed #B0BEC5", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
                <Icon d={Icons.plus} size={18} color={C.textMuted} />
              </button>
              <div style={{ textAlign: "center", fontSize: 10, color: C.textMuted, marginTop: 3, width: 44 }}>添加</div>
            </div>
          )}
        </div>
        <div style={{ fontSize: 10, color: C.textMuted, marginTop: 8 }}>点击头像可移除该智能体</div>
      </div>

      {showAddAgent && (
        <div style={{ position: "absolute", inset: 0, zIndex: 9999, display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
          <div onClick={() => setShowAddAgent(false)} style={{ position: "absolute", inset: 0, background: "rgba(10,22,40,0.5)" }} />
          <div style={{ position: "relative", background: "#fff", borderRadius: "20px 20px 0 0", padding: "0 0 32px" }}>
            <div style={{ display: "flex", justifyContent: "center", paddingTop: 12, paddingBottom: 4 }}>
              <div style={{ width: 40, height: 4, borderRadius: 2, background: C.border }} />
            </div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 20px 14px" }}>
              <div style={{ fontSize: 16, fontWeight: 700, color: C.textPrimary }}>添加智能体</div>
              <button onClick={() => setShowAddAgent(false)} style={{ background: C.borderLight, border: "none", borderRadius: 20, width: 32, height: 32, display: "flex", alignItems: 
"center", justifyContent: "center", cursor: "pointer" }}>
                <Icon d={Icons.close} size={16} color={C.textSecond} />
              </button>
            </div>
            {availableToAdd.map(ag => (
              <div key={ag.id} onClick={() => handleAddAgent(ag)}
                style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 20px", borderTop: `1px solid ${C.borderLight}`, cursor: "pointer" }}>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: ag.color, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <span style={{ fontSize: 16, fontWeight: 800, color: "#fff" }}>{ag.avatar}</span>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 700, color: C.textPrimary }}>{ag.name}</div>
                  <div style={{ fontSize: 12, color: C.textMuted, marginTop: 1 }}>{ag.desc.slice(0, 30)}…</div>
                </div>
                <div style={{ width: 28, height: 28, borderRadius: "50%", border: `2px solid ${C.border}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Icon d={Icons.plus} size={14} color={C.blue} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
