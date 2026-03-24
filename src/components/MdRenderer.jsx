export default function MdRenderer({ content }) {
  const lines = content.split("\\n");
  const renderInline = (text) => {
    const parts = text.split(/(\*\*[^*]+\*\*)/g);
    return parts.map((p, j) =>
      p.startsWith("**") && p.endsWith("**")
        ? <span key={j} style={{ color: "#FFA657", fontWeight: 700 }}>{p.slice(2, -2)}</span>
        : <span key={j}>{p}</span>
    );
  };
  return (
    <div style={{ padding: "16px 18px", fontFamily: "monospace" }}>
      {lines.map((line, i) => {
        if (line.startsWith("# ")) return <div key={i} style={{ fontSize: 16, fontWeight: 800, color: "#E6EDF3", marginBottom: 12, marginTop: i === 0 ? 0 : 16, paddingBottom: 8, borderBottom: "1px solid rgba(255,255,255,0.08)" }}>{line.slice(2)}</div>;
        if (line.startsWith("## ")) return <div key={i} style={{ fontSize: 13, fontWeight: 700, color: "#79C0FF", marginTop: 14, marginBottom: 6 }}>{line.slice(3)}</div>;
        if (line.trim() === "") return <div key={i} style={{ height: 4 }} />;
        if (line.startsWith("- ") || line.startsWith("* ")) return (
          <div key={i} style={{ display: "flex", gap: 8, marginBottom: 3 }}>
            <span style={{ color: "#58A6FF", flexShrink: 0 }}>·</span>
            <span style={{ fontSize: 12, color: "#C9D1D9", lineHeight: 1.6 }}>{renderInline(line.slice(2))}</span>
          </div>
        );
        return <div key={i} style={{ fontSize: 12, color: "#8B949E", lineHeight: 1.6, marginBottom: 2 }}>{renderInline(line)}</div>;
      })}
    </div>
  );
}
