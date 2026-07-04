import {
  ArrowUpRight,
  Briefcase,
  ChevronRight,
  GraduationCap,
  Mail,
  MapPin,
  Sparkles,
  ScanLine,
} from 'lucide-react'

const profile = {
  name: 'GenAI共生人',
  title: '企业级 AI 智能体解决方案工程师',
  location: 'Shanghai, China',
  intro:
    '致力于通过生成式 AI 技术，为用户构建实用、高效的智能体解决方案，将 AI 无缝融入日常工作流，实现颠覆性的效率提升和创意激发。',
  story:
    '我的方法不是空泛理论，而是经过世界 500 强企业内部验证、可直接落地并持续创造业务价值的 AI 最佳实践。擅长把模型能力、RAG、自动化工作流与企业真实场景打通，形成可运营、可迭代、可规模化的生产级方案。',
  email: 'annazhou325@gmail.com',
  socialHint: '微信公众号 / 社交账号：GenAI共生人',
  blog: 'https://ai.taro.baby/',
  wechat: 'zjer2486',
}

const highlights = [
  '20+ 企业智能体项目',
  '世界500强实战验证',
  'RAG 与 Agent 落地',
  '企业内训与外部课程交付',
]

const projects = [
  {
    title: '企业员工助手与企业级 RAG 知识库',
    tag: '01 / 办公提效',
    description:
      '服务行政、IT、HR 等多部门场景，提供 7x24 小时即时问答、知识检索与流程协助，显著提升内部服务效率与员工满意度。',
  },
  {
    title: 'Office 智能插件与文档智能处理',
    tag: '02 / 效率自动化',
    description:
      '将 AI 深度嵌入高频办公工具，支持翻译、分析、报告生成、合同审查、简历筛选与信息提取，显著降低重复劳动与人工失误。',
  },
  {
    title: '出海营销与多语言内容自动化',
    tag: '03 / 业务赋能',
    description:
      '覆盖 SEO 博客生成、UGC 短视频自动化、数据驱动选品、多语言站点与 SEO 优化，帮助客户降低内容成本并提升获客效率。',
  },
]

const contacts = [
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { label: 'Blog', value: 'ai.taro.baby', href: profile.blog },
  { label: 'WeChat', value: profile.wechat, href: '#' },
]

const credentials = [
  '清华大学硕士',
  '世界500强外企 IT 部门 AI 解决方案工程师',
  '2 年企业级 Agent 解决方案开发与培训经验',
  'WaytoAGI 资深讲师',
  '阿里云百炼平台讲师',
  '海外 Agent 平台 Mulerun Ambassador',
]

const strengths = [
  {
    title: '500 强企业级实战',
    description:
      '开发过超过 20 款服务于不同部门的智能体，并主导企业级 RAG 员工知识库助手建设，熟悉复杂组织中的 AI 落地路径。',
  },
  {
    title: '成熟的双轨培训体系',
    description:
      '同时服务企业内训与外部付费课程，季度培训覆盖上百名员工，外部课程收获 100% 好评，交付能力经过验证。',
  },
]

const techStack = [
  'Dify · 企业级 AI 应用构建 / RAG / Prompt 编排 / Agent 工作流',
  'n8n · 全场景自动化集成，服务 C 端与中小企业用户',
  'Coze（扣子）· 敏捷验证与营销内容场景快速搭建',
  'Codex · 基于 codex + skills + mcp 构建生产级 AI 应用',
  'OpenClaw / Hermes · 7x24 小时个人助理与私有化部署',
  'LLMs / 多模态 / RAG / Docker 私有化与安全部署',
]

function SectionLabel({ icon: Icon, text }) {
  return (
    <div className="mb-5 inline-flex items-center gap-2 border border-ink px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.32em] text-ink">
      <Icon size={14} />
      <span>{text}</span>
    </div>
  )
}

function App() {
  return (
    <div className="min-h-screen bg-[#f3efe6] font-body text-ink">
      <div className="pointer-events-none fixed inset-0 opacity-100">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(24,22,20,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(24,22,20,0.06)_1px,transparent_1px)] bg-[size:36px_36px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(193,78,46,0.16),transparent_22%),radial-gradient(circle_at_80%_20%,rgba(35,53,45,0.1),transparent_20%),linear-gradient(180deg,rgba(255,255,255,0.28),transparent)]" />
      </div>

      <main className="relative mx-auto max-w-7xl px-4 pb-16 pt-4 sm:px-6 lg:px-8">
        <header className="mb-6 grid gap-3 border-b-2 border-ink pb-4 lg:grid-cols-[1fr_auto_1fr] lg:items-center">
          <div className="flex items-center gap-3 text-xs uppercase tracking-[0.34em] text-ink/70">
            <ScanLine size={14} />
            <span>GenAI Portfolio Index</span>
          </div>
          <p className="justify-self-center font-display text-3xl leading-none sm:text-4xl">GENAI 共生人</p>
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center justify-self-start gap-2 border border-ink bg-[#c14e2e] px-4 py-2 text-sm text-white transition hover:bg-ink sm:justify-self-end"
          >
            <Mail size={16} />
            联系合作
          </a>
        </header>

        <section className="grid gap-6 lg:grid-cols-[1.18fr_0.82fr]">
          <div className="border-2 border-ink bg-[#fbf7f0] p-6 sm:p-8">
            <SectionLabel icon={Sparkles} text="Title Area" />
            <div className="grid gap-8 lg:grid-cols-[1.45fr_0.55fr]">
              <div>
                <p className="mb-4 text-[11px] uppercase tracking-[0.42em] text-[#c14e2e]">
                Enterprise AI · Agent · Automation
                </p>
                <h1 className="max-w-4xl font-display text-[4rem] leading-[0.9] text-ink sm:text-[5.8rem] lg:text-[7.5rem]">
                  {profile.name}
                </h1>
                <div className="mt-5 max-w-3xl border-l-4 border-[#c14e2e] pl-4">
                  <p className="text-lg leading-8 text-ink/85 sm:text-2xl">{profile.title}</p>
                  <p className="mt-4 text-base leading-8 text-ink/72">{profile.intro}</p>
                </div>
              </div>

              <div className="grid gap-3 self-start">
                <div className="border border-ink bg-[#c14e2e] p-4 text-white">
                  <p className="text-[10px] uppercase tracking-[0.35em] text-white/70">Base</p>
                  <p className="mt-3 text-2xl leading-tight">{profile.location}</p>
                </div>
                <div className="border border-ink bg-ink p-4 text-paper">
                  <p className="text-[10px] uppercase tracking-[0.35em] text-paper/60">Index</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                  {highlights.map((item) => (
                    <span
                      key={item}
                      className="border border-paper/20 px-2 py-1 text-xs text-paper/90"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
          </div>

          <aside className="grid gap-6">
            <div className="border-2 border-ink bg-[#ece4d6] p-6">
              <p className="text-[10px] uppercase tracking-[0.34em] text-ink/55">Credentials</p>
              <div className="mt-5 space-y-0 border-t border-ink">
                {credentials.map((item) => (
                  <div key={item} className="flex items-start gap-3 border-b border-ink py-3">
                    <span className="mt-1 h-2.5 w-2.5 shrink-0 bg-[#c14e2e]" />
                    <span className="text-sm leading-7 text-ink/80">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-2 border-ink bg-[#fbf7f0] p-6">
              <div className="flex items-center gap-3 border-b border-ink pb-4">
                <GraduationCap size={18} className="text-clay" />
                <div>
                  <p className="text-[10px] uppercase tracking-[0.34em] text-ink/45">Positioning Note</p>
                  <p className="mt-1 text-lg">{credentials[4]}</p>
                </div>
              </div>
              <p className="mt-5 text-sm leading-7 text-ink/72">
                {credentials[5]}。既能提供企业内部落地方案，也能以课程、工作坊与咨询形式对外提供系统化赋能。
              </p>
            </div>
          </aside>
        </section>

        <section className="mt-6 grid gap-6 lg:grid-cols-[0.92fr_1.08fr]">
          <div className="border-2 border-ink bg-[#fbf7f0] p-6 sm:p-8">
            <SectionLabel icon={Briefcase} text="About" />
            <h2 className="max-w-2xl font-display text-4xl leading-tight sm:text-5xl">
              源于企业，归于实战。
            </h2>
            <p className="mt-6 text-base leading-8 text-ink/75">{profile.story}</p>
            <div className="mt-8 grid gap-4">
              {strengths.map((item) => (
                <div key={item.title} className="border border-ink bg-[#efe5d7] p-5">
                  <p className="text-lg font-semibold uppercase tracking-[0.08em] text-ink">
                    {item.title}
                  </p>
                  <p className="mt-2 text-sm leading-7 text-ink/70">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="border-2 border-ink bg-ink p-6 text-paper sm:p-8">
            <SectionLabel icon={Sparkles} text="Selected Work" />
            <div className="grid gap-4">
              {projects.map((project, index) => (
                <article
                  key={project.title}
                  className="group border border-paper/20 bg-white/5 p-5 transition hover:bg-[#c14e2e]"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.32em] text-paper/55">
                        {project.tag}
                      </p>
                      <h3 className="mt-2 text-xl leading-8">{project.title}</h3>
                    </div>
                    <div className="flex h-10 w-10 items-center justify-center border border-paper/15 text-paper/70 transition group-hover:border-white group-hover:text-white">
                      <ArrowUpRight size={18} />
                    </div>
                  </div>
                  <p className="mt-4 leading-7 text-paper/72">{project.description}</p>
                  <p className="mt-4 text-sm text-paper/45">CASE 0{index + 1}</p>
                </article>
              ))}
            </div>
            <div className="mt-6 border border-paper/20 bg-white/5 p-5">
              <p className="text-[10px] uppercase tracking-[0.32em] text-paper/55">Additional Range</p>
              <p className="mt-3 leading-7 text-paper/72">
                销售培训助手、产品数据 360、客户 360、社群运营、企业季度培训、n8n
                自动化实战课等，均可按业务目标进行方案设计与交付。
              </p>
            </div>
          </div>
        </section>

        <section className="mt-6 border-2 border-ink bg-[#fbf7f0] p-6 sm:p-8">
          <SectionLabel icon={Mail} text="Contact" />
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <h2 className="max-w-2xl font-display text-4xl leading-tight sm:text-5xl">
                用结果对话，也欢迎直接进入合作讨论。
              </h2>
              <p className="mt-5 max-w-xl text-base leading-8 text-ink/70">
                适合企业咨询、培训合作、Agent 解决方案定制、出海业务自动化与内容增长场景。页面已经把高频转化入口前置，便于快速建立联系。
              </p>
              <div className="mt-6 border border-ink bg-[#ece4d6] p-5">
                <p className="text-[10px] uppercase tracking-[0.34em] text-ink/45">Stack Matrix</p>
                <div className="mt-4 grid gap-3">
                  {techStack.map((item) => (
                    <div key={item} className="flex items-start gap-3 border-b border-ink/15 pb-3 text-sm leading-7 text-ink/72 last:border-b-0 last:pb-0">
                      <ChevronRight size={14} className="mt-1 shrink-0 text-[#c14e2e]" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="grid gap-4 self-start">
              {contacts.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="flex items-center justify-between border border-ink bg-white px-5 py-4 transition hover:bg-[#c14e2e] hover:text-white"
                >
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.34em] text-ink/45 group-hover:text-white/70">
                      {item.label}
                    </p>
                    <p className="mt-2 text-base text-ink/80">{item.value}</p>
                  </div>
                  <ArrowUpRight size={18} className="text-clay" />
                </a>
              ))}
              <div className="border border-ink bg-ink px-5 py-4 text-paper">
                <p className="text-[10px] uppercase tracking-[0.34em] text-paper/55">自媒体</p>
                <p className="mt-2 text-base text-paper/92">{profile.socialHint}</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
