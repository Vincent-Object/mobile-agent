import { Icon, Icons } from "../constants/icons";

export default function TodoPage({ highlightId }) {
  const todos = [
    { id: "todo-r2", title: "确认支付SDK异常处理策略", from: "对接第三方支付SDK，处理异常场景", urgent: true },
    { id: "todo-r3", title: "审查自动化测试脚本策略", from: "自动化测试脚本生成（覆盖核心流程）", urgent: false },
  ];
  return (
    <div style={{ flex: 1, overflowY: "auto", background: "#F0F2F5" }}>
      <div style={{ background: "#0A1628", padding: "16px 16px 20px" }}>
        <div style={{ fontSize: 18, fontWeight: 800, color: "#fff" }}>待办事项</div>
        <div style={{ fontSize: 12, color: "rgba(255,255,255,0.45)", marginTop: 2 }}>2 项等待你的确认</div>
      </div>
      <div style={{ padding: "16px 14px" }}>
        {todos.map(todo => {
          const hl = todo.id === highlightId;
          return (
            <div key={todo.id} style={{ background: hl ? "#FFF8E1" : "#fff", borderRadius: 14, border: `2px solid ${hl ? "#FF8C00" : "#E4E9F0"}`, padding: "14px", marginBottom: 12 }}>
              {hl && (
                <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 8 }}>
                  <Icon d={Icons.alert} size={14} color="#FF8C00" />
                  <span style={{ fontSize: 11, fontWeight: 700, color: "#FF8C00" }}>需要你的确认</span>
                </div>
              )}
              <div style={{ fontSize: 14, fontWeight: 700, color: "#1A1A2E", marginBottom: 4 }}>{todo.title}</div>
              <div style={{ fontSize: 12, color: "#8896A7" }}>来自任务：{todo.from}</div>
              <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
                <button style={{ flex: 1, background: "#1A5FB4", border: "none", borderRadius: 10, padding: "10px 0", fontSize: 13, fontWeight: 700, color: "#fff", cursor: "pointer" }}>确认执行</button>
                <button style={{ flex: 1, background: "#F0F4F8", border: "none", borderRadius: 10, padding: "10px 0", fontSize: 13, fontWeight: 600, color: "#4A5568", cursor: "pointer" }}>查看详情</button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
