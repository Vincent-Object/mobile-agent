import { useState } from "react";
import { Icon, Icons } from "../constants/icons";

export default function EditAgentModal({ agent, onClose, onSave }) {
  const [name, setName] = useState(agent.name);
  const [desc, setDesc] = useState(agent.desc);
  const [model, setModel] = useState(agent.model);
  const [toolInput, setToolInput] = useState(agent.toolTags.join(", "));
  const [triggerInput, setTriggerInput] = useState(agent.triggerTags.join(", "));
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    onSave({
      ...agent, name, desc, model,
      toolTags: toolInput.split(",").map(s => s.trim()).filter(Boolean),
      triggerTags: triggerInput.split(",").map(s => s.trim()).filter(Boolean),
    });
    setSaved(true);
    setTimeout(onClose, 900);
  };

  const fieldStyle = { width: "100%", background: "#F8FAFD", border: "1px solid #E4E9F0", borderRadius: 10, padding: "10px 12px", fontSize: 13, color: "#1A1A2E", fontFamily: "inherit", outline: "none", boxSizing: "border-box" };
  const labelStyle = { fontSize: 11, fontWeight: 700, color: "#8896A7", letterSpacing: "0.06em", marginBottom: 6, display: "block" };

  return (
    <div style={{ position: "absolute", inset: 0, zIndex: 9999, display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
      <div onClick={onClose} style={{ position: "absolute", inset: 0, background: "rgba(10,22,40,0.55)" }} />
      <div style={{ position: "relative", background: "#fff", borderRadius: "20px 20px 0 0", maxHeight: "85vh", display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", justifyContent: "center", paddingTop: 12, flexShrink: 0 }}>
          <div style={{ width: 40, height: 4, borderRadius: 2, background: "#E4E9F0" }} />
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 20px 14px", flexShrink: 0 }}>
          <div style={{ fontSize: 16, fontWeight: 700, color: "#1A1A2E" }}>编辑智能体</div>
          <button onClick={onClose} style={{ background: "#F0F4F8", border: "none", borderRadius: 20, width: 32, height: 32, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
            <Icon d={Icons.close} size={16} color="#4A5568" />
          </button>
        </div>
        <div style={{ flex: 1, overflowY: "auto", padding: "0 20px 20px" }}>
          <div style={{ marginBottom: 14 }}>
            <label style={labelStyle}>智能体名称</label>
            <input value={name} onChange={e => setName(e.target.value)} style={fieldStyle} />
          </div>
          <div style={{ marginBottom: 14 }}>
            <label style={labelStyle}>底层模型</label>
            <div style={{ display: "flex", gap: 8 }}>
              {["Claude Sonnet 4.6", "Claude Opus 4.6", "Claude Haiku 4.5"].map(m => (
                <button key={m} onClick={() => setModel(m)} style={{ flex: 1, background: model === m ? "#1A5FB4" : "#F8FAFD", border: `1px solid ${model === m ? "#1A5FB4" : "#E4E9F0"}`, borderRadius: 8, padding: "8px 4px", fontSize: 10, fontWeight: 700, color: model === m ? "#fff" : "#4A5568", cursor: "pointer", lineHeight: 1.3 }}>
                  {m.replace("Claude ", "").replace(" 4.6", "").replace(" 4.5", "")}
                </button>
              ))}
            </div>
          </div>
          <div style={{ marginBottom: 14 }}>
            <label style={labelStyle}>能力描述</label>
            <textarea value={desc} onChange={e => setDesc(e.target.value)} rows={4} style={{ ...fieldStyle, resize: "none" }} />
          </div>
          <div style={{ marginBottom: 14 }}>
            <label style={labelStyle}>工具权限（逗号分隔）</label>
            <input value={toolInput} onChange={e => setToolInput(e.target.value)} style={fieldStyle} />
          </div>
          <div style={{ marginBottom: 20 }}>
            <label style={labelStyle}>触发条件（逗号分隔）</label>
            <input value={triggerInput} onChange={e => setTriggerInput(e.target.value)} style={fieldStyle} />
          </div>
          <button onClick={handleSave} style={{ width: "100%", background: saved ? "#00875A" : "#1A5FB4", border: "none", borderRadius: 12, padding: "14px 0", fontSize: 15, fontWeight: 700, color: "#fff", cursor: "pointer", transition: "background .2s" }}>
            {saved ? "✓ 已保存" : "保存修改"}
          </button>
        </div>
      </div>
    </div>
  );
}
