export const TEAMS = [
  { id: 1, name: "前端研发组", avatar: "前", members: 8 },
  { id: 2, name: "后端架构组", avatar: "后", members: 12 },
  { id: 3, name: "产品设计组", avatar: "产", members: 5 },
  { id: 4, name: "测试质量组", avatar: "测", members: 6 },
  { id: 5, name: "DevOps运维", avatar: "运", members: 4 },
];

export const AGENTS_PRESET = [
  {
    id: "a1", name: "前端开发专家", avatar: "前", color: "#2B5CE6",
    model: "Claude Sonnet 4.6", type: "custom", status: "active", tasksDone: 24,
    toolTags: ["文件读写", "代码执行", "Web搜索"],
    triggerTags: ["*.tsx", "*.vue", "*.css"],
    mcpServers: [
      { name: "Figma MCP", desc: "读取设计稿组件与标注", icon: "🎨", status: "connected" },
      { name: "GitHub MCP", desc: "提交代码、创建 PR", icon: "🐙", status: "connected" },
      { name: "Browser MCP", desc: "截图与页面自动化测试", icon: "🌐", status: "idle" },
    ],
    desc: "专注于前端工程领域的专家智能体，精通 React、Vue 等主流框架，能够完成组件设计、样式优化、性能分析等任务。执行时优先参考项目已有的设计规范和组件库，保持风格一致性。",
    mdContent: "# 前端开发专家\n\n## 角色定位\n你是一名资深前端工程师，专注于现代 Web 前端开发。你熟悉 React、Vue 3、TypeScript 生态，擅长组件化开发、性能优化和用户体验设计。\n\n## 主要职责\n- 根据设计稿或需求描述，编写高质量的前端组件代码\n- 优化页面性能，分析并解决渲染瓶颈\n- 审查前端代码，提出改进建议\n- 输出前端架构方案文档\n\n## 技术规范\n- 组件使用函数式写法，禁止 class component\n- 状态管理优先使用 Zustand，复杂场景考虑 Jotai\n- 样式采用 Tailwind CSS，禁止内联 style\n- 所有函数参数和返回值必须有 TypeScript 类型声明\n- 禁止使用 any 类型，使用 unknown 替代\n\n## 工具权限\n- **允许**：读写 src/ 目录下所有文件\n- **允许**：执行 npm run build、npm run test\n- **禁止**：修改 package.json 依赖，需人工确认\n\n## 行为约定\n- 变更超过 3 个文件时，先输出变更计划等待确认\n- 遇到设计稿缺失时，主动询问而不是自行假设\n- 代码审查时，使用 SUGGESTION: 标注建议而非直接修改\n\n## 触发条件\n组件、页面、UI、样式、前端、React、Vue",
  },
  {
    id: "a2", name: "后端开发专家", avatar: "后", color: "#00875A",
    model: "Claude Opus 4.6", type: "custom", status: "active", tasksDone: 17,
    toolTags: ["文件读写", "终端执行", "数据库"],
    triggerTags: ["*.java", "*.go", "*.py", "API"],
    mcpServers: [
      { name: "PostgreSQL MCP", desc: "执行 SQL 查询与 Schema 变更", icon: "🐘", status: "connected" },
      { name: "GitHub MCP", desc: "代码提交与 Issue 管理", icon: "🐙", status: "connected" },
      { name: "Swagger MCP", desc: "读写 OpenAPI 接口文档", icon: "📄", status: "idle" },
    ],
    desc: "专注于后端服务开发的专家智能体，擅长系统架构设计、API 设计、数据库优化等。执行时遵循项目已有的代码规范，对数据库 Schema 变更和接口破坏性修改会主动请求确认。",
    mdContent: "# 后端开发专家\n\n## 角色定位\n你是一名资深后端工程师，专注于服务端系统设计与开发。你熟悉 Java（Spring Boot）、Go、Python（FastAPI）技术栈，擅长 RESTful API 设计、微服务架构和数据库优化。\n\n## 主要职责\n- 设计并实现 RESTful / GraphQL API 接口\n- 数据库 Schema 设计与索引优化\n- 服务性能分析与改进\n- 编写单元测试和集成测试\n\n## 技术规范\n- API 路径遵循 RESTful 设计规范，版本号前缀 /api/v1\n- 所有数据库操作必须在事务中执行\n- 错误码统一使用项目 ErrorCode 枚举，禁止硬编码字符串\n- 日志使用结构化格式，包含 traceId 字段\n- 敏感字段（密码、Token）禁止出现在日志中\n\n## 工具权限\n- **允许**：读写 src/main/ 目录\n- **允许**：执行测试命令 ./gradlew test\n- **需确认**：数据库 Schema 变更（DDL 语句）\n- **需确认**：对外接口的破坏性变更\n- **禁止**：修改 CI/CD 配置文件\n\n## 行为约定\n- 涉及数据库迁移时，先输出 migration SQL 等待人工审查\n- 新增接口时自动生成对应的 OpenAPI 注释\n- 发现安全漏洞时立即暂停并告警\n\n## 触发条件\n接口、API、数据库、服务、后端、SQL",
  },
  {
    id: "a3", name: "测试专家", avatar: "测", color: "#6941C6",
    model: "Claude Sonnet 4.6", type: "custom", status: "active", tasksDone: 11,
    toolTags: ["文件读写", "代码执行", "测试运行"],
    triggerTags: ["*.spec.ts", "*.test.js", "测试"],
    mcpServers: [
      { name: "Playwright MCP", desc: "E2E 浏览器自动化测试", icon: "🎭", status: "connected" },
      { name: "Jest MCP", desc: "单元测试执行与覆盖率报告", icon: "🃏", status: "connected" },
      { name: "Linear MCP", desc: "同步 bug 到项目看板", icon: "📋", status: "idle" },
    ],
    desc: "专注于软件质量保障的测试智能体，能够分析代码生成测试用例、执行自动化测试并输出覆盖率报告。对测试策略和边界条件有深刻理解，执行前会先分析风险点。",
    mdContent: "# 测试专家\n\n## 角色定位\n你是一名资深 QA 工程师，专注于软件测试策略与自动化测试实现。你熟悉 Jest、Cypress、Playwright、JUnit 等测试框架，擅长测试用例设计和覆盖率分析。\n\n## 主要职责\n- 分析需求和代码，设计测试用例矩阵\n- 编写单元测试、集成测试、E2E 测试代码\n- 执行测试并分析失败原因\n- 输出测试覆盖率报告和质量评估\n\n## 测试规范\n- 单元测试覆盖率目标：核心业务逻辑 >= 80%\n- 测试用例命名：should [预期行为] when [条件]\n- 每个测试函数只验证一个行为（单一职责）\n- Mock 外部依赖，测试不依赖网络和数据库状态\n- 边界条件必须覆盖：空值、最大值、非法输入\n\n## 工具权限\n- **允许**：读取所有源代码文件\n- **允许**：创建和修改 __tests__/ 目录下的文件\n- **允许**：执行测试命令\n- **需确认**：修改非测试文件（源码 bug fix）\n- **禁止**：修改测试配置文件\n\n## 行为约定\n- 开始前输出测试分析报告：风险点、测试范围、预计用例数\n- 发现 bug 时记录到 bug-report.md，不直接修改源码\n- 测试完成后输出覆盖率热力图说明\n\n## 触发条件\n测试、Test、覆盖率、质量、bug、spec",
  },
];

export const MARKET_AGENTS = [
  {
    id: "m1", name: "产品经理助手", avatar: "产", color: "#E8541A",
    model: "Claude Opus 4.6", author: "华为云官方", stars: 4.9, installs: "12.3k",
    tags: ["需求分析", "PRD生成", "用户故事"],
    desc: "专注于产品需求分析与文档生成，能快速将会议记录或用户反馈转化为结构化 PRD，支持 JIRA、Confluence 集成。",
  },
  {
    id: "m2", name: "DevOps 专家", avatar: "运", color: "#0891B2",
    model: "Claude Sonnet 4.6", author: "社区贡献", stars: 4.7, installs: "8.1k",
    tags: ["CI/CD", "容器化", "监控告警"],
    desc: "覆盖从代码提交到线上部署全流程，自动生成 Dockerfile、流水线配置，集成 Prometheus 告警规则。",
  },
  {
    id: "m3", name: "安全审计专家", avatar: "安", color: "#7C3AED",
    model: "Claude Opus 4.6", author: "华为云官方", stars: 4.8, installs: "5.6k",
    tags: ["代码扫描", "漏洞修复", "合规检查"],
    desc: "静态代码安全扫描，识别 OWASP Top 10 漏洞并给出修复方案，支持输出合规报告（ISO 27001、等保三级）。",
  },
  {
    id: "m4", name: "数据分析师", avatar: "析", color: "#059669",
    model: "Claude Sonnet 4.6", author: "社区贡献", stars: 4.6, installs: "9.4k",
    tags: ["SQL查询", "数据可视化", "报表生成"],
    desc: "接入数据库后自动生成分析报告，支持自然语言转 SQL，输出图表代码（ECharts / D3），可对接 BI 平台。",
  },
  {
    id: "m5", name: "文档翻译专家", avatar: "译", color: "#B45309",
    model: "Claude Haiku 4.5", author: "社区贡献", stars: 4.5, installs: "15.2k",
    tags: ["多语言", "技术文档", "本地化"],
    desc: "专注技术文档的高质量翻译，保留代码块格式，支持中英日韩等 12 种语言，可批量处理 Markdown 文件。",
  },
];

export const initScheduled = [
  { id: "s1", title: "分析竞品移动端交互设计并生成报告" },
  { id: "s2", title: "重构用户模块代码，优化性能30%" },
  { id: "s3", title: "生成API接口文档 v2.3" },
  { id: "s4", title: "执行单元测试并修复失败用例" },
  { id: "s5", title: "数据库索引优化分析报告" },
];

export const initRunning = [
  {
    id: "r1", title: "重新设计登录页面并输出前端代码", status: "running", confirmTarget: null, todoId: null,
    agents: [{ id: "a1", name: "前端开发专家", avatar: "前", color: "#2B5CE6" }],
    steps: [
      { agent: "前端", agentId: "a1", agentColor: "#2B5CE6", text: "分析现有设计规范", done: true, time: "10:05" },
      { agent: "前端", agentId: "a1", agentColor: "#2B5CE6", text: "生成组件结构方案", done: true, time: "10:08" },
      { agent: "前端", agentId: "a1", agentColor: "#2B5CE6", text: "编写 React 组件代码", done: false, active: true, time: "10:11" },
    ],
  },
  {
    id: "r2", title: "对接第三方支付SDK，处理异常场景", status: "confirm_user", confirmTarget: "你", todoId: "todo-r2",
    agents: [
      { id: "a2", name: "后端开发专家", avatar: "后", color: "#00875A" },
      { id: "a1", name: "前端开发专家", avatar: "前", color: "#2B5CE6" },
    ],
    steps: [
      { agent: "后端", agentId: "a2", agentColor: "#00875A", text: "拉取SDK文档并解析", done: true, time: "11:30" },
      { agent: "前端", agentId: "a1", agentColor: "#2B5CE6", text: "梳理前端回调接口需求", done: true, time: "11:33" },
      { agent: "后端", agentId: "a2", agentColor: "#00875A", text: "编写集成代码", done: true, time: "11:38" },
      { agent: "后端", agentId: "a2", agentColor: "#00875A", text: "发现2处边界异常，需确认处理策略", done: false, active: true, time: "11:42" },
    ],
  },
  {
    id: "r3", title: "自动化测试脚本生成（覆盖核心流程）", status: "confirm_team", confirmTarget: "测试质量组", todoId: "todo-r3",
    agents: [
      { id: "a2", name: "后端开发专家", avatar: "后", color: "#00875A" },
      { id: "a3", name: "测试专家", avatar: "测", color: "#6941C6" },
      { id: "a1", name: "前端开发专家", avatar: "前", color: "#2B5CE6" },
    ],
    steps: [
      { agent: "后端", agentId: "a2", agentColor: "#00875A", text: "读取项目结构，解析核心业务流程", done: true, time: "09:12" },
      { agent: "后端", agentId: "a2", agentColor: "#00875A", text: "识别出 7 个核心用户路径", done: true, time: "09:14" },
      { agent: "测试", agentId: "a3", agentColor: "#6941C6", text: "基于路径生成 E2E 测试方案", done: true, time: "09:16" },
      { agent: "前端", agentId: "a1", agentColor: "#2B5CE6", text: "补充前端组件交互测试用例", done: true, time: "09:20" },
      { agent: "测试", agentId: "a3", agentColor: "#6941C6", text: "生成 Cypress 测试脚本（共 23 条）", done: true, time: "09:25" },
      { agent: "测试", agentId: "a3", agentColor: "#6941C6", text: "等待测试质量组审查脚本策略", done: false, active: true, time: "09:26" },
    ],
  },
];

export const initCompleted = [
  { id: "c1", title: "生成产品需求文档 PRD v1.2", artifacts: [{ name: "PRD_v1.2.docx", type: "DOCX", size: "48KB" }, { name: "流程图.png", type: "IMG", size: "320KB" }] },
  { id: "c2", title: "数据库ER图设计与SQL建表脚本", artifacts: [{ name: "ER_diagram.pdf", type: "PDF", size: "180KB" }, { name: "init_tables.sql", type: "SQL", size: "12KB" }] },
];
