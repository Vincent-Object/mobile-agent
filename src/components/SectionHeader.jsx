export default function SectionHeader({ title, count }) {
  return (
    <div style={{ display: "flex", alignItems: "center", marginBottom: 10, gap: 8 }}>
      <span style={{ fontSize: 13, fontWeight: 700, color: "#4A5568" }}>{title}</span>
      <span style={{ fontSize: 11, background: "#F0F4F8", borderRadius: 10, padding: "1px 7px", color: "#8896A7", fontWeight: 600 }}>{count}</span>
    </div>
  );
}
