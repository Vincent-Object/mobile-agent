import { useState } from "react";
import { Icon, Icons } from "../constants/icons";
import { statusConfig } from "../constants/colors";
import ActionBtn from "./ActionBtn";
import AgentChips from "./AgentChips";
import AgentListModal from "./AgentListModal";

export default function RunningCard({ task, onDelete, onShare, onTodo, onDetail }) {
  const [showAgents, setShowAgents] = useState(false);
  const st = statusConfig[task.status];
  const isPending = task.status !== "running";
  return (
    <div style={{ background: "#fff", borderRadius: 14, border: "1px solid #E4E9F0", padding: "14px 14px 12px", marginBottom: 10 }}>
      <div style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
        <div style={{ width: 3, borderRadius: 2, background: st.color, alignSelf: "stretch", flexShrink: 0, minHeight: 36 }} />
        <div style={{ flex: 1, overflow: "hidden" }}>
          <div onClick={onDetail} style={{ fontSize: 14, fontWeight: 700, color: "#1A1A2E", lineHeight: 1.4, marginBottom: 8, cursor: "pointer" }}>
            {task.title} <Icon d={Icons.arrow} size={12} color="#1A5FB4" />
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
            <div onClick={isPending ? () => onTodo(task.todoId) : null}
              style={{ display: "inline-flex", alignItems: "center", gap: 5, background: st.bg, borderRadius: 20, padding: "3px 10px 3px 7px", cursor: isPending ? "pointer" : "default" }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: st.dot }} />
              <span style={{ fontSize: 11, fontWeight: 600, color: st.color }}>{st.label}</span>
              {isPending && <Icon d={Icons.arrow} size={11} color={st.color} />}
            </div>
            <AgentChips agents={task.agents} onShowAll={() => setShowAgents(true)} />
          </div>
        </div>
        <div style={{ display: "flex", gap: 4, flexShrink: 0 }}>
          <ActionBtn icon={Icons.share} onClick={() => onShare(task)} title="分享" />
          <ActionBtn icon={Icons.pause} onClick={() => {}} title="暂停" />
          <ActionBtn icon={Icons.trash} onClick={() => onDelete(task.id)} title="删除" danger />
        </div>
      </div>
      <div style={{ marginTop: 12, background: "#F8FAFD", borderRadius: 8, padding: "10px 12px", border: "1px solid #F0F4F8" }}>
        {task.steps.map((step, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: i < task.steps.length - 1 ? 7 : 0 }}>
            <div style={{ width: 16, height: 16, borderRadius: "50%", background: step.done ? "#00875A" : step.active ? "#1A5FB4" : "#E4E9F0", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              {step.done ? <Icon d={Icons.check} size={9} color="#fff" strokeWidth={2.5} /> :
                step.active ? <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#fff" }} /> :
                  <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#8896A7" }} />}
            </div>
            <div style={{ flexShrink: 0, background: step.agentColor + "18", borderRadius: 4, padding: "1px 5px" }}>
              <span style={{ fontSize: 10, fontWeight: 700, color: step.agentColor }}>{step.agent}</span>
            </div>
            <span style={{ fontSize: 12, color: step.active ? "#1A1A2E" : "#8896A7", flex: 1 }}>{step.text}</span>
          </div>
        ))}
      </div>
      {showAgents && <AgentListModal agents={task.agents} onClose={() => setShowAgents(false)} />}
    </div>
  );
}
