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
  DatabaseZap,
  Download,
  Eye,
  FileKey,
  Filter,
  Key,
  KeyRound,
  LayoutDashboard,
  LockKeyhole,
  LogIn,
  Menu,
  MoreHorizontal,
  Plus,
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
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [toast, setToast] = useState("");
  const [confirmAction, setConfirmAction] = useState(false);
  const [tokenVisible, setTokenVisible] = useState(false);
  const [autoRefresh, setAutoRefresh] = useState("1 分钟");

  const navigate = (key: PageKey) => {
    setPage(key);
    setDrawer(null);
    setSidebarOpen(false);
    setSearch("");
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
          <div><strong>船智协同 AI 平台</strong><span>平台运营安全中心</span></div>
        </div>
        <div className="top-search"><Search size={17} /><input aria-label="全局搜索" placeholder="搜索用户、Token、事件或服务" value={search} onChange={(e) => setSearch(e.target.value)} /><kbd>⌘ K</kbd></div>
        <div className="top-actions">
          <button className="icon-button" aria-label="帮助"><CircleHelp size={18} /></button>
          <button className="icon-button notification" aria-label="通知"><Bell size={18} /><span /></button>
          <div className="user-menu"><div className="avatar">王</div><div><b>王海</b><span>安全管理员</span></div><ChevronDown size={15} /></div>
        </div>
      </header>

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
        <PageHeader page={page} onRefresh={() => notify("数据已刷新，更新时间 10:24:36")} onPrimary={() => page === "credentials" ? setTokenVisible(true) : notify(primaryLabel(page) + "：演示操作已触发")} autoRefresh={autoRefresh} setAutoRefresh={setAutoRefresh} />
        {page === "overview" && <Overview navigate={navigate} openIncident={() => setDrawer("incident")} />}
        {page === "users" && <UsersPage search={search} openUser={() => setDrawer("user")} />}
        {page === "credentials" && <CredentialsPage onCreate={() => setTokenVisible(true)} notify={notify} />}
        {page === "audit" && <AuditPage openAudit={() => setDrawer("audit")} />}
        {page === "alerts" && <AlertsPage openIncident={() => setDrawer("incident")} />}
        {page === "monitoring" && <MonitoringPage />}
        {!["overview", "users", "credentials", "audit", "alerts", "monitoring"].includes(page) && <ModulePage page={page} notify={notify} />}
      </main>

      {drawer && <DetailDrawer kind={drawer} close={() => setDrawer(null)} onAction={() => setConfirmAction(true)} />}
      {confirmAction && <ConfirmModal close={() => setConfirmAction(false)} confirm={() => { setConfirmAction(false); setDrawer(null); notify("已撤销关联 Token，处置动作已写入审计日志"); }} />}
      {tokenVisible && <TokenModal close={() => setTokenVisible(false)} notify={notify} />}
      {toast && <div className="toast"><Check size={17} />{toast}</div>}
    </div>
  );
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
        <button className="primary-button" onClick={onPrimary}>{page === "audit" ? <Download size={16} /> : <Plus size={16} />}{primaryLabel(page)}</button>
      </div>
    </div>
    {page === "overview" && <div className="scope-bar"><label>组织范围<select><option>全平台</option><option>平台研发中心</option></select></label><label>业务空间<select><option>全部空间</option><option>平台运营空间</option></select></label><label>环境<select><option>生产环境</option><option>测试环境</option><option>演示环境</option></select></label><label>时间范围<select><option>最近 24 小时</option><option>最近 7 天</option><option>最近 30 天</option></select></label><span>更新于 10:23:36</span></div>}
  </>;
}

function Overview({ navigate, openIncident }: { navigate: (page: PageKey) => void; openIncident: () => void }) {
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
      <PanelTitle title="待处理安全事项" subtitle="按风险等级与剩余处置时间排序" action="查看全部" />
      <div className="incident-list">
        {incidents.map((item) => <button key={item.title} onClick={openIncident} className="incident-row"><Tag tone={toneFor(item.level)}>{item.level}</Tag><div className="incident-main"><b>{item.title}</b><span>{item.type} · {item.target}</span></div><div className="incident-owner"><span>负责人</span><b>{item.owner}</b></div><div className="incident-time"><Clock3 size={14} /><span>剩余 {item.time}</span></div><Tag tone={toneFor(item.status)}>{item.status}</Tag><ChevronRight size={17} /></button>)}
      </div>
    </section>

    <section className="panel health-panel">
      <PanelTitle title="平台服务健康矩阵" subtitle="跨业务中心的服务可用性" action="系统监控" />
      <div className="health-summary"><div><strong>99.96%</strong><span>平台可用性</span></div><div className="health-ring"><span>27<small>/28</small></span></div><div className="health-legend"><span><i className="ok" />27 正常</span><span><i className="warn" />1 降级</span><span><i className="bad" />0 异常</span></div></div>
      <div className="health-matrix">{services.map((service) => <div className="health-service" key={service.name}><span className={`health-state ${service.state === "正常" ? "ok" : "warn"}`} /><div><b>{service.name}</b><span>{service.center}</span></div><strong>{service.latency}ms</strong></div>)}</div>
    </section>

    <section className="panel trend-panel">
      <PanelTitle title="登录与访问趋势" subtitle="最近 24 小时" action="查看审计" />
      <div className="chart-legend"><span><i className="blue" />成功登录</span><span><i className="orange" />风险拦截</span><b>共 18,642 次访问</b></div>
      <div className="bar-chart">{[38, 45, 34, 52, 68, 58, 76, 84, 72, 91, 78, 65].map((h, i) => <div key={i} className="bar-group"><i style={{ height: `${h}%` }} /><em style={{ height: `${Math.max(5, h / 8)}%` }} /></div>)}</div>
      <div className="chart-axis"><span>00:00</span><span>06:00</span><span>12:00</span><span>18:00</span><span>24:00</span></div>
    </section>

    <section className="panel data-panel">
      <PanelTitle title="数据安全态势" subtitle="分类分级与保护策略覆盖" action="数据安全" />
      <div className="data-posture"><div className="posture-score"><strong>92</strong><span>安全态势评分</span><small>较昨日 +2</small></div><div className="posture-list"><div><span>已分类资源</span><b>1,846 / 1,920</b><i><em style={{ width: "96%" }} /></i></div><div><span>高等级数据策略覆盖</span><b>96.8%</b><i><em style={{ width: "96.8%" }} /></i></div><div><span>敏感字段脱敏覆盖</span><b>89.4%</b><i><em style={{ width: "89.4%" }} /></i></div></div></div>
    </section>

    <section className="panel expiry-panel">
      <PanelTitle title="即将到期事项" subtitle="未来 30 天" action="查看全部" />
      {[{ icon: UserRound, count: 12, label: "用户与外部账号", date: "最早 7 月 16 日" }, { icon: FileKey, count: 8, label: "Token 与访问凭证", date: "最早 7 月 17 日" }, { icon: KeyRound, count: 5, label: "临时权限授权", date: "最早今天 18:00" }].map((item) => { const Icon = item.icon; return <div className="expiry-row" key={item.label}><span><Icon size={18} /></span><div><b>{item.count} 项 {item.label}</b><small>{item.date}</small></div><ChevronRight size={17} /></div>; })}
    </section>

    <section className="panel operations-panel">
      <PanelTitle title="最近高权限操作" subtitle="关键管理动作实时留痕" action="审计日志" />
      <div className="timeline">{[{ t: "10:18", title: "王海撤销服务账号 Token", desc: "ai-gateway-prod / token_prod_02", tone: "danger" }, { t: "09:56", title: "赵悦调整数据导出策略", desc: "高等级数据 · 增加审批条件", tone: "info" }, { t: "09:31", title: "系统自动停用到期外部账号", desc: "ext_liuming / 联合创新空间", tone: "success" }].map((item) => <div className="timeline-item" key={item.t}><time>{item.t}</time><i className={item.tone} /><div><b>{item.title}</b><span>{item.desc}</span></div></div>)}</div>
    </section>
  </div>;
}

function PanelTitle({ title, subtitle, action }: { title: string; subtitle: string; action: string }) {
  return <div className="panel-title"><div><h2>{title}</h2><span>{subtitle}</span></div><button>{action}<ChevronRight size={15} /></button></div>;
}

function FilterBar({ placeholder = "搜索名称或编号" }: { placeholder?: string }) {
  return <div className="filter-bar"><div className="filter-search"><Search size={16} /><input placeholder={placeholder} /></div><button className="filter-button"><Building2 size={15} />全部组织<ChevronDown size={14} /></button><button className="filter-button"><SlidersHorizontal size={15} />全部状态<ChevronDown size={14} /></button><button className="filter-button"><Filter size={15} />更多筛选</button><span>已保存视图：默认视图</span></div>;
}

function UsersPage({ search, openUser }: { search: string; openUser: () => void }) {
  const filtered = useMemo(() => usersData.filter((user) => `${user.name}${user.account}${user.org}`.toLowerCase().includes(search.toLowerCase())), [search]);
  return <div className="module-stack">
    <div className="stat-strip">{[["全部用户", "1,268"], ["正常", "1,248"], ["锁定", "8"], ["停用", "7"], ["即将到期", "12"]].map(([label, value], i) => <div key={label} className={i === 0 ? "selected" : ""}><span>{label}</span><b>{value}</b></div>)}<DemoBadge /></div>
    <section className="panel table-panel"><FilterBar placeholder="搜索姓名、账号或组织" /><div className="table-wrap"><table><thead><tr><th>用户</th><th>所属组织</th><th>业务空间</th><th>角色</th><th>最后登录</th><th>状态</th><th>操作</th></tr></thead><tbody>{filtered.map((user) => <tr key={user.account} onClick={openUser}><td><div className="person-cell"><span>{user.name.slice(0, 1)}</span><div><b>{user.name}</b><small>{user.account}</small></div></div></td><td>{user.org}</td><td>{user.space}</td><td>{user.role}</td><td>{user.login}</td><td><Tag tone={toneFor(user.status)}>{user.status}</Tag></td><td><button className="text-button" onClick={(e) => { e.stopPropagation(); openUser(); }}>查看详情</button><button className="more-button"><MoreHorizontal size={17} /></button></td></tr>)}</tbody></table></div><div className="pagination"><span>共 1,268 条</span><div><button disabled>上一页</button><button className="current">1</button><button>2</button><button>3</button><button>…</button><button>64</button><button>下一页</button></div></div></section>
  </div>;
}

function CredentialsPage({ onCreate, notify }: { onCreate: () => void; notify: (message: string) => void }) {
  const rows = [
    { name: "AI 网关生产调用", id: "tk_prod_8f21", type: "服务账号 Token", owner: "AI 能力中心", scope: "模型调用 · 只读", expire: "2026-08-14", last: "2 分钟前", state: "正常" },
    { name: "数据流通 Webhook", id: "wh_47a9", type: "Webhook Secret", owner: "数据流通中心", scope: "事件推送", expire: "2026-07-17", last: "18 分钟前", state: "即将到期" },
    { name: "联合创新 OAuth", id: "oauth_2c76", type: "OAuth Client", owner: "联合创新空间", scope: "知识库 · 检索", expire: "2026-10-01", last: "昨天 22:14", state: "正常" },
  ];
  return <div className="module-stack"><div className="callout"><ShieldCheck size={20} /><div><b>凭证明文只在生成时展示一次</b><span>请设置最小权限范围、有效期与 IP 约束；所有查看、复制、轮换和撤销动作都会进入审计日志。</span></div></div><section className="panel table-panel"><FilterBar placeholder="搜索凭证名称或编号" /><div className="table-wrap"><table><thead><tr><th>凭证名称</th><th>类型</th><th>归属</th><th>权限范围</th><th>有效期</th><th>最后活动</th><th>状态</th><th>操作</th></tr></thead><tbody>{rows.map((item) => <tr key={item.id}><td><div className="credential-name"><span><Key size={16} /></span><div><b>{item.name}</b><small>{item.id}</small></div></div></td><td>{item.type}</td><td>{item.owner}</td><td>{item.scope}</td><td>{item.expire}</td><td>{item.last}</td><td><Tag tone={toneFor(item.state)}>{item.state}</Tag></td><td><button className="text-button" onClick={() => notify("已启动凭证轮换流程")}>轮换</button><button className="more-button"><MoreHorizontal size={17} /></button></td></tr>)}</tbody></table></div><div className="table-empty-action"><button className="secondary-button" onClick={onCreate}><Plus size={16} />生成新凭证</button></div></section></div>;
}

function AuditPage({ openAudit }: { openAudit: () => void }) {
  const rows = [
    { time: "2026-07-14 10:18:26", actor: "王海", action: "撤销 Token", resource: "AI 网关生产调用", source: "10.8.24.16", result: "成功" },
    { time: "2026-07-14 09:56:11", actor: "赵悦", action: "更新保护策略", resource: "高等级数据导出策略", source: "10.8.16.37", result: "成功" },
    { time: "2026-07-14 09:47:32", actor: "ext_zhangwei", action: "导出数据集", resource: "船舶总体参数数据集", source: "203.0.113.42", result: "已拒绝" },
    { time: "2026-07-14 09:31:02", actor: "system", action: "停用用户", resource: "ext_liuming", source: "系统任务", result: "成功" },
  ];
  return <div className="module-stack"><div className="audit-retention"><ScrollText size={20} /><span>审计日志留存策略：在线 180 天，归档 3 年</span><Tag tone="success">策略生效中</Tag><DemoBadge /></div><section className="panel table-panel"><FilterBar placeholder="搜索操作者、动作或资源" /><div className="table-wrap"><table><thead><tr><th>发生时间</th><th>操作者</th><th>动作</th><th>资源对象</th><th>来源 IP</th><th>结果</th><th>操作</th></tr></thead><tbody>{rows.map((item) => <tr key={item.time} onClick={openAudit}><td className="mono">{item.time}</td><td>{item.actor}</td><td>{item.action}</td><td>{item.resource}</td><td className="mono">{item.source}</td><td><Tag tone={toneFor(item.result)}>{item.result}</Tag></td><td><button className="text-button">事件详情</button></td></tr>)}</tbody></table></div></section></div>;
}

function AlertsPage({ openIncident }: { openIncident: () => void }) {
  return <div className="module-stack"><div className="stat-strip alerts-strip">{[["待处理", "7"], ["严重", "1"], ["高风险", "2"], ["调查中", "3"], ["平均处置时长", "42 分钟"]].map(([label, value], i) => <div key={label} className={i === 0 ? "selected" : ""}><span>{label}</span><b>{value}</b></div>)}<DemoBadge /></div><section className="panel table-panel"><FilterBar placeholder="搜索事件标题、对象或编号" /><div className="table-wrap"><table><thead><tr><th>严重程度</th><th>事件标题</th><th>风险类型</th><th>影响对象</th><th>首次发生</th><th>负责人</th><th>剩余时间</th><th>状态</th><th>操作</th></tr></thead><tbody>{incidents.map((item, i) => <tr key={item.title} onClick={openIncident}><td><Tag tone={toneFor(item.level)}>{item.level}</Tag></td><td><b>{item.title}</b><small className="cell-sub">INC-20260714-00{i + 7}</small></td><td>{item.type}</td><td>{item.target}</td><td>今天 {9 - i}:2{i}</td><td>{item.owner}</td><td className={i === 0 ? "danger-text" : ""}>{item.time}</td><td><Tag tone={toneFor(item.status)}>{item.status}</Tag></td><td><button className="text-button">查看处置</button></td></tr>)}</tbody></table></div></section></div>;
}

function MonitoringPage() {
  return <div className="module-stack"><section className="metric-row monitoring-metrics">{[["平台可用性", "99.96%", "最近 24 小时"], ["异常服务", "0", "1 项降级"], ["P95 响应时间", "186ms", "较昨日 -12ms"], ["全局错误率", "0.18%", "目标 < 0.5%"], ["运行告警", "4", "1 项需关注"]].map(([label, value, detail]) => <div className="compact-stat" key={label}><span>{label}</span><strong>{value}</strong><small>{detail}</small></div>)}</section><section className="panel table-panel"><div className="table-heading"><div><h2>服务监控</h2><span>统一关联 Metrics、Logs、Traces 与 Request ID</span></div><DemoBadge /></div><div className="table-wrap"><table><thead><tr><th>服务名称</th><th>所属中心</th><th>健康状态</th><th>可用性</th><th>P95 延迟</th><th>错误率</th><th>实例</th><th>最近发布</th><th>操作</th></tr></thead><tbody>{services.map((service, i) => <tr key={service.name}><td><div className="service-name"><span className={`health-state ${service.state === "正常" ? "ok" : "warn"}`} /><b>{service.name}</b></div></td><td>{service.center}</td><td><Tag tone={toneFor(service.state)}>{service.state}</Tag></td><td>{service.state === "正常" ? "99.98%" : "98.72%"}</td><td className={service.state === "降级" ? "warning-text" : ""}>{service.latency}ms</td><td>{service.error}</td><td>{service.instances}</td><td>{i + 1} 天前</td><td><button className="text-button">查看详情</button></td></tr>)}</tbody></table></div></section></div>;
}

function ModulePage({ page, notify }: { page: PageKey; notify: (message: string) => void }) {
  const content: Record<string, { icon: typeof Building2; headline: string; summary: string; stats: string[][]; columns: string[]; rows: string[][] }> = {
    organizations: { icon: Building2, headline: "组织与空间关系", summary: "从统一目录同步组织结构，并映射至平台业务空间。", stats: [["组织", "18"], ["部门", "126"], ["业务空间", "32"], ["待同步变更", "4"]], columns: ["组织名称", "组织编码", "部门数", "成员数", "业务空间", "目录同步", "状态"], rows: [["平台研发中心", "ORG-RD", "12", "286", "6", "10 分钟前", "正常"], ["数据工程部", "ORG-DATA", "8", "174", "5", "10 分钟前", "正常"], ["联合创新单位", "ORG-EXT", "4", "42", "2", "2 小时前", "待确认"]] },
    authentication: { icon: LogIn, headline: "统一身份源", summary: "OIDC 身份联合与 SCIM 用户目录同步状态。", stats: [["身份源", "3"], ["今日认证", "8,426"], ["MFA 覆盖", "98.6%"], ["认证失败", "21"]], columns: ["身份源", "协议", "用户范围", "最近同步", "登录策略", "测试结果", "状态"], rows: [["集团统一身份平台", "OIDC + SCIM", "内部员工", "10 分钟前", "MFA / 风险验证", "通过", "已启用"], ["外部协作身份源", "OIDC", "外部用户", "实时", "强制 MFA", "通过", "已启用"], ["本地应急身份源", "Local", "应急管理员", "不适用", "硬件密钥", "通过", "已启用"]] },
    permissions: { icon: KeyRound, headline: "角色与权限模型", summary: "以平台资源统一模型为基础，按中心、空间和操作授权。", stats: [["系统角色", "7"], ["自定义角色", "24"], ["临时授权", "5"], ["待复核权限", "12"]], columns: ["角色名称", "角色类型", "成员数", "资源范围", "敏感权限", "最近变更", "状态"], rows: [["安全管理员", "系统角色", "6", "全平台安全资源", "处置 / 撤销", "今天 09:18", "正常"], ["数据集空间管理员", "自定义角色", "18", "指定业务空间", "授权 / 导出", "昨天 16:22", "正常"], ["外部知识检索者", "自定义角色", "34", "联合创新空间", "无", "7 月 11 日", "正常"]] },
    access: { icon: Route, headline: "条件访问策略", summary: "基于身份、网络、环境、时间和风险等级持续校验。", stats: [["生效策略", "18"], ["今日评估", "18,642"], ["风险拦截", "37"], ["模拟变更", "2"]], columns: ["策略名称", "适用对象", "访问条件", "控制动作", "今日命中", "优先级", "状态"], rows: [["高等级数据导出保护", "数据安全 L3/L4", "生产环境 + 可信网络", "MFA + 审批", "126", "100", "已启用"], ["外部协作访问限制", "外部账号", "工作日 08:00-20:00", "限制下载", "348", "90", "已启用"], ["异常地域登录阻断", "全部用户", "新地域 + 高风险", "拒绝访问", "21", "110", "已启用"]] },
    data: { icon: DatabaseZap, headline: "数据分类与保护", summary: "让分级结果、保护策略、风险发现和处置记录形成闭环。", stats: [["已分类资源", "1,846"], ["L3/L4 资源", "128"], ["策略覆盖", "96.8%"], ["待处理风险", "6"]], columns: ["保护策略", "适用等级", "适用资源", "控制措施", "今日命中", "风险发现", "状态"], rows: [["高等级数据导出保护", "L3 / L4", "128", "审批 + 水印 + 审计", "126", "1", "已启用"], ["个人信息默认脱敏", "L2 / L3", "382", "字段脱敏", "2,418", "0", "已启用"], ["外部空间数据访问", "L2+", "56", "只读 + 禁止导出", "348", "2", "已启用"]] },
  };
  const item = content[page] || content.organizations;
  const Icon = item.icon;
  return <div className="module-stack"><div className="module-intro"><span><Icon size={23} /></span><div><b>{item.headline}</b><p>{item.summary}</p></div><DemoBadge /></div><section className="stat-strip">{item.stats.map(([label, value], i) => <div className={i === 0 ? "selected" : ""} key={label}><span>{label}</span><b>{value}</b></div>)}</section><section className="panel table-panel"><FilterBar /><div className="table-wrap"><table><thead><tr>{item.columns.map((column) => <th key={column}>{column}</th>)}<th>操作</th></tr></thead><tbody>{item.rows.map((row, i) => <tr key={i}>{row.map((cell, index) => <td key={index}>{index === row.length - 1 ? <Tag tone={toneFor(cell)}>{cell}</Tag> : cell}</td>)}<td><button className="text-button" onClick={() => notify("详情面板已准备：演示交互")}>查看详情</button></td></tr>)}</tbody></table></div></section></div>;
}

function DetailDrawer({ kind, close, onAction }: { kind: Exclude<DrawerKind, null>; close: () => void; onAction: () => void }) {
  if (kind === "user") return <div className="drawer-layer"><button className="drawer-scrim" onClick={close} aria-label="关闭详情" /><aside className="drawer"><DrawerHeader title="用户详情" subtitle="USER-000128" close={close} /><div className="drawer-body"><div className="profile-head"><div className="profile-avatar">王</div><div><h2>王海</h2><span>wanghai · 平台研发中心</span><div><Tag tone="success">正常</Tag><Tag tone="info">内部员工</Tag></div></div></div><DrawerSection title="基本信息"><InfoGrid items={[["所属组织", "平台研发中心"], ["直属部门", "平台安全部"], ["邮箱", "wa***@cssc.net.cn"], ["手机", "138****6621"], ["身份来源", "集团统一身份平台"], ["最近登录", "2026-07-14 09:42"]]} /></DrawerSection><DrawerSection title="角色与空间"><div className="role-card"><KeyRound size={18} /><div><b>安全管理员</b><span>平台运营空间 · 有效期至 2026-12-31</span></div><Tag tone="purple">高权限</Tag></div><div className="role-card"><Users size={18} /><div><b>平台普通成员</b><span>AI 能力中心 · 长期</span></div><Tag tone="info">基础角色</Tag></div></DrawerSection><DrawerSection title="最近安全活动"><div className="mini-timeline"><p><i className="success" />09:42 通过 MFA 登录平台</p><p><i className="info" />09:18 查看安全事件 INC-20260714-007</p><p><i className="warning" />昨天 16:42 撤销服务账号 Token</p></div></DrawerSection></div><div className="drawer-footer"><button className="secondary-button">查看完整审计</button><button className="primary-button">编辑用户</button></div></aside></div>;
  if (kind === "audit") return <div className="drawer-layer"><button className="drawer-scrim" onClick={close} aria-label="关闭详情" /><aside className="drawer drawer-wide"><DrawerHeader title="审计事件详情" subtitle="EVT-20260714-102826" close={close} /><div className="drawer-body"><div className="event-result"><span><Check size={21} /></span><div><h2>撤销 Token · 成功</h2><p>操作者王海撤销了 AI 网关生产调用凭证。</p></div><Tag tone="success">完整性已校验</Tag></div><DrawerSection title="事件摘要"><InfoGrid items={[["发生时间", "2026-07-14 10:18:26"], ["操作者", "王海（wanghai）"], ["来源 IP", "10.8.24.16"], ["用户代理", "Chrome 138 / Windows"], ["资源类型", "服务账号 Token"], ["Request ID", "req_8f21c9a7"]]} /></DrawerSection><DrawerSection title="变更差异"><div className="diff-view"><div><span>- 变更前</span><code>status: &quot;active&quot;<br />revokedAt: null</code></div><div><span>+ 变更后</span><code>status: &quot;revoked&quot;<br />revokedAt: &quot;2026-07-14T10:18:26+08:00&quot;</code></div></div></DrawerSection><DrawerSection title="策略判断"><div className="policy-chain"><span>身份验证通过</span><ChevronRight size={14} /><span>具备撤销权限</span><ChevronRight size={14} /><span>二次确认完成</span></div></DrawerSection></div></aside></div>;
  return <div className="drawer-layer"><button className="drawer-scrim" onClick={close} aria-label="关闭详情" /><aside className="drawer drawer-incident"><DrawerHeader title="安全事件处置" subtitle="INC-20260714-007" close={close} /><div className="drawer-body"><div className="incident-banner"><Tag tone="danger">严重</Tag><div><h2>高等级数据异常导出</h2><p>账号在新地域登录后，短时间内多次尝试导出高等级数据。</p></div></div><div className="incident-layout"><div><DrawerSection title="证据摘要"><div className="evidence-grid"><div><span>异常登录</span><b>203.0.113.42</b><small>新地域 · 09:16:42</small></div><div><span>导出尝试</span><b>4 次 / 12 分钟</b><small>其中 3 次已拒绝</small></div><div><span>关联账号</span><b>ext_zhangwei</b><small>外部协作人员</small></div><div><span>关联 Token</span><b>tk_ext_47a9</b><small>最后活动 09:28</small></div></div></DrawerSection><DrawerSection title="处置时间线"><div className="case-timeline"><div><time>09:16</time><i className="warning" /><p><b>新地域登录</b><span>通过密码 + MFA 登录</span></p></div><div><time>09:21</time><i className="danger" /><p><b>首次导出高等级数据</b><span>策略要求审批，访问被拒绝</span></p></div><div><time>09:29</time><i className="danger" /><p><b>预警聚合为安全事件</b><span>关联 5 条预警，自动分派给王海</span></p></div><div><time>09:36</time><i className="info" /><p><b>进入调查阶段</b><span>已撤销当前在线会话</span></p></div></div></DrawerSection></div><aside className="quick-actions"><h3>事件状态</h3><Tag tone="warning">调查中</Tag><label>负责人<select><option>王海</option><option>李楠</option></select></label><label>处置目标<span>剩余 18 分钟</span></label><div className="sla"><i style={{ width: "82%" }} /></div><h3>快捷处置</h3><button onClick={onAction}><Key size={16} />撤销关联 Token</button><button><LockKeyhole size={16} />锁定用户账号</button><button><Route size={16} />限制来源 IP</button><button><DatabaseZap size={16} />停止数据导出</button><p>所有快捷处置均需二次确认，并自动写入审计日志。</p></aside></div></div><div className="drawer-footer"><button className="secondary-button">标记误报</button><button className="primary-button">更新处置进展</button></div></aside></div>;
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
  return <div className="modal-layer"><button className="modal-scrim" aria-label="关闭" /><div className="modal token-modal"><div className="success-check"><Check size={24} /></div><h2>访问凭证已生成</h2><p>请立即复制并保存在安全位置。关闭后将无法再次查看明文。</p><div className="secret-box"><span>Token</span><code>{secret}</code><button onClick={() => { setCopied(true); notify("凭证已复制，复制动作已记录"); }}>{copied ? <Check size={17} /> : "复制"}</button></div><div className="token-summary"><div><span>凭证名称</span><b>AI 网关临时调用</b></div><div><span>权限范围</span><b>模型调用 · 只读</b></div><div><span>有效期</span><b>30 天</b></div><div><span>IP 限制</span><b>10.8.0.0/16</b></div></div><label className="save-confirm"><input type="checkbox" id="saved" /><span>我已将凭证安全保存，并了解关闭后不可再次查看</span></label><div className="modal-actions"><button className="primary-button full" onClick={close}>完成</button></div></div></div>;
}
