import { useState, useRef } from "react";
import { Icon, Icons } from "../constants/icons";
import { AGENTS_PRESET, initScheduled, initRunning, initCompleted } from "../constants/data";
import SectionHeader from "../components/SectionHeader";
import ScheduledList from "../components/ScheduledList";
import RunningCard from "../components/RunningCard";
import CompletedCard from "../components/CompletedCard";
import ShareModal from "../components/ShareModal";
import TaskDetailPage from "./TaskDetailPage";

export default function ChatPage({ onTabChange, prefilledAgent, onClearPrefill }) {
  const [scheduled, setScheduled] = useState(initScheduled);
  const [running, setRunning] = useState(initRunning);
  const [completed, setCompleted] = useState(initCompleted);
  const [selectedTask, setSelectedTask] = useState(null);
  const [shareTarget, setShareTarget] = useState(null);
  const [input, setInput] = useState("");
  const [showAtMenu, setShowAtMenu] = useState(false);
  const [atQuery, setAtQuery] = useState("");
  const inputRef = useRef(null);
  const prevPrefill = useRef(null);

  if (prefilledAgent && prefilledAgent !== prevPrefill.current) {
    prevPrefill.current = prefilledAgent;
    setTimeout(() => {
      setInput("@" + prefilledAgent + " ");
      onClearPrefill && onClearPrefill();
      inputRef.current && inputRef.current.focus();
    }, 100);
  }

  const handleInputChange = (e) => {
    const val = e.target.value;
    setInput(val);
    const atIdx = val.lastIndexOf("@");
    if (atIdx !== -1 && !val.slice(atIdx + 1).includes(" ")) {
      setShowAtMenu(true);
      setAtQuery(val.slice(atIdx + 1));
    } else {
      setShowAtMenu(false);
    }
  };

  const selectAgent = (ag) => {
    const atIdx = input.lastIndexOf("@");
    setInput(input.slice(0, atIdx) + "@" + ag.name + " ");
    setShowAtMenu(false);
    inputRef.current && inputRef.current.focus();
  };

  const filteredAgents = AGENTS_PRESET.filter(a => atQuery === "" || a.name.includes(atQuery));

  if (selectedTask) {
    return <TaskDetailPage
      task={selectedTask}
      onBack={() => setSelectedTask(null)}
      onUpdateAgents={(id, agents) => setRunning(r => r.map(t => t.id === id ? { ...t, agents } : t))}
    />;
  }

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
      <div style={{ background: "#0A1628", padding: "16px 16px 14px", flexShrink: 0 }}>
        <div style={{ fontSize: 17, fontWeight: 800, color: "#fff" }}>CodeArts Agent Space</div>
      </div>

      <div style={{ flex: 1, overflowY: "auto", padding: "16px 14px 20px", background: "#F0F2F5" }}>
        {scheduled.length > 0 && (
          <div style={{ marginBottom: 20 }}>
            <SectionHeader title="待执行" count={scheduled.length} />
            <ScheduledList tasks={scheduled} onDelete={(id) => setScheduled(s => s.filter(x => x.id !== id))} />
          </div>
        )}
        {running.length > 0 && (
          <div style={{ marginBottom: 20 }}>
            <SectionHeader title="执行中" count={running.length} />
            {running.map(task => (
              <RunningCard key={task.id} task={task}
                onDelete={(id) => setRunning(s => s.filter(x => x.id !== id))}
                onShare={setShareTarget}
                onTodo={(id) => onTabChange("todo", id)}
                onDetail={() => setSelectedTask(task)} />
            ))}
          </div>
        )}
        {completed.length > 0 && (
          <div style={{ marginBottom: 20 }}>
            <SectionHeader title="已完成" count={completed.length} />
            {completed.map(task => (
              <CompletedCard key={task.id} task={task}
                onDelete={(id) => setCompleted(s => s.filter(x => x.id !== id))}
                onShare={setShareTarget}
                onArtifact={() => onTabChange("artifact")} />
            ))}
          </div>
        )}
      </div>

      <div style={{ background: "#0A1628", padding: "10px 14px 14px", flexShrink: 0, position: "relative" }}>
        {showAtMenu && filteredAgents.length > 0 && (
          <div style={{ position: "absolute", left: 14, right: 14, bottom: "100%", background: "#1A2B45", borderRadius: "14px 14px 0 0", border: "1px solid rgba(255,255,255,0.12)", borderBottom: "none", overflow: "hidden", zIndex: 100 }}>
            <div style={{ padding: "8px 14px 6px", fontSize: 11, color: "rgba(255,255,255,0.35)", fontWeight: 600 }}>指定智能体</div>
            {filteredAgents.map(ag => (
              <div key={ag.id} onClick={() => selectAgent(ag)} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 14px", cursor: "pointer", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
                <div style={{ width: 28, height: 28, borderRadius: 8, background: ag.color, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <span style={{ fontSize: 11, fontWeight: 800, color: "#fff" }}>{ag.avatar}</span>
                </div>
                <div style={{ fontSize: 13, fontWeight: 700, color: "#fff" }}>{ag.name}</div>
              </div>
            ))}
          </div>
        )}
        <div style={{ display: "flex", gap: 8, alignItems: "center", background: "rgba(255,255,255,0.09)", borderRadius: 12, border: "1px solid rgba(255,255,255,0.12)", padding: "10px 14px" }}>
          <Icon d={Icons.image} size={18} color="rgba(255,255,255,0.5)" />
          <input ref={inputRef} value={input} onChange={handleInputChange}
            placeholder="描述任务，输入 @ 指定智能体..."
            style={{ flex: 1, background: "none", border: "none", outline: "none", fontSize: 13, color: "#fff", fontFamily: "inherit" }} />
          <Icon d={Icons.send} size={18} color={input ? "#CF0A2C" : "rgba(255,255,255,0.3)"} />
        </div>
      </div>

      {shareTarget && <ShareModal taskTitle={shareTarget.title} onClose={() => setShareTarget(null)} />}
    </div>
  );
}
