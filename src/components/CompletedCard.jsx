import { Icon, Icons } from "../constants/icons";
import { fileTypeColor } from "../constants/colors";
import ActionBtn from "./ActionBtn";

export default function CompletedCard({ task, onDelete, onShare, onArtifact }) {
  return (
    <div style={{ background: "#fff", borderRadius: 14, border: "1px solid #E4E9F0", padding: "14px 14px 12px", marginBottom: 10 }}>
      <div style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
        <div style={{ width: 3, borderRadius: 2, background: "#00875A", alignSelf: "stretch", flexShrink: 0, minHeight: 36 }} />
        <div style={{ flex: 1, overflow: "hidden" }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: "#1A1A2E", lineHeight: 1.4, marginBottom: 6 }}>{task.title}</div>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 5, background: "#E3F6EF", borderRadius: 20, padding: "3px 10px 3px 7px" }}>
            <Icon d={Icons.check} size={11} color="#00875A" strokeWidth={2.5} />
            <span style={{ fontSize: 11, fontWeight: 600, color: "#00875A" }}>已完成</span>
          </div>
        </div>
        <div style={{ display: "flex", gap: 4 }}>
          <ActionBtn icon={Icons.share} onClick={() => onShare(task)} title="分享" />
          <ActionBtn icon={Icons.trash} onClick={() => onDelete(task.id)} title="删除" danger />
        </div>
      </div>
      <div style={{ marginTop: 12, display: "flex", flexDirection: "column", gap: 6 }}>
        {task.artifacts.map((file, i) => (
          <div key={i} onClick={() => onArtifact(file)} style={{ display: "flex", alignItems: "center", gap: 10, background: "#F8FAFD", borderRadius: 8, padding: "8px 12px", border: "1px solid #F0F4F8", cursor: "pointer" }}>
            <div style={{ width: 32, height: 32, borderRadius: 7, background: fileTypeColor(file.type), display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ fontSize: 9, fontWeight: 800, color: "#fff" }}>{file.type}</span>
            </div>
            <div style={{ flex: 1, overflow: "hidden" }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: "#1A1A2E", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{file.name}</div>
              <div style={{ fontSize: 11, color: "#8896A7" }}>{file.size}</div>
            </div>
            <Icon d={Icons.arrow} size={14} color="#1A5FB4" />
          </div>
        ))}
      </div>
    </div>
  );
}
