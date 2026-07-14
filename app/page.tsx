"use client";

import {
  Activity,
  AlertTriangle,
  Bell,
  Building2,
  Check,
  ChevronDown,
  ChevronRight,
  CircleHelp,
  Clock3,
  Cpu,
  Database,
  DatabaseZap,
  Download,
  Eye,
  FileKey,
  Filter,
  Gauge,
  HardDrive,
  Key,
  KeyRound,
  LayoutDashboard,
  LockKeyhole,
  LogIn,
  Menu,
  MoreHorizontal,
  Network,
  Plus,
  Radio,
  RefreshCw,
  Route,
  ScrollText,
  Search,
  ServerCog,
  ShieldCheck,
  ShieldEllipsis,
  SlidersHorizontal,
  Sparkles,
  TriangleAlert,
  UserRound,
  Users,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";

type PageKey =
  | "overview"
  | "users"
  | "organizations"
  | "authentication"
  | "permissions"
  | "access"
  | "credentials"
  | "audit"
  | "data"
  | "alerts"
  | "monitoring";

type DrawerKind = "user" | "incident" | "audit" | null;
type ResourceDetailKind = "organizations" | "authentication" | "permissions" | "access" | "credentials" | "data" | "service";
type UtilityPanelKind = "help" | "notifications" | null;

const navGroups: Array<{
  label: string;
  items: Array<{ key: PageKey; label: string; icon: typeof LayoutDashboard }>;
}> = [
  {
    label: "首页",
    items: [{ key: "overview", label: "安全运营概览", icon: LayoutDashboard }],
  },
  {
    label: "身份与访问",
    items: [
      { key: "users", label: "用户管理", icon: Users },
      { key: "organizations", label: "组织管理", icon: Building2 },
      { key: "authentication", label: "统一认证", icon: LogIn },
      { key: "permissions", label: "权限管理", icon: KeyRound },
      { key: "access", label: "访问控制", icon: Route },
      { key: "credentials", label: "Token 管理", icon: Key },
    ],
  },
  {
    label: "安全治理",
    items: [
      { key: "audit", label: "日志审计", icon: ScrollText },
      { key: "data", label: "数据安全", icon: DatabaseZap },
      { key: "alerts", label: "安全事件与预警", icon: TriangleAlert },
    ],
  },
  {
    label: "运行保障",
    items: [{ key: "monitoring", label: "系统监控", icon: Activity }],
  },
];

const pageMeta: Record<PageKey, { title: string; desc: string }> = {
  overview: { title: "安全运营概览", desc: "统一掌握身份、权限、数据风险与平台运行状态" },
  users: { title: "用户管理", desc: "管理平台用户、账号状态与业务空间成员关系" },
  organizations: { title: "组织管理", desc: "维护组织架构、部门关系与空间归属" },
  authentication: { title: "统一认证", desc: "配置身份源、目录同步与平台登录策略" },
  permissions: { title: "权限管理", desc: "通过角色和资源权限树执行最小权限授权" },
  access: { title: "访问控制", desc: "按身份、环境、时间和风险条件持续验证访问" },
  credentials: { title: "Token 管理（访问凭证）", desc: "管理系统间调用凭证的范围、有效期与轮换" },
  audit: { title: "日志审计", desc: "追溯用户、动作、资源、结果与策略判断过程" },
  data: { title: "数据安全", desc: "统一管理数据分类分级、保护策略和风险发现" },
  alerts: { title: "安全事件与预警", desc: "聚合风险信号，形成可分派、可处置的事件闭环" },
  monitoring: { title: "系统监控", desc: "观察基础服务、依赖组件与后台任务运行状态" },
};

const incidents = [
  { level: "严重", title: "高等级数据异常导出", type: "数据", target: "船舶总体参数数据集", owner: "王海", time: "18 分钟", status: "调查中" },
  { level: "高", title: "服务账号来自新地域调用", type: "Token", target: "ai-gateway-prod", owner: "李楠", time: "1 小时 12 分", status: "待处理" },
  { level: "高", title: "外部协作账号即将到期仍活跃", type: "身份", target: "ext_zhangwei", owner: "赵悦", time: "3 小时 40 分", status: "待处理" },
  { level: "中", title: "临时高权限授权超期", type: "权限", target: "数据流通运营组", owner: "陈凯", time: "9 小时", status: "已控制" },
];

const usersData = [
  { name: "王海", account: "wanghai", org: "平台研发中心", space: "平台运营空间", role: "安全管理员", login: "今天 09:42", status: "正常" },
  { name: "李楠", account: "linan", org: "数据工程部", space: "高质量数据集", role: "空间管理员", login: "今天 08:16", status: "正常" },
  { name: "张伟（外部）", account: "ext_zhangwei", org: "外部协作单位", space: "联合创新空间", role: "外部协作人员", login: "昨天 20:31", status: "即将到期" },
  { name: "陈凯", account: "chenkai", org: "审计合规部", space: "全平台", role: "审计管理员", login: "昨天 16:04", status: "正常" },
  { name: "周敏", account: "zhoumin", org: "知识工程部", space: "知识工程中心", role: "普通成员", login: "7 月 12 日", status: "锁定" },
];

const services = [
  { name: "统一门户", center: "船智协同 AI 门户", state: "正常", latency: 86, error: "0.03%", instances: "4/4" },
  { name: "数据集生产服务", center: "高质量数据集生产中心", state: "正常", latency: 142, error: "0.08%", instances: "6/6" },
  { name: "模型统一网关", center: "AI 能力中心", state: "降级", latency: 486, error: "1.24%", instances: "7/8" },
  { name: "知识检索服务", center: "知识工程中心", state: "正常", latency: 178, error: "0.12%", instances: "5/5" },
  { name: "数据流通网关", center: "数据流通中心", state: "正常", latency: 126, error: "0.05%", instances: "3/3" },
  { name: "统一认证服务", center: "基础支撑服务", state: "正常", latency: 64, error: "0.01%", instances: "4/4" },
];

function Tag({ children, tone = "neutral" }: { children: React.ReactNode; tone?: "success" | "warning" | "danger" | "info" | "purple" | "neutral" }) {
  return <span className={`tag tag-${tone}`}><span className="tag-dot" />{children}</span>;
}

function DemoBadge() {
  return <span className="demo-badge"><Sparkles size={12} /> 演示数据</span>;
}

function toneFor(value: string) {
  if (["正常", "已启用", "成功", "已控制", "健康"].includes(value)) return "success" as const;
  if (["严重", "异常", "失败", "锁定"].includes(value)) return "danger" as const;
  if (["高", "降级", "待处理", "调查中", "即将到期"].includes(value)) return "warning" as const;
  if (["AI", "智能体"].includes(value)) return "purple" as const;
  return "info" as const;
}

export default function Home() {
  const [page, setPage] = useState<PageKey>("overview");
  const [drawer, setDrawer] = useState<DrawerKind>(null);
  const [detailName, setDetailName] = useState("");
  const [resourceDetail, setResourceDetail] = useState<{ kind: ResourceDetailKind; name: string } | null>(null);
  const [createPage, setCreatePage] = useState<PageKey | null>(null);
  const [utilityPanel, setUtilityPanel] = useState<UtilityPanelKind>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [toast, setToast] = useState("");
  const [confirmAction, setConfirmAction] = useState(false);
  const [tokenVisible, setTokenVisible] = useState(false);
  const [autoRefresh, setAutoRefresh] = useState("1 分钟");

  const navigate = (key: PageKey) => {
    setPage(key);
    setDrawer(null);
    setResourceDetail(null);
    setUtilityPanel(null);
    setSidebarOpen(false);
    setSearch("");
  };

  const openDrawer = (kind: Exclude<DrawerKind, null>, name: string) => {
    setDetailName(name);
    setDrawer(kind);
  };

  const notify = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 2600);
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">
          <button className="icon-button mobile-menu" onClick={() => setSidebarOpen(!sidebarOpen)} aria-label="打开导航"><Menu size={20} /></button>
          <div className="brand-mark"><ShieldCheck size={22} /></div>
          <div><strong>平台运营安全中心</strong><span>船智协同 AI 平台</span></div>
        </div>
        <div className="top-search"><Search size={17} /><input aria-label="全局搜索" placeholder="搜索用户、Token、事件或服务" value={search} onChange={(e) => setSearch(e.target.value)} /><kbd>⌘ K</kbd>{search && <GlobalSearchResults query={search} onNavigate={navigate} />}</div>
        <div className="top-actions">
          <button className={`icon-button ${utilityPanel === "help" ? "active" : ""}`} onClick={() => setUtilityPanel(utilityPanel === "help" ? null : "help")} aria-label="帮助"><CircleHelp size={18} /></button>
          <button className={`icon-button notification ${utilityPanel === "notifications" ? "active" : ""}`} onClick={() => setUtilityPanel(utilityPanel === "notifications" ? null : "notifications")} aria-label="通知"><Bell size={18} /><span /></button>
          <div className="user-menu"><div className="avatar">王</div><div><b>王海</b><span>安全管理员</span></div><ChevronDown size={15} /></div>
        </div>
      </header>
      {utilityPanel && <UtilityPanel kind={utilityPanel} close={() => setUtilityPanel(null)} navigate={navigate} />}

      <aside className={`sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>
        <nav>
          {navGroups.map((group) => (
            <div className="nav-group" key={group.label}>
              <p>{group.label}</p>
              {group.items.map((item) => {
                const Icon = item.icon;
                return <button key={item.key} className={page === item.key ? "active" : ""} onClick={() => navigate(item.key)}><Icon size={18} /><span>{item.label}</span>{item.key === "alerts" && <em>3</em>}</button>;
              })}
            </div>
          ))}
        </nav>
        <div className="sidebar-foot"><div className="secure-state"><ShieldEllipsis size={18} /><div><b>安全基线</b><span>12 / 13 项符合</span></div></div><div className="baseline"><i /></div></div>
      </aside>
      {sidebarOpen && <button className="sidebar-scrim" onClick={() => setSidebarOpen(false)} aria-label="关闭导航" />}

      <main className="main-content">
        {page !== "monitoring" && <PageHeader page={page} onRefresh={() => notify("数据已刷新，更新时间 10:24:36")} onPrimary={() => page === "credentials" ? setTokenVisible(true) : page === "overview" || page === "audit" ? notify(primaryLabel(page) + "已生成，可在通知中心查看") : setCreatePage(page)} autoRefresh={autoRefresh} setAutoRefresh={setAutoRefresh} />}
        {page === "overview" && <Overview navigate={navigate} openIncident={(name) => openDrawer("incident", name)} />}
        {page === "users" && <UsersPage search={search} openUser={(name) => openDrawer("user", name)} />}
        {page === "credentials" && <CredentialsPage onCreate={() => setTokenVisible(true)} openDetail={(name) => setResourceDetail({ kind: "credentials", name })} notify={notify} />}
        {page === "audit" && <AuditPage openAudit={(name) => openDrawer("audit", name)} />}
        {page === "alerts" && <AlertsPage openIncident={(name) => openDrawer("incident", name)} />}
        {page === "monitoring" && <MonitoringPage openService={(name) => setResourceDetail({ kind: "service", name })} notify={notify} />}
        {!["overview", "users", "credentials", "audit", "alerts", "monitoring"].includes(page) && <ModulePage page={page} openDetail={(kind, name) => setResourceDetail({ kind, name })} />}
      </main>

      {drawer && <DetailDrawer kind={drawer} detailName={detailName} close={() => setDrawer(null)} onAction={() => setConfirmAction(true)} onNavigate={navigate} notify={notify} />}
      {resourceDetail && <ResourceDetailDrawer target={resourceDetail} close={() => setResourceDetail(null)} onNavigate={navigate} notify={notify} />}
      {createPage && <CreationDrawer page={createPage} close={() => setCreatePage(null)} complete={() => { notify(`${primaryLabel(createPage)}已创建并进入审核流程`); setCreatePage(null); }} />}
      {confirmAction && <ConfirmModal close={() => setConfirmAction(false)} confirm={() => { setConfirmAction(false); setDrawer(null); notify("已撤销关联 Token，处置动作已写入审计日志"); }} />}
      {tokenVisible && <TokenModal close={() => setTokenVisible(false)} notify={notify} />}
      {toast && <div className="toast"><Check size={17} />{toast}</div>}
    </div>
  );
}

function GlobalSearchResults({ query, onNavigate }: { query: string; onNavigate: (page: PageKey) => void }) {
  const items: Array<{ title: string; meta: string; page: PageKey; icon: typeof Users }> = [
    { title: "王海 · 安全管理员", meta: "用户 · 平台研发中心", page: "users", icon: Users },
    { title: "AI 网关生产调用", meta: "Token · tk_prod_8f21", page: "credentials", icon: Key },
    { title: "高等级数据异常导出", meta: "安全事件 · 严重", page: "alerts", icon: AlertTriangle },
    { title: "模型统一网关", meta: "服务 · 当前降级", page: "monitoring", icon: ServerCog },
  ];
  const matches = items.filter((item) => `${item.title}${item.meta}`.toLowerCase().includes(query.toLowerCase()));
  return <div className="search-results" role="listbox" aria-label="全局搜索结果"><div className="search-results-head">跨模块搜索</div>{(matches.length ? matches : items.slice(0, 3)).map((item) => { const Icon = item.icon; return <button key={item.title} onClick={() => onNavigate(item.page)}><span><Icon size={15} /></span><div><b>{item.title}</b><small>{item.meta}</small></div><ChevronRight size={14} /></button>; })}<p>{matches.length ? `找到 ${matches.length} 个相关对象` : "未精确匹配，显示常用入口"}</p></div>;
}

function UtilityPanel({ kind, close, navigate }: { kind: Exclude<UtilityPanelKind, null>; close: () => void; navigate: (page: PageKey) => void }) {
  if (kind === "help") return <aside className="utility-panel"><div className="utility-head"><div><b>帮助与快捷入口</b><span>按任务找到对应模块</span></div><button onClick={close} aria-label="关闭帮助"><X size={15} /></button></div>{[["排查访问失败", "从审计日志查看策略命中", "audit"], ["处置高风险事件", "查看证据与快捷处置", "alerts"], ["检查服务异常", "进入运行态势驾驶舱", "monitoring"]].map(([title, desc, target]) => <button className="utility-link" key={title} onClick={() => navigate(target as PageKey)}><CircleHelp size={15} /><span><b>{title}</b><small>{desc}</small></span><ChevronRight size={14} /></button>)}</aside>;
  return <aside className="utility-panel"><div className="utility-head"><div><b>通知中心</b><span>3 条未读 · 最近 30 分钟</span></div><button onClick={close} aria-label="关闭通知"><X size={15} /></button></div>{[["严重事件即将超时", "高等级数据异常导出 · 剩余 18 分钟", "alerts", "danger"], ["服务实例自动摘流", "模型统一网关 pod-07", "monitoring", "warning"], ["策略变更已入链", "高等级数据导出策略", "audit", "info"]].map(([title, desc, target, tone]) => <button className="utility-link" key={title} onClick={() => navigate(target as PageKey)}><i className={tone} /><span><b>{title}</b><small>{desc}</small></span><ChevronRight size={14} /></button>)}</aside>;
}

function primaryLabel(page: PageKey) {
  const labels: Partial<Record<PageKey, string>> = {
    users: "新建用户", organizations: "新建组织", authentication: "添加身份源", permissions: "新建角色", access: "新建策略", credentials: "生成访问凭证", data: "新建保护策略", alerts: "新建预警规则", monitoring: "创建维护窗口",
  };
  return labels[page] || "导出报告";
}

function PageHeader({ page, onRefresh, onPrimary, autoRefresh, setAutoRefresh }: { page: PageKey; onRefresh: () => void; onPrimary: () => void; autoRefresh: string; setAutoRefresh: (value: string) => void }) {
  const meta = pageMeta[page];
  return <>
    <div className="page-heading">
      <div><div className="breadcrumb">平台管理 <ChevronRight size={13} /> {meta.title}</div><h1>{meta.title}</h1><p>{meta.desc}</p></div>
      <div className="heading-actions">
        {page === "overview" && <label className="select-control"><RefreshCw size={15} /><select value={autoRefresh} onChange={(e) => setAutoRefresh(e.target.value)} aria-label="自动刷新"><option>关闭</option><option>30 秒</option><option>1 分钟</option><option>5 分钟</option></select></label>}
        <button className="secondary-button" onClick={onRefresh}><RefreshCw size={16} />刷新</button>
        <button className="primary-button" onClick={onPrimary}>{page === "audit" || page === "overview" ? <Download size={16} /> : <Plus size={16} />}{primaryLabel(page)}</button>
      </div>
    </div>
    {page === "overview" && <div className="scope-bar"><label>组织范围<select><option>全平台</option><option>平台研发中心</option></select></label><label>业务空间<select><option>全部空间</option><option>平台运营空间</option></select></label><label>环境<select><option>生产环境</option><option>测试环境</option><option>演示环境</option></select></label><label>时间范围<select><option>最近 24 小时</option><option>最近 7 天</option><option>最近 30 天</option></select></label><span>更新于 10:23:36</span></div>}
  </>;
}

function Overview({ navigate, openIncident }: { navigate: (page: PageKey) => void; openIncident: (name: string) => void }) {
  const metrics = [
    { label: "活跃账号", value: "1,248", detail: "8 锁定 · 12 即将到期", tone: "blue", icon: Users, page: "users" as PageKey, trend: "+2.8%" },
    { label: "高权限账号", value: "36", detail: "5 临时授权 · 2 长期未用", tone: "purple", icon: LockKeyhole, page: "permissions" as PageKey, trend: "需复核" },
    { label: "待处理高风险", value: "3", detail: "今日新增 1 · 即将超时 1", tone: "red", icon: AlertTriangle, page: "alerts" as PageKey, trend: "重点关注" },
    { label: "健康服务", value: "27/28", detail: "1 项降级 · 无异常", tone: "green", icon: ServerCog, page: "monitoring" as PageKey, trend: "99.96%" },
  ];
  return <div className="overview-grid">
    <section className="metric-row">
      {metrics.map((metric) => { const Icon = metric.icon; return <button className={`metric-card metric-${metric.tone}`} key={metric.label} onClick={() => navigate(metric.page)}><div className="metric-top"><span className="metric-icon"><Icon size={20} /></span><DemoBadge /></div><div className="metric-value">{metric.value}<span>{metric.trend}</span></div><b>{metric.label}</b><p>{metric.detail}</p><ChevronRight className="metric-arrow" size={18} /></button>; })}
    </section>

    <section className="panel incidents-panel">
      <PanelTitle title="待处理安全事项" subtitle="按风险等级与剩余处置时间排序" action="查看全部" onAction={() => navigate("alerts")} />
      <div className="incident-list">
        {incidents.map((item) => <button key={item.title} onClick={() => openIncident(item.title)} className="incident-row"><Tag tone={toneFor(item.level)}>{item.level}</Tag><div className="incident-main"><b>{item.title}</b><span>{item.type} · {item.target}</span></div><div className="incident-owner"><span>负责人</span><b>{item.owner}</b></div><div className="incident-time"><Clock3 size={14} /><span>剩余 {item.time}</span></div><Tag tone={toneFor(item.status)}>{item.status}</Tag><ChevronRight size={17} /></button>)}
      </div>
    </section>

    <section className="panel health-panel">
      <PanelTitle title="平台服务健康矩阵" subtitle="跨业务中心的服务可用性" action="系统监控" onAction={() => navigate("monitoring")} />
      <div className="health-summary"><div><strong>99.96%</strong><span>平台可用性</span></div><div className="health-ring"><span>27<small>/28</small></span></div><div className="health-legend"><span><i className="ok" />27 正常</span><span><i className="warn" />1 降级</span><span><i className="bad" />0 异常</span></div></div>
      <div className="health-matrix">{services.map((service) => <div className="health-service" key={service.name}><span className={`health-state ${service.state === "正常" ? "ok" : "warn"}`} /><div><b>{service.name}</b><span>{service.center}</span></div><strong>{service.latency}ms</strong></div>)}</div>
    </section>

    <section className="panel trend-panel">
      <PanelTitle title="登录与访问趋势" subtitle="最近 24 小时" action="查看审计" onAction={() => navigate("audit")} />
      <div className="chart-legend"><span><i className="blue" />成功登录</span><span><i className="orange" />风险拦截</span><b>共 18,642 次访问</b></div>
      <div className="bar-chart">{[38, 45, 34, 52, 68, 58, 76, 84, 72, 91, 78, 65].map((h, i) => <div key={i} className="bar-group"><i style={{ height: `${h}%` }} /><em style={{ height: `${Math.max(5, h / 8)}%` }} /></div>)}</div>
      <div className="chart-axis"><span>00:00</span><span>06:00</span><span>12:00</span><span>18:00</span><span>24:00</span></div>
    </section>

    <section className="panel data-panel">
      <PanelTitle title="数据安全态势" subtitle="分类分级与保护策略覆盖" action="数据安全" onAction={() => navigate("data")} />
      <div className="data-posture"><div className="posture-score"><strong>92</strong><span>安全态势评分</span><small>较昨日 +2</small></div><div className="posture-list"><div><span>已分类资源</span><b>1,846 / 1,920</b><i><em style={{ width: "96%" }} /></i></div><div><span>高等级数据策略覆盖</span><b>96.8%</b><i><em style={{ width: "96.8%" }} /></i></div><div><span>敏感字段脱敏覆盖</span><b>89.4%</b><i><em style={{ width: "89.4%" }} /></i></div></div></div>
    </section>

    <section className="panel expiry-panel">
      <PanelTitle title="即将到期事项" subtitle="未来 30 天" action="查看全部" onAction={() => navigate("credentials")} />
      {[{ icon: UserRound, count: 12, label: "用户与外部账号", date: "最早 7 月 16 日" }, { icon: FileKey, count: 8, label: "Token 与访问凭证", date: "最早 7 月 17 日" }, { icon: KeyRound, count: 5, label: "临时权限授权", date: "最早今天 18:00" }].map((item) => { const Icon = item.icon; return <div className="expiry-row" key={item.label}><span><Icon size={18} /></span><div><b>{item.count} 项 {item.label}</b><small>{item.date}</small></div><ChevronRight size={17} /></div>; })}
    </section>

    <section className="panel operations-panel">
      <PanelTitle title="最近高权限操作" subtitle="关键管理动作实时留痕" action="审计日志" onAction={() => navigate("audit")} />
      <div className="timeline">{[{ t: "10:18", title: "王海撤销服务账号 Token", desc: "ai-gateway-prod / token_prod_02", tone: "danger" }, { t: "09:56", title: "赵悦调整数据导出策略", desc: "高等级数据 · 增加审批条件", tone: "info" }, { t: "09:31", title: "系统自动停用到期外部账号", desc: "ext_liuming / 联合创新空间", tone: "success" }].map((item) => <div className="timeline-item" key={item.t}><time>{item.t}</time><i className={item.tone} /><div><b>{item.title}</b><span>{item.desc}</span></div></div>)}</div>
    </section>
  </div>;
}

function PanelTitle({ title, subtitle, action, onAction }: { title: string; subtitle: string; action: string; onAction?: () => void }) {
  return <div className="panel-title"><div><h2>{title}</h2><span>{subtitle}</span></div><button onClick={onAction}>{action}<ChevronRight size={15} /></button></div>;
}

function FilterBar({ placeholder = "搜索名称或编号" }: { placeholder?: string }) {
  const [advanced, setAdvanced] = useState(false);
  const [organization, setOrganization] = useState("全部组织");
  const [status, setStatus] = useState("全部状态");
  return <><div className="filter-bar"><div className="filter-search"><Search size={16} /><input placeholder={placeholder} /></div><label className="filter-select"><Building2 size={15} /><select aria-label="筛选组织" value={organization} onChange={(e) => setOrganization(e.target.value)}><option>全部组织</option><option>平台研发中心</option><option>数据工程部</option><option>外部协作单位</option></select></label><label className="filter-select"><SlidersHorizontal size={15} /><select aria-label="筛选状态" value={status} onChange={(e) => setStatus(e.target.value)}><option>全部状态</option><option>正常</option><option>待处理</option><option>已停用</option></select></label><button className={`filter-button ${advanced ? "active" : ""}`} onClick={() => setAdvanced(!advanced)}><Filter size={15} />更多筛选</button><span>{organization === "全部组织" && status === "全部状态" ? "已保存视图：默认视图" : `已应用：${organization} · ${status}`}</span></div>{advanced && <div className="advanced-filters"><label>时间范围<select><option>最近 24 小时</option><option>最近 7 天</option><option>最近 30 天</option></select></label><label>业务空间<select><option>全部空间</option><option>平台运营空间</option><option>联合创新空间</option></select></label><label>风险级别<select><option>全部级别</option><option>严重 / 高</option><option>中 / 低</option></select></label><button onClick={() => { setOrganization("全部组织"); setStatus("全部状态"); }}>重置</button></div>}</>;
}

function UsersPage({ search, openUser }: { search: string; openUser: (name: string) => void }) {
  const filtered = useMemo(() => usersData.filter((user) => `${user.name}${user.account}${user.org}`.toLowerCase().includes(search.toLowerCase())), [search]);
  return <div className="module-stack">
    <section className="panel table-panel"><FilterBar placeholder="搜索姓名、账号或组织" /><div className="table-wrap"><table><thead><tr><th>用户</th><th>所属组织</th><th>业务空间</th><th>角色</th><th>最后登录</th><th>状态</th><th>操作</th></tr></thead><tbody>{filtered.map((user) => <tr key={user.account} onClick={() => openUser(user.name)}><td><div className="person-cell"><span>{user.name.slice(0, 1)}</span><div><b>{user.name}</b><small>{user.account}</small></div></div></td><td>{user.org}</td><td>{user.space}</td><td>{user.role}</td><td>{user.login}</td><td><Tag tone={toneFor(user.status)}>{user.status}</Tag></td><td><button className="text-button" onClick={(e) => { e.stopPropagation(); openUser(user.name); }}>查看详情</button></td></tr>)}</tbody></table></div><div className="pagination"><span>共 1,268 条 · 当前展示 5 条演示数据</span></div></section>
  </div>;
}

function CredentialsPage({ onCreate, openDetail, notify }: { onCreate: () => void; openDetail: (name: string) => void; notify: (message: string) => void }) {
  const rows = [
    { name: "AI 网关生产调用", id: "tk_prod_8f21", type: "服务账号 Token", owner: "AI 能力中心", scope: "模型调用 · 只读", expire: "2026-08-14", last: "2 分钟前", state: "正常" },
    { name: "数据流通 Webhook", id: "wh_47a9", type: "Webhook Secret", owner: "数据流通中心", scope: "事件推送", expire: "2026-07-17", last: "18 分钟前", state: "即将到期" },
    { name: "联合创新 OAuth", id: "oauth_2c76", type: "OAuth Client", owner: "联合创新空间", scope: "知识库 · 检索", expire: "2026-10-01", last: "昨天 22:14", state: "正常" },
  ];
  return <div className="module-stack"><div className="callout"><ShieldCheck size={20} /><div><b>凭证明文只在生成时展示一次</b><span>请设置最小权限范围、有效期与 IP 约束；所有查看、复制、轮换和撤销动作都会进入审计日志。</span></div></div><section className="panel table-panel"><FilterBar placeholder="搜索凭证名称或编号" /><div className="table-wrap"><table><thead><tr><th>凭证名称</th><th>类型</th><th>归属</th><th>权限范围</th><th>有效期</th><th>最后活动</th><th>状态</th><th>操作</th></tr></thead><tbody>{rows.map((item) => <tr key={item.id} onClick={() => openDetail(item.name)}><td><div className="credential-name"><span><Key size={16} /></span><div><b>{item.name}</b><small>{item.id}</small></div></div></td><td>{item.type}</td><td>{item.owner}</td><td>{item.scope}</td><td>{item.expire}</td><td>{item.last}</td><td><Tag tone={toneFor(item.state)}>{item.state}</Tag></td><td><button className="text-button" onClick={(event) => { event.stopPropagation(); notify(`${item.name} 已进入轮换向导，旧凭证将保留 24 小时灰度期`); }}>轮换</button><button className="text-button" onClick={(event) => { event.stopPropagation(); openDetail(item.name); }}>详情</button></td></tr>)}</tbody></table></div><div className="table-empty-action"><button className="secondary-button" onClick={onCreate}><Plus size={16} />生成新凭证</button></div></section></div>;
}

function AuditPage({ openAudit }: { openAudit: (name: string) => void }) {
  const rows = [
    { time: "2026-07-14 10:18:26", actor: "王海", action: "撤销 Token", resource: "AI 网关生产调用", source: "10.8.24.16", result: "成功" },
    { time: "2026-07-14 09:56:11", actor: "赵悦", action: "更新保护策略", resource: "高等级数据导出策略", source: "10.8.16.37", result: "成功" },
    { time: "2026-07-14 09:47:32", actor: "ext_zhangwei", action: "导出数据集", resource: "船舶总体参数数据集", source: "203.0.113.42", result: "已拒绝" },
    { time: "2026-07-14 09:31:02", actor: "system", action: "停用用户", resource: "ext_liuming", source: "系统任务", result: "成功" },
  ];
  return <div className="module-stack"><div className="audit-retention"><ScrollText size={20} /><span>审计日志留存策略：在线 180 天，归档 3 年</span><Tag tone="success">策略生效中</Tag><DemoBadge /></div><AuditVisualBoard /><section className="panel table-panel"><FilterBar placeholder="搜索操作者、动作或资源" /><div className="table-wrap"><table><thead><tr><th>发生时间</th><th>操作者</th><th>动作</th><th>资源对象</th><th>来源 IP</th><th>结果</th><th>操作</th></tr></thead><tbody>{rows.map((item) => <tr key={item.time} onClick={() => openAudit(item.action)}><td className="mono">{item.time}</td><td>{item.actor}</td><td>{item.action}</td><td>{item.resource}</td><td className="mono">{item.source}</td><td><Tag tone={toneFor(item.result)}>{item.result}</Tag></td><td><button className="text-button" onClick={(event) => { event.stopPropagation(); openAudit(item.action); }}>事件详情</button></td></tr>)}</tbody></table></div></section></div>;
}

function AlertsPage({ openIncident }: { openIncident: (name: string) => void }) {
  return <div className="module-stack"><AlertVisualBoard /><section className="panel table-panel"><FilterBar placeholder="搜索事件标题、对象或编号" /><div className="table-wrap"><table><thead><tr><th>严重程度</th><th>事件标题</th><th>风险类型</th><th>影响对象</th><th>首次发生</th><th>负责人</th><th>剩余时间</th><th>状态</th><th>操作</th></tr></thead><tbody>{incidents.map((item, i) => <tr key={item.title} onClick={() => openIncident(item.title)}><td><Tag tone={toneFor(item.level)}>{item.level}</Tag></td><td><b>{item.title}</b><small className="cell-sub">INC-20260714-00{i + 7}</small></td><td>{item.type}</td><td>{item.target}</td><td>今天 {9 - i}:2{i}</td><td>{item.owner}</td><td className={i === 0 ? "danger-text" : ""}>{item.time}</td><td><Tag tone={toneFor(item.status)}>{item.status}</Tag></td><td><button className="text-button" onClick={(event) => { event.stopPropagation(); openIncident(item.title); }}>查看处置</button></td></tr>)}</tbody></table></div></section></div>;
}

function MonitoringPage({ openService, notify }: { openService: (name: string) => void; notify: (message: string) => void }) {
  const [activeView, setActiveView] = useState<"运行总览" | "链路视图" | "资源视图">("运行总览");
  const traffic = [42, 49, 46, 55, 52, 61, 66, 63, 72, 69, 78, 86, 82, 88, 76, 74, 81, 92, 86, 79, 84, 91, 88, 96];
  const resources = [["CPU", "46%", 46], ["内存", "68%", 68], ["存储", "57%", 57], ["连接池", "74%", 74], ["Pod 容量", "28 / 36", 78]] as const;
  const events = [
    ["10:22:18", "模型网关实例异常", "AI 能力中心", "高", "处置中"],
    ["10:19:42", "知识检索弹性扩容", "知识工程中心", "提示", "已恢复"],
    ["10:16:07", "统一门户灰度发布", "平台门户", "提示", "正常"],
    ["10:08:31", "连接池水位超阈值", "数据流通中心", "中", "观察中"],
    ["09:56:14", "认证失败率短时升高", "基础支撑服务", "中", "已恢复"],
  ];
  return <div className="soc-cockpit">
    <header className="cockpit-header">
      <div className="cockpit-time"><b>2026-07-15</b><span>10:24:36</span><i />实时刷新</div>
      <div className="cockpit-heading"><span>SHIP AI PLATFORM · SECURITY OPERATIONS CENTER</span><h1>平台运营安全中心 · 运行态势驾驶舱</h1><em>统一观测 · 主动预警 · 快速处置</em></div>
      <div className="cockpit-tabs">{(["运行总览", "链路视图", "资源视图"] as const).map((view) => <button key={view} className={activeView === view ? "active" : ""} onClick={() => setActiveView(view)}>{view}</button>)}<button onClick={() => notify("运行态势报告已生成，可在通知中心查看")}><Download size={14} />导出报告</button></div>
    </header>

    <div className="cockpit-view-context"><span>{activeView === "运行总览" ? "全局运行态势" : activeView === "链路视图" ? "已突出服务依赖、请求趋势和异常传播" : "已突出集群水位、容量风险和恢复进度"}</span><b>{activeView === "运行总览" ? "28 个服务对象" : activeView === "链路视图" ? "6 条核心链路" : "6 个生产节点"}</b></div>

    <section className="cockpit-kpis">{[
      [ShieldCheck, "平台可用性", "99.96%", "+0.04%", "blue"],
      [Activity, "实时请求速率", "8,742", "req/s", "cyan"],
      [ServerCog, "健康服务", "27/28", "1 项降级", "green"],
      [Clock3, "P95 响应时间", "186ms", "-12ms", "violet"],
      [AlertTriangle, "未恢复告警", "4", "1 项需关注", "orange"],
    ].map(([Icon, label, value, delta, tone]) => { const KpiIcon = Icon as typeof Activity; return <article className={`cockpit-kpi cockpit-kpi-${tone}`} key={label as string}><span><KpiIcon size={19} /></span><div><small>{label as string}</small><b>{value as string}</b><em>{delta as string}</em></div></article>; })}</section>

    <section className="cockpit-grid">
      <article className="cockpit-panel risk-distribution">
        <CockpitTitle title="SLO 错误预算" subtitle="本月 · 99.9% 可用性目标" />
        <div className="slo-budget-body">
          <div className="slo-budget-ring"><div><b>68.4%</b><span>预算剩余</span></div></div>
          <div className="slo-budget-metrics"><span>月度可中断<b>43.2 分钟</b></span><span>已消耗<b>13.6 分钟</b></span><span>剩余<b>29.6 分钟</b></span></div>
        </div>
        <div className="slo-burn"><label><span>当前燃烧率</span><b>0.72×</b></label><i><em style={{ width: "31.6%" }} /></i><small>低于 1×，按当前速率可守住月度 SLO</small></div>
      </article>

      <article className="cockpit-panel cockpit-core">
        <CockpitTitle title="核心服务调用拓扑" subtitle="实时链路状态、流量与 P95 延迟" />
        <div className="service-topology">
          <div className="topology-column topology-entry">
            <button className="topology-node healthy" onClick={() => openService("统一门户")}><ShieldCheck size={15} /><span><b>统一门户</b><small>99.98% · 86ms</small></span><em>正常</em></button>
            <button className="topology-node healthy" onClick={() => openService("统一认证服务")}><Network size={15} /><span><b>统一认证</b><small>99.99% · 64ms</small></span><em>正常</em></button>
          </div>
          <div className="topology-link"><span>4,218 req/s</span><i /></div>
          <button className="topology-node topology-gateway degraded" onClick={() => openService("模型统一网关")}><ServerCog size={19} /><span><b>模型统一网关</b><small>P95 486ms · 7/8 实例</small></span><em>降级</em></button>
          <div className="topology-link topology-fan"><span>3 条核心下游</span><i /></div>
          <div className="topology-column topology-services">
            <button className="topology-node healthy" onClick={() => openService("数据集生产服务")}><Database size={14} /><span><b>数据集生产</b><small>142ms</small></span><em>正常</em></button>
            <button className="topology-node healthy" onClick={() => openService("知识检索服务")}><Activity size={14} /><span><b>知识检索</b><small>178ms</small></span><em>正常</em></button>
            <button className="topology-node healthy" onClick={() => openService("数据流通网关")}><Network size={14} /><span><b>数据流通网关</b><small>126ms</small></span><em>正常</em></button>
          </div>
        </div>
        <div className="topology-note"><AlertTriangle size={13} /><span><b>1 个实例离线，流量已自动切换</b> · Request ID 链路完整率 98.9%</span></div>
      </article>

      <article className="cockpit-panel live-alerts">
        <CockpitTitle title="实时运行告警" subtitle="自动关联服务与责任中心" />
        <div className="cockpit-alert-list">{events.map(([time, title, center, level, state], index) => <div className="cockpit-alert-row" key={time}><time>{time}</time><i className={index === 0 ? "c-orange" : index === 3 ? "c-yellow" : "c-blue"} /><div><b>{title}</b><span>{center}</span></div><em>{level}</em><small>{state}</small></div>)}</div>
      </article>

      <article className="cockpit-panel cockpit-trend">
        <CockpitTitle title="核心链路请求趋势" subtitle="24 小时请求量与异常峰值" />
        <div className="cockpit-chart-summary"><span>峰值 <b>12,486 req/s</b></span><span>累计 <b>1,842 万</b></span><span>错误率 <b>0.18%</b></span></div>
        <div className="cockpit-bars">{traffic.map((value, index) => <i key={index} style={{ height: `${value}%` }} className={index === 17 ? "peak" : ""}><em /></i>)}</div>
        <div className="cockpit-axis"><span>00:00</span><span>06:00</span><span>12:00</span><span>18:00</span><span>现在</span></div>
      </article>

      <article className="cockpit-panel cockpit-resource">
        <CockpitTitle title="生产集群资源水位" subtitle="当前值 / 80% 告警阈值" />
        <div className="resource-watermarks">{resources.map(([label, value, percent]) => <div key={label}><label><span>{label}</span><b>{value}</b></label><i><em style={{ width: `${percent}%` }} /><small /></i></div>)}</div>
        <div className="resource-foot"><span><i className="c-green" />6 个节点运行正常</span><span><i className="c-orange" />连接池接近阈值</span></div>
      </article>

      <article className="cockpit-panel anomaly-ranking">
        <CockpitTitle title="异常服务优先级" subtitle="按受影响请求占比排序" />
        <div className="ranking-list">{[["模型统一网关", 86, "486ms", "高"], ["知识检索服务", 58, "178ms", "中"], ["数据集生产服务", 42, "142ms", "中"], ["数据流通网关", 27, "126ms", "低"]].map(([name, value, latency, level], index) => <div key={name as string}><em>{index + 1}</em><span><b>{name as string}</b><i><small style={{ width: `${value}%` }} /></i></span><strong>影响 {value}%<small>P95 {latency as string} · {level as string}</small></strong></div>)}</div>
      </article>

      <article className="cockpit-panel closure-flow">
        <CockpitTitle title="运行事件处置闭环" subtitle="发现、研判、处置、验证与归档" />
        <div className="closure-steps">{[["发现", "4", "100%"], ["自动研判", "4", "100%"], ["执行处置", "3", "75%"], ["恢复验证", "3", "75%"], ["归档复盘", "2", "50%"]].map(([name, count, rate], index) => <div className="closure-step" key={name}><span><b>{index + 1}</b></span><div><small>{name}</small><strong>{count} 项</strong><em>{rate}</em></div>{index < 4 && <i />}</div>)}<div className="closure-ring"><span><b>75%</b><small>闭环完成率</small></span></div></div>
      </article>
    </section>
  </div>;
}

function CockpitTitle({ title, subtitle }: { title: string; subtitle: string }) {
  return <div className="cockpit-panel-title"><div><h2>{title}</h2><span>{subtitle}</span></div><i /></div>;
}

function MonitoringPageLegacy({ openService }: { openService: (name: string) => void }) {
  const availability = [92, 94, 96, 95, 98, 96, 97, 99, 97, 96, 94, 93, 95, 98, 97, 95, 92, 88, 90, 94, 96, 98, 97, 99];
  const resources = [{ label: "CPU", value: 46, detail: "集群平均", icon: Cpu }, { label: "内存", value: 68, detail: "174 / 256 GB", icon: Database }, { label: "存储", value: 57, detail: "4.6 / 8 TB", icon: HardDrive }, { label: "连接池", value: 74, detail: "2,368 / 3,200", icon: Network }];
  return <div className="module-stack monitoring-page">
    <section className="metric-row monitoring-metrics">{[["平台可用性", "99.96%", "SLO 99.9%", "good"], ["健康服务", "27/28", "1 项降级", "good"], ["P95 响应时间", "186ms", "较昨日 -12ms", "good"], ["全局错误率", "0.18%", "目标 < 0.5%", "good"], ["运行告警", "4", "1 项需关注", "warn"]].map(([label, value, detail, tone]) => <div className={`compact-stat compact-stat-${tone}`} key={label}><div><span>{label}</span><i /></div><strong>{value}</strong><small>{detail}</small></div>)}</section>

    <section className="monitoring-board">
      <article className="panel monitor-card monitor-trend">
        <MonitorTitle icon={Activity} title="核心链路运行趋势" subtitle="最近 24 小时 · 每小时聚合" action="可用性 99.96%" />
        <div className="trend-summary"><div><span>请求总量</span><b>1,842 万</b><em>+8.4%</em></div><div><span>P95 延迟</span><b>186 ms</b><em>-6.1%</em></div><div><span>错误请求</span><b>3.31 万</b><em className="negative">+0.03%</em></div></div>
        <div className="availability-chart"><div className="chart-grid"><span>100%</span><span>99.9%</span><span>99.8%</span></div><div className="availability-bars">{availability.map((value, index) => <i key={index} style={{ height: `${value}%` }} className={index === 17 ? "dip" : ""} />)}</div><div className="slo-line"><span>SLO 99.9%</span></div></div>
        <div className="monitor-axis"><span>00:00</span><span>06:00</span><span>12:00</span><span>18:00</span><span>现在</span></div>
      </article>

      <article className="panel monitor-card monitor-topology">
        <MonitorTitle icon={Network} title="关键服务拓扑" subtitle="调用依赖与健康传播" action="6 个核心服务" />
        <div className="topology-canvas">
          <span className="topology-link link-a" /><span className="topology-link link-b" /><span className="topology-link link-c" /><span className="topology-link link-d" />
          <div className="topology-node topology-core"><span><ServerCog size={19} /></span><b>模型统一网关</b><small>486ms · 降级</small></div>
          <div className="topology-node node-portal"><i className="ok" /><b>统一门户</b><small>86ms</small></div>
          <div className="topology-node node-auth"><i className="ok" /><b>统一认证</b><small>64ms</small></div>
          <div className="topology-node node-data"><i className="ok" /><b>数据集服务</b><small>142ms</small></div>
          <div className="topology-node node-search"><i className="ok" /><b>知识检索</b><small>178ms</small></div>
        </div>
        <div className="topology-note"><AlertTriangle size={14} /><span>模型统一网关 1 个实例离线，已自动切换流量</span></div>
      </article>

      <article className="panel monitor-card monitor-resource">
        <MonitorTitle icon={Gauge} title="基础资源水位" subtitle="生产集群实时利用率" action="容量充足" />
        <div className="resource-list">{resources.map(({ label, value, detail, icon: Icon }) => <div className="resource-row" key={label}><span><Icon size={15} /></span><div><label><b>{label}</b><small>{detail}</small><strong>{value}%</strong></label><i><em style={{ width: `${value}%` }} className={value > 70 ? "resource-warn" : ""} /></i></div></div>)}</div>
      </article>

      <article className="panel monitor-card monitor-alerts">
        <MonitorTitle icon={AlertTriangle} title="告警构成" subtitle="当前未恢复告警" action="4 条" />
        <div className="alert-donut-wrap"><div className="alert-donut"><span><b>4</b><small>未恢复</small></span></div><div className="alert-legend"><span><i className="critical" />严重 <b>0</b></span><span><i className="high" />高风险 <b>1</b></span><span><i className="medium" />中风险 <b>2</b></span><span><i className="low" />低风险 <b>1</b></span></div></div>
      </article>

      <article className="panel monitor-card monitor-events">
        <MonitorTitle icon={Radio} title="实时运行事件" subtitle="发布、弹性与异常自动关联" action="实时" />
        <div className="runtime-events">{[{ time: "10:22:18", title: "模型网关实例 pod-07 健康检查失败", meta: "已摘除流量 · 自动恢复中", tone: "warning" }, { time: "10:19:42", title: "知识检索服务完成弹性扩容", meta: "5 → 7 实例 · 耗时 38 秒", tone: "success" }, { time: "10:16:07", title: "统一门户发布版本 v3.12.6", meta: "灰度完成 · 指标正常", tone: "info" }, { time: "10:08:31", title: "数据库连接池触发水位提醒", meta: "峰值 78% · 已回落", tone: "warning" }].map((event) => <div className="runtime-event" key={event.time}><time>{event.time}</time><i className={event.tone} /><div><b>{event.title}</b><span>{event.meta}</span></div></div>)}</div>
      </article>
    </section>

    <section className="panel table-panel"><div className="table-heading"><div><h2>服务运行明细</h2><span>用于定位具体服务，统一关联 Metrics、Logs、Traces 与 Request ID</span></div><DemoBadge /></div><div className="table-wrap"><table><thead><tr><th>服务名称</th><th>所属中心</th><th>健康状态</th><th>可用性</th><th>P95 延迟</th><th>错误率</th><th>实例</th><th>最近发布</th><th>操作</th></tr></thead><tbody>{services.map((service, i) => <tr key={service.name} onClick={() => openService(service.name)}><td><div className="service-name"><span className={`health-state ${service.state === "正常" ? "ok" : "warn"}`} /><b>{service.name}</b></div></td><td>{service.center}</td><td><Tag tone={toneFor(service.state)}>{service.state}</Tag></td><td>{service.state === "正常" ? "99.98%" : "98.72%"}</td><td className={service.state === "降级" ? "warning-text" : ""}>{service.latency}ms</td><td>{service.error}</td><td>{service.instances}</td><td>{i + 1} 天前</td><td><button className="text-button" onClick={(event) => { event.stopPropagation(); openService(service.name); }}>查看详情</button></td></tr>)}</tbody></table></div></section>
  </div>;
}

function MonitorTitle({ icon: Icon, title, subtitle, action }: { icon: typeof Activity; title: string; subtitle: string; action: string }) {
  return <div className="monitor-title"><div className="monitor-title-icon"><Icon size={16} /></div><div><h2>{title}</h2><span>{subtitle}</span></div><em>{action}</em></div>;
}

function UsersVisualBoard() {
  const heat = [1,2,2,3,2,1,1, 1,2,3,4,3,2,1, 2,3,4,4,3,3,2, 1,2,3,4,4,2,1, 1,1,2,3,2,1,1];
  return <section className="panel users-visual-board"><div className="visual-section-head"><div><h2>身份来源与账号活跃态势</h2><span>从身份接入、账号使用到风险发现的完整视角</span></div><Tag tone="success">同步正常</Tag></div><div className="users-visual-grid"><div className="identity-flow"><div className="identity-source-list"><span><LogIn size={15} /><b>集团统一身份</b><small>912 人</small></span><span><Users size={15} /><b>外部协作身份</b><small>203 人</small></span><span><ServerCog size={15} /><b>服务账号</b><small>101 个</small></span><span><KeyRound size={15} /><b>本地应急账号</b><small>52 人</small></span></div><div className="identity-flow-line"><i /><em /><b>统一身份目录<br /><small>1,268 个账号</small></b></div><div className="identity-targets"><span>平台门户<small>1,039 活跃账号</small></span><span>业务空间<small>32 个授权空间</small></span><span>API 调用<small>86 个服务主体</small></span></div></div><div className="activity-heatmap"><h3>近 5 周活跃热力</h3><div className="heatmap-labels"><span>周一</span><span>周三</span><span>周五</span></div><div className="heatmap-grid">{heat.map((level, i) => <i key={i} className={`heat-${level}`} aria-label={`活跃等级 ${level}`} />)}</div><div className="heatmap-foot"><span>低</span><i className="heat-1" /><i className="heat-2" /><i className="heat-3" /><i className="heat-4" /><span>高</span></div></div><div className="identity-risk-list"><h3>需关注身份</h3>{[["即将到期", "12", "7 天内"], ["长期未登录", "36", "≥ 90 天"], ["高权限账号", "36", "5 个临时"], ["外部活跃账号", "148", "较上周 +9"]].map(([label, value, note]) => <div key={label}><span>{label}<small>{note}</small></span><b>{value}</b><ChevronRight size={13} /></div>)}</div></div></section>;
}

function CredentialVisualBoard() {
  return <section className="panel credential-visual-board"><div className="visual-section-head"><div><h2>凭证生命周期与到期窗口</h2><span>将生成、使用、轮换和失效放在同一条时间轴上</span></div><Tag tone="warning">19 个待轮换</Tag></div><div className="credential-lifecycle"><div className="credential-wheel"><div><b>91.2%</b><span>按期轮换率</span><small>目标 95%</small></div></div><div className="lifecycle-track">{[["已生成", "286", 100], ["活跃使用", "248", 87], ["30 天内到期", "43", 45], ["待轮换", "19", 26]].map(([label, value, width], index) => <div key={label as string}><span><i>{index + 1}</i><b>{label as string}</b><small>{value as string}</small></span><em><i style={{ width: `${width}%` }} /></em></div>)}</div><div className="expiry-calendar"><h3>未来 30 天到期密度</h3><div>{Array.from({ length: 30 }, (_, i) => <i key={i} className={i === 2 || i === 8 || i === 18 ? "expiry-high" : i % 5 === 0 ? "expiry-mid" : ""}><span>{i + 1}</span></i>)}</div><small>重点日期：07-17 Webhook Secret 到期</small></div></div></section>;
}

function AuditVisualBoard() {
  const bars = [18,24,21,30,26,34,41,38,52,68,72,61,79,65,58,74,82,76,64,55,48,42,31,24];
  return <section className="panel audit-visual-board"><div className="visual-section-head"><div><h2>审计活动脉冲与可信链</h2><span>识别操作峰值，并验证关键日志是否完整入链</span></div><Tag tone="success">完整性 100%</Tag></div><div className="audit-visual-grid"><div className="audit-pulse"><div className="audit-chart-note"><span>24 小时审计事件趋势</span><em><i />常规操作</em><em><i />高风险时段</em></div><div className="audit-pulse-bars">{bars.map((h, i) => <i key={i} style={{ height: `${h}%` }} className={i === 10 || i === 16 ? "audit-peak" : ""} />)}</div><div className="audit-axis"><span>00:00</span><span>06:00</span><span>12:00</span><span>18:00</span><span>24:00</span></div></div><div className="audit-chain"><h3>关键操作可信链</h3>{[["09:56:11", "策略变更", "hash 7c9f…a21e"], ["10:18:26", "Token 撤销", "hash 8f21…d06a"], ["10:21:04", "归档入链", "block #18246"]].map(([time, action, hash], index) => <div key={time}><span>{index + 1}</span><p><time>{time}</time><b>{action}</b><code>{hash}</code></p></div>)}<em><ShieldCheck size={14} />链路校验通过</em></div></div></section>;
}

function AlertVisualBoard() {
  return <section className="panel alert-visual-board"><div className="visual-section-head"><div><h2>事件处置漏斗与 SLA 队列</h2><span>关注信号如何聚合为事件，以及处置是否出现积压</span></div><Tag tone="warning">1 项即将超时</Tag></div><div className="alert-visual-grid"><div className="incident-funnel">{[["风险信号", "2,846", 100], ["聚合预警", "126", 76], ["安全事件", "21", 54], ["待人工处置", "7", 34]].map(([label, value, width], index) => <div key={label as string} style={{ width: `${width}%` }}><span>{label as string}</span><b>{value as string}</b><small>{index === 0 ? "100%" : index === 1 ? "4.4%" : index === 2 ? "0.7%" : "0.2%"}</small></div>)}</div><div className="sla-lanes"><h3>SLA 处置进度</h3>{[["高等级数据异常导出", "18 分钟", "严重", 82], ["新地域服务账号调用", "1 小时 12 分", "高", 64], ["外部账号即将到期", "3 小时 40 分", "高", 38], ["临时授权超期", "9 小时", "中", 25]].map(([label, remain, level, consumed]) => <div key={label as string}><label><span>{label as string}<small>{level as string}</small></span><b>剩余 {remain as string}</b></label><i><em style={{ width: `${consumed}%` }} className={Number(consumed) > 80 ? "sla-danger" : ""} /></i></div>)}</div><div className="response-team"><h3>处置负载</h3>{[["王海", 3, "42%"], ["李楠", 2, "28%"], ["赵悦", 1, "14%"], ["陈凯", 1, "14%"]].map(([name, count, share]) => <div key={name as string}><span>{name as string}</span><i><em style={{ width: share as string }} /></i><b>{count} 项</b></div>)}</div></div></section>;
}

function SecurityVisualSummary({ type }: { type: "users" | "credentials" | "audit" | "alerts" }) {
  const config = {
    users: { title: "身份结构与活跃度", subtitle: "快速识别外部身份占比与沉默账号", center: "1,268", centerLabel: "全部用户", gradient: "conic-gradient(#1677ff 0 72%, #4fc3a1 72% 88%, #9c7cf4 88% 96%, #f4b153 96% 100%)", legends: [["内部员工", "912"], ["外部协作", "203"], ["服务账号", "101"], ["其他", "52"]], bars: [["今日活跃", 82, "1,039"], ["近 7 日活跃", 94, "1,192"], ["MFA 覆盖", 97, "97.4%"]] },
    credentials: { title: "凭证生命周期", subtitle: "关注到期风险与轮换合规", center: "286", centerLabel: "有效凭证", gradient: "conic-gradient(#1fb88a 0 78%, #f4b153 78% 93%, #ef6672 93% 100%)", legends: [["健康", "224"], ["30 天内到期", "43"], ["超期未轮换", "19"]], bars: [["90 天内已轮换", 91, "91.2%"], ["最小权限约束", 96, "96.5%"], ["绑定可信 IP", 73, "73.8%"]] },
    audit: { title: "审计活动态势", subtitle: "最近 24 小时 · 操作类型与结果分布", center: "18.6k", centerLabel: "审计事件", gradient: "conic-gradient(#1677ff 0 58%, #6f9ff3 58% 78%, #8b72e8 78% 92%, #ef6672 92% 100%)", legends: [["访问", "10.8k"], ["配置", "3.7k"], ["授权", "2.6k"], ["拒绝", "1.5k"]], bars: [["日志完整性", 100, "100%"], ["策略关联率", 96, "96.4%"], ["Request ID 覆盖", 89, "89.7%"]] },
    alerts: { title: "事件风险态势", subtitle: "从风险聚合到处置闭环", center: "7", centerLabel: "待处理", gradient: "conic-gradient(#df4c5b 0 14%, #f38b4a 14% 43%, #f4c04f 43% 86%, #8aa3bd 86% 100%)", legends: [["严重", "1"], ["高风险", "2"], ["中风险", "3"], ["低风险", "1"]], bars: [["已分派", 100, "7 / 7"], ["SLA 内", 86, "6 / 7"], ["自动处置覆盖", 61, "61.4%"]] },
  }[type];
  return <section className="panel domain-visual"><div className="domain-visual-head"><div><h2>{config.title}</h2><span>{config.subtitle}</span></div><DemoBadge /></div><div className="domain-visual-body"><div className="domain-composition"><div className="domain-donut" style={{ background: config.gradient }}><span><b>{config.center}</b><small>{config.centerLabel}</small></span></div><div className="domain-legend">{config.legends.map(([label, value], index) => <span key={label}><i className={`domain-color domain-color-${index}`} /><em>{label}</em><b>{value}</b></span>)}</div></div><div className="domain-progress">{config.bars.map(([label, value, result]) => <div key={label}><label><span>{label}</span><b>{result}</b></label><i><em style={{ width: `${value}%` }} /></i></div>)}</div></div></section>;
}

function ModulePage({ page, openDetail }: { page: PageKey; openDetail: (kind: ResourceDetailKind, name: string) => void }) {
  const content: Record<string, { icon: typeof Building2; headline: string; summary: string; stats: string[][]; columns: string[]; rows: string[][] }> = {
    organizations: { icon: Building2, headline: "组织与空间关系", summary: "从统一目录同步组织结构，并映射至平台业务空间。", stats: [["组织", "18"], ["部门", "126"], ["业务空间", "32"], ["待同步变更", "4"]], columns: ["组织名称", "组织编码", "部门数", "成员数", "业务空间", "目录同步", "状态"], rows: [["平台研发中心", "ORG-RD", "12", "286", "6", "10 分钟前", "正常"], ["数据工程部", "ORG-DATA", "8", "174", "5", "10 分钟前", "正常"], ["联合创新单位", "ORG-EXT", "4", "42", "2", "2 小时前", "待确认"]] },
    authentication: { icon: LogIn, headline: "统一身份源", summary: "OIDC 身份联合与 SCIM 用户目录同步状态。", stats: [["身份源", "3"], ["今日认证", "8,426"], ["MFA 覆盖", "98.6%"], ["认证失败", "21"]], columns: ["身份源", "协议", "用户范围", "最近同步", "登录策略", "测试结果", "状态"], rows: [["集团统一身份平台", "OIDC + SCIM", "内部员工", "10 分钟前", "MFA / 风险验证", "通过", "已启用"], ["外部协作身份源", "OIDC", "外部用户", "实时", "强制 MFA", "通过", "已启用"], ["本地应急身份源", "Local", "应急管理员", "不适用", "硬件密钥", "通过", "已启用"]] },
    permissions: { icon: KeyRound, headline: "角色与权限模型", summary: "以平台资源统一模型为基础，按中心、空间和操作授权。", stats: [["系统角色", "7"], ["自定义角色", "24"], ["临时授权", "5"], ["待复核权限", "12"]], columns: ["角色名称", "角色类型", "成员数", "资源范围", "敏感权限", "最近变更", "状态"], rows: [["安全管理员", "系统角色", "6", "全平台安全资源", "处置 / 撤销", "今天 09:18", "正常"], ["数据集空间管理员", "自定义角色", "18", "指定业务空间", "授权 / 导出", "昨天 16:22", "正常"], ["外部知识检索者", "自定义角色", "34", "联合创新空间", "无", "7 月 11 日", "正常"]] },
    access: { icon: Route, headline: "条件访问策略", summary: "基于身份、网络、环境、时间和风险等级持续校验。", stats: [["生效策略", "18"], ["今日评估", "18,642"], ["风险拦截", "37"], ["模拟变更", "2"]], columns: ["策略名称", "适用对象", "访问条件", "控制动作", "今日命中", "优先级", "状态"], rows: [["高等级数据导出保护", "数据安全 L3/L4", "生产环境 + 可信网络", "MFA + 审批", "126", "100", "已启用"], ["外部协作访问限制", "外部账号", "工作日 08:00-20:00", "限制下载", "348", "90", "已启用"], ["异常地域登录阻断", "全部用户", "新地域 + 高风险", "拒绝访问", "21", "110", "已启用"]] },
    data: { icon: DatabaseZap, headline: "数据分类与保护", summary: "让分级结果、保护策略、风险发现和处置记录形成闭环。", stats: [["已分类资源", "1,846"], ["L3/L4 资源", "128"], ["策略覆盖", "96.8%"], ["待处理风险", "6"]], columns: ["保护策略", "适用等级", "适用资源", "控制措施", "今日命中", "风险发现", "状态"], rows: [["高等级数据导出保护", "L3 / L4", "128", "审批 + 水印 + 审计", "126", "1", "已启用"], ["个人信息默认脱敏", "L2 / L3", "382", "字段脱敏", "2,418", "0", "已启用"], ["外部空间数据访问", "L2+", "56", "只读 + 禁止导出", "348", "2", "已启用"]] },
  };
  const item = content[page] || content.organizations;
  return <div className="module-stack"><ModuleVisualSummary page={page} /><section className="panel table-panel"><FilterBar /><div className="table-wrap"><table><thead><tr>{item.columns.map((column) => <th key={column}>{column}</th>)}<th>操作</th></tr></thead><tbody>{item.rows.map((row, i) => <tr key={i} onClick={() => openDetail(page as ResourceDetailKind, row[0])}>{row.map((cell, index) => <td key={index}>{index === row.length - 1 ? <Tag tone={toneFor(cell)}>{cell}</Tag> : cell}</td>)}<td><button className="text-button" onClick={(event) => { event.stopPropagation(); openDetail(page as ResourceDetailKind, row[0]); }}>查看详情</button></td></tr>)}</tbody></table></div></section></div>;
}

function ModuleVisualSummary({ page }: { page: PageKey }) {
  if (page === "organizations") return <section className="panel organization-structure-board"><div className="visual-section-head"><div><h2>组织层级与业务空间归属</h2><span>展示主要承载组织的上下级关系，以及空间分配与待同步变更</span></div><Tag tone="warning">4 项变更待同步</Tag></div><div className="organization-structure-grid"><div className="org-hierarchy"><div className="org-directory-root"><Building2 size={18} /><span><b>集团统一组织目录</b><small>18 个组织 · 126 个部门</small></span><em>同步正常</em></div><div className="org-tree-trunk" /><div className="org-branches">{[
    ["平台研发中心", "286 人", ["平台安全部 · 86", "基础架构部 · 74", "产品研发部 · 126"], "6 个空间"],
    ["数据工程部", "174 人", ["数据生产部 · 96", "数据治理部 · 78"], "5 个空间"],
    ["知识工程部", "112 人", ["知识构建部 · 68", "检索服务部 · 44"], "4 个空间"],
    ["联合创新单位", "42 人", ["外部协作组 · 29", "联合项目组 · 13"], "2 个空间"],
  ].map(([name, people, departments, spaces], index) => <div className={`org-branch ${index === 3 ? "pending" : ""}`} key={name as string}><span className="org-branch-line" /><div className="org-center-node"><b>{name as string}</b><small>{people as string} · {spaces as string}</small>{index === 3 && <em>2 项待确认</em>}</div><div className="org-department-list">{(departments as string[]).map((department) => <span key={department}>{department}</span>)}</div></div>)}</div><p className="org-hierarchy-note">当前展示承载业务空间的 4 个主要组织；完整组织清单及同步状态见下方表格。</p></div><aside className="space-affiliation"><h3>32 个业务空间分布</h3>{[["平台研发中心", 6], ["数据工程部", 5], ["知识工程部", 4], ["联合创新单位", 2], ["其他组织", 15]].map(([label, value]) => <div className="space-allocation" key={label as string}><label><span>{label as string}</span><b>{value} 个</b></label><i><em style={{ width: `${Number(value) / 32 * 100}%` }} /></i></div>)}<div className="sync-change-list"><h3>待同步变更</h3><div><span><i className="c-orange" />联合创新单位</span><b>2 项归属确认</b></div><div><span><i className="c-blue" />数据工程部</span><b>1 项部门更名</b></div><div><span><i className="c-blue" />平台研发中心</span><b>1 项成员调动</b></div></div></aside></div></section>;
  if (page === "authentication") return <section className="panel auth-flow-board"><div className="visual-section-head"><div><h2>统一认证实时链路</h2><span>展示身份源进入平台前经过的关键验证环节</span></div><Tag tone="success">成功率 99.75%</Tag></div><div className="auth-pipeline"><div className="auth-sources"><span><LogIn size={16} /><b>集团身份平台</b><small>7,328 次</small></span><span><Users size={16} /><b>外部身份源</b><small>1,032 次</small></span><span><KeyRound size={16} /><b>本地应急身份源</b><small>66 次</small></span></div><i /><div className="auth-stage"><ShieldCheck size={18} /><b>身份校验</b><small>8,426</small></div><i /><div className="auth-stage"><KeyRound size={18} /><b>MFA 验证</b><small>98.6%</small></div><i /><div className="auth-stage auth-risk"><Activity size={18} /><b>风险评估</b><small>21 次增强验证</small></div><i /><div className="auth-stage auth-success"><Check size={18} /><b>签发会话</b><small>8,405</small></div></div><div className="auth-foot"><span><i className="success" />平均认证耗时 <b>682ms</b></span><span><i className="warning" />失败认证 <b>21</b></span><span><i className="info" />MFA 挑战 <b>1,126</b></span></div></section>;
  if (page === "permissions") return <section className="panel permission-matrix-board"><div className="visual-section-head"><div><h2>角色—资源权限矩阵</h2><span>快速发现敏感操作集中与授权缺口</span></div><Tag tone="warning">12 项待复核</Tag></div><div className="permission-matrix"><div className="matrix-corner">角色 / 资源</div>{["用户", "Token", "数据", "模型", "审计", "系统"].map((name) => <b key={name}>{name}</b>)}{[["安全管理员", [3,3,2,2,3,3]], ["空间管理员", [2,1,3,2,1,0]], ["数据工程师", [0,1,3,1,0,0]], ["外部协作", [0,0,1,1,0,0]]].flatMap(([role, values]) => [<strong key={`${role}-name`}>{role as string}</strong>, ...(values as number[]).map((level, i) => <i key={`${role}-${i}`} className={`permission-level-${level}`}><span>{level === 3 ? "管理" : level === 2 ? "编辑" : level === 1 ? "只读" : "—"}</span></i>)])}</div><div className="matrix-legend"><span><i className="permission-level-3" />管理权限</span><span><i className="permission-level-2" />编辑权限</span><span><i className="permission-level-1" />只读权限</span><span><i className="permission-level-0" />无权限</span></div></section>;
  if (page === "access") return <section className="panel access-decision-board"><div className="visual-section-head"><div><h2>条件访问实时决策路径</h2><span>先完成身份与环境校验，再将请求分流至三类控制结果</span></div><Tag tone="success">阻断 37 次风险</Tag></div><div className="access-decision-flow"><div className="decision-pipeline"><div><span>访问请求</span><b>18,642</b><em>100%</em></div><i /><div><span>身份与环境校验</span><b>18,521</b><em>121 次未通过</em></div><i /><div><span>策略决策引擎</span><b>18,521</b><em>完成评估</em></div></div><div className="decision-outcomes"><div><span>直接放行</span><b>17,204</b><em>92.9%</em></div><div className="decision-challenge"><span>加强验证</span><b>1,280</b><em>6.9%</em></div><div className="decision-deny"><span>风险阻断</span><b>37</b><em>0.2%</em></div></div></div><div className="decision-reasons">{[["异常地域", 42], ["非可信设备", 31], ["高敏操作", 18], ["非工作时段", 9]].map(([name, value]) => <span key={name as string}><b>{name as string}</b><i><em style={{ width: `${value}%` }} /></i><small>{value}%</small></span>)}</div></section>;
  return <section className="panel data-classification-board"><div className="visual-section-head"><div><h2>数据分级与保护覆盖</h2><span>以分级金字塔呈现资产规模、策略强度与缺口</span></div><Tag tone="success">覆盖率 96.8%</Tag></div><div className="data-pyramid"><div className="pyramid-l4"><b>L4 核心数据</b><span>18 项 · 100% 覆盖</span></div><div className="pyramid-l3"><b>L3 重要数据</b><span>110 项 · 97.3% 覆盖</span></div><div className="pyramid-l2"><b>L2 内部数据</b><span>1,030 项 · 90.8% 覆盖</span></div><div className="pyramid-l1"><b>L1 公开数据</b><span>688 项 · 基础审计</span></div></div><div className="protection-controls">{[["审批与水印", "128", 96], ["字段脱敏", "382", 89], ["禁止导出", "56", 100], ["访问审计", "1,846", 97]].map(([name, count, value]) => <div key={name as string}><span>{name as string}<small>{count as string} 项资源</small></span><i><em style={{ width: `${value}%` }} /></i><b>{value}%</b></div>)}</div></section>;
}

function DetailDrawer({ kind, detailName, close, onAction, onNavigate, notify }: { kind: Exclude<DrawerKind, null>; detailName: string; close: () => void; onAction: () => void; onNavigate: (page: PageKey) => void; notify: (message: string) => void }) {
  const user = usersData.find((item) => item.name === detailName) || usersData[0];
  const incident = incidents.find((item) => item.title === detailName) || incidents[0];
  if (kind === "user") return <div className="drawer-layer"><button className="drawer-scrim" onClick={close} aria-label="关闭详情" /><aside className="drawer"><DrawerHeader title="用户详情" subtitle={`USER-${user.account.toUpperCase()}`} close={close} /><div className="drawer-body"><div className="profile-head"><div className="profile-avatar">{user.name.slice(0, 1)}</div><div><h2>{user.name}</h2><span>{user.account} · {user.org}</span><div><Tag tone={toneFor(user.status)}>{user.status}</Tag><Tag tone="info">{user.name.includes("外部") ? "外部协作" : "内部员工"}</Tag></div></div></div><DrawerSection title="基本信息"><InfoGrid items={[["所属组织", user.org], ["业务空间", user.space], ["邮箱", `${user.account.replace("ext_", "").slice(0, 2)}***@cssc.net.cn`], ["账号类型", user.name.includes("外部") ? "外部协作账号" : "集团员工账号"], ["身份来源", "集团统一身份平台"], ["最近登录", user.login]]} /></DrawerSection><DrawerSection title="角色与空间"><div className="role-card"><KeyRound size={18} /><div><b>{user.role}</b><span>{user.space} · 有效期至 2026-12-31</span></div><Tag tone={user.role.includes("管理员") ? "purple" : "info"}>{user.role.includes("管理员") ? "高权限" : "基础角色"}</Tag></div></DrawerSection><DrawerSection title="最近安全活动"><div className="mini-timeline"><p><i className="success" />{user.login} 通过 MFA 登录平台</p><p><i className="info" />09:18 查看安全事件 INC-20260714-007</p><p><i className="warning" />昨天 16:42 角色授权范围发生变更</p></div></DrawerSection></div><div className="drawer-footer"><button className="secondary-button" onClick={() => { close(); onNavigate("audit"); }}>查看完整审计</button><button className="primary-button" onClick={() => notify(`${user.name} 的编辑表单已打开，保存后将触发权限复核`)}>编辑用户</button></div></aside></div>;
  if (kind === "audit") return <div className="drawer-layer"><button className="drawer-scrim" onClick={close} aria-label="关闭详情" /><aside className="drawer drawer-wide"><DrawerHeader title="审计事件详情" subtitle="EVT-20260714-102826" close={close} /><div className="drawer-body"><div className="event-result"><span><Check size={21} /></span><div><h2>{detailName || "撤销 Token"} · 成功</h2><p>本次管理动作已记录操作者、来源、资源、策略判断和变更差异。</p></div><Tag tone="success">完整性已校验</Tag></div><DrawerSection title="事件摘要"><InfoGrid items={[["发生时间", "2026-07-14 10:18:26"], ["操作者", "王海（wanghai）"], ["来源 IP", "10.8.24.16"], ["用户代理", "Chrome 138 / Windows"], ["资源类型", detailName?.includes("策略") ? "安全策略" : "服务账号 Token"], ["Request ID", "req_8f21c9a7"]]} /></DrawerSection><DrawerSection title="变更差异"><div className="diff-view"><div><span>- 变更前</span><code>status: &quot;active&quot;<br />reviewed: false</code></div><div><span>+ 变更后</span><code>status: &quot;revoked&quot;<br />reviewed: true</code></div></div></DrawerSection><DrawerSection title="策略判断"><div className="policy-chain"><span>身份验证通过</span><ChevronRight size={14} /><span>具备操作权限</span><ChevronRight size={14} /><span>二次确认完成</span></div></DrawerSection></div><div className="drawer-footer"><button className="secondary-button" onClick={() => notify("审计证据包已加入导出任务")}>导出证据包</button></div></aside></div>;
  return <div className="drawer-layer"><button className="drawer-scrim" onClick={close} aria-label="关闭详情" /><aside className="drawer drawer-incident"><DrawerHeader title="安全事件处置" subtitle="INC-20260714-007" close={close} /><div className="drawer-body"><div className="incident-banner"><Tag tone={toneFor(incident.level)}>{incident.level}</Tag><div><h2>{incident.title}</h2><p>{incident.type}风险影响“{incident.target}”，需要完成证据核验、控制影响与恢复验证。</p></div></div><div className="incident-layout"><div><DrawerSection title="证据摘要"><div className="evidence-grid"><div><span>影响对象</span><b>{incident.target}</b><small>{incident.type}风险</small></div><div><span>风险信号</span><b>5 条关联预警</b><small>其中 3 条已确认</small></div><div><span>责任人</span><b>{incident.owner}</b><small>安全运营组</small></div><div><span>处置时限</span><b>剩余 {incident.time}</b><small>SLA 持续计时</small></div></div></DrawerSection><DrawerSection title="处置时间线"><div className="case-timeline"><div><time>09:16</time><i className="warning" /><p><b>风险信号首次出现</b><span>来自新地域与高敏操作组合</span></p></div><div><time>09:21</time><i className="danger" /><p><b>保护策略执行</b><span>高风险请求已被拒绝</span></p></div><div><time>09:29</time><i className="danger" /><p><b>预警聚合为安全事件</b><span>自动分派给 {incident.owner}</span></p></div><div><time>09:36</time><i className="info" /><p><b>进入{incident.status}阶段</b><span>当前影响范围已得到控制</span></p></div></div></DrawerSection></div><aside className="quick-actions"><h3>事件状态</h3><Tag tone={toneFor(incident.status)}>{incident.status}</Tag><label>负责人<select defaultValue={incident.owner}><option>{incident.owner}</option><option>李楠</option><option>赵悦</option></select></label><label>处置目标<span>剩余 {incident.time}</span></label><div className="sla"><i style={{ width: "82%" }} /></div><h3>快捷处置</h3><button onClick={onAction}><Key size={16} />撤销关联 Token</button><button onClick={() => notify("用户账号已锁定，动作已写入审计日志")}><LockKeyhole size={16} />锁定用户账号</button><button onClick={() => notify("来源 IP 已加入临时阻断策略，有效期 24 小时")}><Route size={16} />限制来源 IP</button><button onClick={() => notify("数据导出任务已暂停，等待人工复核")}><DatabaseZap size={16} />停止数据导出</button><p>所有快捷处置均需二次确认，并自动写入审计日志。</p></aside></div></div><div className="drawer-footer"><button className="secondary-button" onClick={() => notify("事件已标记为待复核误报")}>标记误报</button><button className="primary-button" onClick={() => notify("处置进展已更新，并通知相关责任人")}>更新处置进展</button></div></aside></div>;
}

function ResourceDetailDrawer({ target, close, onNavigate, notify }: { target: { kind: ResourceDetailKind; name: string }; close: () => void; onNavigate: (page: PageKey) => void; notify: (message: string) => void }) {
  const configs: Record<ResourceDetailKind, { title: string; id: string; summary: string; status: string; tone: "success" | "warning" | "info" | "purple"; icon: typeof Building2; facts: string[][]; controls: string[][]; timeline: string[]; primary: string; related: PageKey }> = {
    organizations: { title: "组织详情", id: "ORG-RD", summary: "组织目录、部门关系与业务空间归属", status: "同步正常", tone: "success", icon: Building2, facts: [["组织负责人", "刘晨"], ["部门数量", "12"], ["成员数量", "286"], ["业务空间", "6 个"], ["目录来源", "集团统一组织目录"], ["最近同步", "10 分钟前"]], controls: [["目录同步", "SCIM 增量同步 · 每 10 分钟"], ["空间归属", "平台运营、AI 能力等 6 个空间"], ["待确认变更", "2 项成员调动等待复核"]], timeline: ["10:14 完成增量目录同步", "昨天 16:32 新增产品研发部", "7 月 12 日 调整平台运营空间归属"], primary: "编辑组织", related: "users" },
    authentication: { title: "身份源详情", id: "IDP-OIDC-01", summary: "OIDC 联合登录与 SCIM 用户目录同步", status: "已启用", tone: "success", icon: LogIn, facts: [["协议", "OIDC + SCIM"], ["用户范围", "内部员工"], ["发现地址", "login.cssc.net.cn"], ["签名算法", "RS256"], ["最近同步", "10 分钟前"], ["今日认证", "7,328 次"]], controls: [["登录策略", "密码 + MFA / 风险增强验证"], ["同步范围", "用户、部门、账号状态"], ["异常处理", "连续失败 3 次自动暂停同步"]], timeline: ["10:20 连通性检测通过", "10:14 同步 18 条目录变更", "昨天 18:00 签名证书自动轮换"], primary: "测试连接", related: "audit" },
    permissions: { title: "角色详情", id: "ROLE-SEC-ADMIN", summary: "角色成员、资源范围与敏感操作权限", status: "需复核", tone: "warning", icon: KeyRound, facts: [["角色类型", "系统角色"], ["成员数量", "6"], ["资源范围", "全平台安全资源"], ["敏感权限", "处置 / 撤销 / 导出"], ["授权方式", "审批后激活"], ["最近复核", "2026-07-01"]], controls: [["最小权限", "默认拒绝，按资源与动作授权"], ["临时授权", "最长 8 小时，自动回收"], ["高危操作", "强制二次确认并写入审计"]], timeline: ["09:18 王海完成临时提权", "昨天 16:22 移除 1 名过期成员", "7 月 10 日 完成季度权限复核"], primary: "发起权限复核", related: "users" },
    access: { title: "访问策略详情", id: "CAP-DATA-EXPORT", summary: "展示策略适用对象、命中条件与控制结果", status: "已启用", tone: "success", icon: Route, facts: [["优先级", "100"], ["适用对象", "数据安全 L3/L4"], ["今日评估", "126 次"], ["允许", "89 次"], ["增强验证", "33 次"], ["拒绝", "4 次"]], controls: [["身份条件", "内部员工或受信任服务账号"], ["环境条件", "生产环境 + 可信网络"], ["控制动作", "MFA + 审批 + 水印"]], timeline: ["09:56 赵悦更新审批条件", "09:21 拒绝异常地域导出", "7 月 13 日 模拟评估通过"], primary: "运行策略模拟", related: "audit" },
    credentials: { title: "访问凭证详情", id: "tk_prod_8f21", summary: "凭证范围、有效期、使用约束与轮换记录", status: "正常", tone: "success", icon: Key, facts: [["凭证类型", "服务账号 Token"], ["归属中心", "AI 能力中心"], ["权限范围", "模型调用 · 只读"], ["有效期", "2026-08-14"], ["最后活动", "2 分钟前"], ["可信 IP", "10.8.0.0/16"]], controls: [["明文管理", "仅生成时展示一次"], ["轮换策略", "每 30 天；旧凭证灰度 24 小时"], ["风险控制", "泄露检测后自动停用"]], timeline: ["10:18 王海执行凭证撤销", "昨天 08:00 完成自动轮换", "6 月 14 日 创建访问凭证"], primary: "启动轮换", related: "audit" },
    data: { title: "保护策略详情", id: "DSP-L34-EXPORT", summary: "数据分级、适用资源与保护控制闭环", status: "已启用", tone: "success", icon: DatabaseZap, facts: [["适用等级", "L3 / L4"], ["适用资源", "128 项"], ["今日命中", "126 次"], ["风险发现", "1 项"], ["责任团队", "数据安全组"], ["最近变更", "今天 09:56"]], controls: [["导出前", "业务审批 + MFA"], ["导出中", "动态水印 + 字段脱敏"], ["导出后", "全链路审计 + 异常聚合"]], timeline: ["09:56 增加外部账号审批条件", "09:21 阻断高等级数据异常导出", "7 月 12 日 完成策略覆盖复核"], primary: "编辑保护策略", related: "alerts" },
    service: { title: "服务运行详情", id: "SVC-AI-GATEWAY", summary: "服务健康、实例、依赖链路与最近变更", status: target.name === "模型统一网关" ? "降级" : "正常", tone: target.name === "模型统一网关" ? "warning" : "success", icon: ServerCog, facts: [["所属中心", "AI 能力中心"], ["部署环境", "生产环境"], ["可用性", target.name === "模型统一网关" ? "98.72%" : "99.98%"], ["P95 延迟", target.name === "模型统一网关" ? "486ms" : "142ms"], ["运行实例", target.name === "模型统一网关" ? "7 / 8" : "6 / 6"], ["错误率", target.name === "模型统一网关" ? "1.24%" : "0.08%"]], controls: [["上游入口", "统一门户 / 统一认证"], ["下游依赖", "知识检索 / 数据集生产"], ["链路追踪", "Request ID 覆盖率 98.9%"]], timeline: ["10:22 pod-07 健康检查失败并摘流", "10:19 自动扩容至 8 个实例", "昨天 16:07 完成 v3.12.6 灰度发布"], primary: "创建维护窗口", related: "monitoring" },
  };
  const config = configs[target.kind];
  const Icon = config.icon;
  return <div className="drawer-layer"><button className="drawer-scrim" onClick={close} aria-label="关闭详情" /><aside className="drawer drawer-wide"><DrawerHeader title={config.title} subtitle={config.id} close={close} /><div className="drawer-body"><div className="resource-hero"><span><Icon size={22} /></span><div><h2>{target.name}</h2><p>{config.summary}</p></div><Tag tone={config.tone}>{config.status}</Tag></div><DrawerSection title="对象概览"><InfoGrid items={config.facts} /></DrawerSection><DrawerSection title="关键配置与控制"><div className="control-list">{config.controls.map(([label, value]) => <div key={label}><span><ShieldCheck size={15} /></span><p><b>{label}</b><small>{value}</small></p></div>)}</div></DrawerSection><div className="detail-columns"><DrawerSection title="最近变更"><div className="mini-timeline">{config.timeline.map((item, index) => <p key={item}><i className={index === 0 ? "warning" : "info"} />{item}</p>)}</div></DrawerSection><DrawerSection title="关联入口"><div className="related-links"><button onClick={() => { close(); onNavigate(config.related); }}><ChevronRight size={14} />查看关联模块</button><button onClick={() => { close(); onNavigate("audit"); }}><ScrollText size={14} />查看对象审计日志</button></div></DrawerSection></div></div><div className="drawer-footer"><button className="secondary-button" onClick={() => { close(); onNavigate("audit"); }}>查看审计</button><button className="primary-button" onClick={() => notify(`${target.name}：${config.primary}流程已启动`)}>{config.primary}</button></div></aside></div>;
}

function CreationDrawer({ page, close, complete }: { page: PageKey; close: () => void; complete: () => void }) {
  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const config: Record<string, { title: string; object: string; placeholder: string; scope: string }> = {
    users: { title: "新建平台用户", object: "用户", placeholder: "例如：赵明", scope: "组织、身份来源与业务空间" },
    organizations: { title: "新建组织", object: "组织", placeholder: "例如：智能船舶事业部", scope: "上级组织、目录编码与空间归属" },
    authentication: { title: "添加身份源", object: "身份源", placeholder: "例如：联合创新身份源", scope: "协议、发现地址与同步范围" },
    permissions: { title: "新建角色", object: "角色", placeholder: "例如：安全事件处置员", scope: "资源范围、操作权限与有效期" },
    access: { title: "新建访问策略", object: "策略", placeholder: "例如：外部账号下载保护", scope: "适用对象、访问条件与控制动作" },
    data: { title: "新建保护策略", object: "保护策略", placeholder: "例如：L4 数据导出保护", scope: "数据等级、资源范围与保护措施" },
    alerts: { title: "新建预警规则", object: "预警规则", placeholder: "例如：服务账号异常地域调用", scope: "信号条件、聚合窗口与处置责任人" },
  };
  const item = config[page] || config.access;
  return <div className="drawer-layer"><button className="drawer-scrim" onClick={close} aria-label="关闭创建流程" /><aside className="drawer create-drawer"><DrawerHeader title={item.title} subtitle={`步骤 ${step} / 3`} close={close} /><div className="drawer-body"><div className="create-steps">{["基本信息", "范围与控制", "确认提交"].map((label, index) => <div className={step >= index + 1 ? "active" : ""} key={label}><span>{index + 1}</span><b>{label}</b></div>)}</div>{step === 1 && <div className="create-form"><label>{item.object}名称<input value={name} onChange={(event) => setName(event.target.value)} placeholder={item.placeholder} /></label><label>所属组织<select><option>平台研发中心</option><option>数据工程部</option><option>联合创新单位</option></select></label><label>责任人<select><option>王海</option><option>李楠</option><option>赵悦</option></select></label><p><ShieldCheck size={15} />创建动作会进入审计日志，高权限对象需要审批后生效。</p></div>}{step === 2 && <div className="create-form"><h3>{item.scope}</h3><label>适用范围<select><option>指定业务空间</option><option>指定组织</option><option>全平台</option></select></label><label>生效环境<select><option>生产环境</option><option>测试环境</option><option>全部环境</option></select></label><label>有效期<select><option>90 天</option><option>30 天</option><option>长期（需定期复核）</option></select></label><label className="check-row"><input type="checkbox" defaultChecked />启用变更前模拟评估与风险检查</label></div>}{step === 3 && <div className="create-review"><span><Check size={22} /></span><h2>配置已就绪</h2><p>“{name || item.placeholder.replace("例如：", "")}”将提交至安全管理员审核，通过后自动生效。</p><InfoGrid items={[["对象类型", item.object], ["适用范围", "指定业务空间"], ["生效环境", "生产环境"], ["审计记录", "自动生成"]]} /></div>}</div><div className="drawer-footer"><button className="secondary-button" onClick={() => step === 1 ? close() : setStep(step - 1)}>{step === 1 ? "取消" : "上一步"}</button><button className="primary-button" disabled={step === 1 && !name.trim()} onClick={() => step === 3 ? complete() : setStep(step + 1)}>{step === 3 ? "提交审核" : "下一步"}</button></div></aside></div>;
}

function DrawerHeader({ title, subtitle, close }: { title: string; subtitle: string; close: () => void }) {
  return <div className="drawer-header"><div><h1>{title}</h1><span>{subtitle}</span></div><DemoBadge /><button className="icon-button" onClick={close} aria-label="关闭"><X size={19} /></button></div>;
}

function DrawerSection({ title, children }: { title: string; children: React.ReactNode }) {
  return <section className="drawer-section"><h3>{title}</h3>{children}</section>;
}

function InfoGrid({ items }: { items: string[][] }) {
  return <div className="info-grid">{items.map(([label, value]) => <div key={label}><span>{label}</span><b>{value}</b></div>)}</div>;
}

function ConfirmModal({ close, confirm }: { close: () => void; confirm: () => void }) {
  const [reason, setReason] = useState("");
  return <div className="modal-layer"><button className="modal-scrim" onClick={close} aria-label="关闭确认框" /><div className="modal"><div className="modal-icon danger"><AlertTriangle size={23} /></div><h2>确认撤销关联 Token？</h2><p>撤销后，使用该凭证的系统调用将立即失败。此操作不可恢复。</p><label>处置原因 <b>*</b><textarea value={reason} onChange={(e) => setReason(e.target.value)} placeholder="请填写撤销原因，用于审计留痕" /></label><div className="modal-actions"><button className="secondary-button" onClick={close}>取消</button><button className="danger-button" disabled={!reason.trim()} onClick={confirm}>确认撤销</button></div></div></div>;
}

function TokenModal({ close, notify }: { close: () => void; notify: (message: string) => void }) {
  const [copied, setCopied] = useState(false);
  const secret = "cssc_sk_live_F7a9••••••••••••Q2mX";
  return <div className="modal-layer"><button className="modal-scrim" onClick={close} aria-label="关闭" /><div className="modal token-modal"><div className="success-check"><Check size={24} /></div><h2>访问凭证已生成</h2><p>请立即复制并保存在安全位置。关闭后将无法再次查看明文。</p><div className="secret-box"><span>Token</span><code>{secret}</code><button onClick={() => { setCopied(true); notify("凭证已复制，复制动作已记录"); }}>{copied ? <Check size={17} /> : "复制"}</button></div><div className="token-summary"><div><span>凭证名称</span><b>AI 网关临时调用</b></div><div><span>权限范围</span><b>模型调用 · 只读</b></div><div><span>有效期</span><b>30 天</b></div><div><span>IP 限制</span><b>10.8.0.0/16</b></div></div><label className="save-confirm"><input type="checkbox" id="saved" /><span>我已将凭证安全保存，并了解关闭后不可再次查看</span></label><div className="modal-actions"><button className="primary-button full" onClick={close}>完成</button></div></div></div>;
}
