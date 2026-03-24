import { Icon, Icons } from "../constants/icons";

export default function NavTab({ icon, label, active, onClick, badge }) {
  return (
    <button onClick={onClick} style={{ flex: 1, background: "none", border: "none", display: "flex", flexDirection: "column", alignItems: "center", gap: 4, padding: "10px 4px 6px", cursor: "pointer" }}>
      <div style={{ position: "relative" }}>
        <Icon d={Icons[icon]} size={22} color={active ? "#CF0A2C" : "#8896A7"} strokeWidth={active ? 2 : 1.5} />
        {badge > 0 && !active && (
          <div style={{ position: "absolute", top: -3, right: -4, minWidth: 14, height: 14, borderRadius: 7, background: "#CF0A2C", border: "1.5px solid #fff", display: "flex", alignItems: "center", justifyContent: "center", padding: "0 3px" }}>
            <span style={{ fontSize: 9, fontWeight: 800, color: "#fff", lineHeight: 1 }}>{badge}</span>
          </div>
        )}
      </div>
      <span style={{ fontSize: 10, fontWeight: active ? 700 : 400, color: active ? "#CF0A2C" : "#8896A7" }}>{label}</span>
    </button>
  );
}
