export const C = {
  bg: "#F0F2F5", bgCard: "#FFFFFF", bgDeep: "#0A1628", bgDeepMid: "#0D2144",
  primary: "#CF0A2C", primaryLight: "#FFF0F2",
  blue: "#1A5FB4", blueLight: "#E8F0FD", blueMid: "#4A90D9",
  success: "#00875A", successLight: "#E3F6EF",
  warning: "#FF8C00", warningLight: "#FFF4E0",
  danger: "#CF0A2C", dangerLight: "#FFF0F2",
  purple: "#6941C6", purpleLight: "#F4F0FF",
  textPrimary: "#1A1A2E", textSecond: "#4A5568", textMuted: "#8896A7",
  border: "#E4E9F0", borderLight: "#F0F4F8",
  navBg: "#FFFFFF", navActive: "#CF0A2C",
  shadow: "0 1px 3px rgba(0,0,0,0.08), 0 4px 12px rgba(0,0,0,0.04)",
};

export const statusConfig = {
  running:      { label: "执行中",    bg: "#E8F0FD", color: "#1A5FB4", dot: "#1A5FB4" },
  confirm_user: { label: "待你确认",  bg: "#FFF4E0", color: "#FF8C00", dot: "#FF8C00" },
  confirm_team: { label: "待团队确认",bg: "#F4F0FF", color: "#6941C6", dot: "#6941C6" },
};

export const fileTypeColor = (t) =>
  ({ DOCX: "#2B5CE6", PDF: "#E63946", SQL: "#00875A", IMG: "#FF8C00", CODE: "#6941C6" }[t] || "#4A5568");
