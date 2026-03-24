import { fileTypeColor } from "../constants/colors";

export default function ArtifactPage() {
  const files = [
    { name: "PRD_v1.2.docx", type: "DOCX", size: "48KB", task: "生成产品需求文档 PRD v1.2", time: "今日 11:30" },
    { name: "流程图.png", type: "IMG", size: "320KB", task: "生成产品需求文档 PRD v1.2", time: "今日 11:30" },
    { name: "ER_diagram.pdf", type: "PDF", size: "180KB", task: "数据库ER图设计与SQL建表脚本", time: "昨日 16:20" },
    { name: "init_tables.sql", type: "SQL", size: "12KB", task: "数据库ER图设计与SQL建表脚本", time: "昨日 16:20" },
  ];
  return (
    <div style={{ flex: 1, overflowY: "auto", background: "#F0F2F5" }}>
      <div style={{ background: "#0A1628", padding: "16px 16px 20px" }}>
        <div style={{ fontSize: 18, fontWeight: 800, color: "#fff" }}>制品库</div>
        <div style={{ fontSize: 12, color: "rgba(255,255,255,0.45)", marginTop: 2 }}>{files.length} 个文件</div>
      </div>
      <div style={{ padding: "16px 14px" }}>
        {files.map((file, i) => (
          <div key={i} style={{ background: "#fff", borderRadius: 14, border: "1px solid #E4E9F0", padding: "12px 14px", marginBottom: 10, display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 40, height: 40, borderRadius: 10, background: fileTypeColor(file.type), display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ fontSize: 10, fontWeight: 800, color: "#fff" }}>{file.type}</span>
            </div>
            <div style={{ flex: 1, overflow: "hidden" }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#1A1A2E" }}>{file.name}</div>
              <div style={{ fontSize: 11, color: "#8896A7", marginTop: 1, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{file.task}</div>
              <div style={{ fontSize: 11, color: "#8896A7" }}>{file.size} · {file.time}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
