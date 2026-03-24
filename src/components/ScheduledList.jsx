import { Icon, Icons } from "../constants/icons";

export default function ScheduledList({ tasks, onDelete }) {
  const visible = tasks.slice(0, 3);
  const extra = tasks.length - 3;
  return (
    <div style={{ background: "#fff", borderRadius: 14, border: "1px solid #E4E9F0", overflow: "hidden" }}>
      {visible.map((task, i) => (
        <div key={task.id} style={{ display: "flex", alignItems: "center", gap: 10, padding: "11px 14px", borderBottom: (i < visible.length - 1 || extra > 0) ? "1px solid #F0F4F8" : "none" }}>
          <div style={{ width: 20, height: 20, borderRadius: "50%", background: "#E8F0FD", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <span style={{ fontSize: 10, fontWeight: 800, color: "#1A5FB4" }}>{i + 1}</span>
          </div>
          <div style={{ flex: 1, overflow: "hidden" }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: "#1A1A2E", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{task.title}</div>
          </div>
          <button onClick={() => onDelete(task.id)} style={{ background: "none", border: "none", padding: "4px", cursor: "pointer" }}>
            <Icon d={Icons.close} size={14} color="#8896A7" />
          </button>
        </div>
      ))}
      {extra > 0 && (
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 4, padding: "9px 14px", background: "#F0F4F8" }}>
          <span style={{ fontSize: 12, color: "#8896A7", fontWeight: 600 }}>还有 {extra} 个预约任务</span>
        </div>
      )}
    </div>
  );
}
