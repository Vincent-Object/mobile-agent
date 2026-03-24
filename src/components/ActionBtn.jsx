import { Icon } from "../constants/icons";

export default function ActionBtn({ icon, onClick, title, danger }) {
  return (
    <button onClick={onClick} title={title}
      style={{ width: 30, height: 30, background: danger ? "#FFF0F2" : "#F0F4F8", border: "none", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
      <Icon d={icon} size={15} color={danger ? "#CF0A2C" : "#4A5568"} />
    </button>
  );
}
