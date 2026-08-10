"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { EvidenceGroup, Project, ProjectStatus } from "./content";

const statusClass: Record<ProjectStatus, string> = {
  已上线: "status-chip--live",
  已验证: "status-chip--verified",
  探索: "status-chip--explore",
};

export function StatusChip({ status }: { status: ProjectStatus }) {
  return <span className={`status-chip ${statusClass[status]}`}>{status}</span>;
}

function NarrativeShell({
  project,
  children,
}: {
  project: Project;
  children: React.ReactNode;
}) {
  return (
    <div className={`case-body case-body--unified${project.slug === "session-eval" ? " case-body--session-eval" : ""}`}>
      <aside>
        <ol>
          {project.sections.map((section) => (
            <li key={section.title}>
              <a href={`#${section.title.slice(0, 2)}`}>
                {section.title.slice(3)}
              </a>
            </li>
          ))}
        </ol>
      </aside>
      <div className="case-sections unified-narrative">
        {children}
      </div>
    </div>
  );
}

export function ProjectNarrative({ project }: { project: Project }) {
  if (project.slug === "session-eval") return <SessionEvalNarrative project={project} />;
  if (project.slug === "ai-native-delivery") return <AiNativeNarrative project={project} />;
  if (project.slug === "agent-harness") return <HarnessNarrative project={project} />;
  return <MultimodalNarrative project={project} />;
}

function EvidenceGallery({
  group,
  layout = "compare",
  density = "default",
}: {
  group: EvidenceGroup;
  layout?: "compare" | "feature";
  density?: "default" | "compact";
}) {
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    if (active === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [active]);

  if (!group.assets) return null;

  return (
    <>
      <div className={`evidence-gallery evidence-gallery--${layout} evidence-gallery--${density}`}>
        {group.assets.map((asset, index) => (
          <figure key={asset.src}>
            <button
              type="button"
              onClick={() => setActive(index)}
              aria-label={`放大查看：${asset.caption}`}
            >
              <Image
                src={asset.src}
                alt={asset.alt}
                width={1200}
                height={1600}
                sizes="(max-width: 700px) 90vw, 45vw"
                unoptimized
              />
              <span aria-hidden="true">↗</span>
            </button>
            <figcaption>
              <strong>{asset.caption}</strong>
              <small>来源：{asset.source} · 隐私检查：{asset.redaction}</small>
            </figcaption>
          </figure>
        ))}
      </div>
      {active !== null && (
        <div
          className="evidence-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="证据图片放大预览"
          onClick={() => setActive(null)}
        >
          <button type="button" onClick={() => setActive(null)}>
            关闭 ×
          </button>
          <Image
            src={group.assets[active].src}
            alt={group.assets[active].alt}
            width={1600}
            height={2400}
            sizes="95vw"
            unoptimized
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      )}
    </>
  );
}

function EvidenceSection({
  group,
  children,
  hideTitle = false,
  hideMeta = false,
  id,
}: {
  group: EvidenceGroup;
  children: React.ReactNode;
  hideTitle?: boolean;
  hideMeta?: boolean;
  id?: string;
}) {
  return (
    <section className="evidence-section" id={id ?? `evidence-${group.id}`}>
      {!hideMeta && (
        <div className="evidence-section__meta">
          <StatusChip status={group.status} />
          <span>{group.purpose}</span>
        </div>
      )}
      {!hideTitle && <h2>{group.title}</h2>}
      {children}
    </section>
  );
}

type ScreenshotEvidenceFocus = {
  id: string;
  index: string;
  title: string;
  label: string;
  description: string;
  left: string;
  top: string;
  width: string;
  height: string;
};

type ScreenshotEvidenceView = {
  id: string;
  label: string;
  eyebrow: string;
  title: string;
  description: string;
  sourceNote?: string;
  defaultFocusDescription?: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  focuses: ScreenshotEvidenceFocus[];
  supportingAssets?: Array<{
    src: string;
    title: string;
    description: string;
    width: number;
    height: number;
  }>;
};

function ScreenshotEvidence({ views }: { views: ScreenshotEvidenceView[] }) {
  const [viewId, setViewId] = useState(views[0]?.id ?? "");
  const [focusId, setFocusId] = useState<string | null>(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);
  const view = views.find((item) => item.id === viewId) ?? views[0];
  const focus = view?.focuses.find((item) => item.id === focusId) ?? null;
  const lightboxAsset = view?.supportingAssets?.find((item) => item.src === lightboxSrc);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightboxOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxOpen]);

  if (!view) return null;

  return (
    <div className="screenshot-evidence">
      <div className="screenshot-evidence__switcher" role="tablist" aria-label="工作台截图视图">
        {views.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={view.id === item.id}
            className={view.id === item.id ? "is-active" : ""}
            onClick={() => {
              setViewId(item.id);
              setFocusId(null);
            }}
          >
            <span>{item.eyebrow}</span>
            {item.label}
          </button>
        ))}
      </div>
      <div className="screenshot-evidence__layout">
        <div className="screenshot-evidence__visual">
          <button
            type="button"
            className="screenshot-evidence__image-button"
            aria-label={`放大查看：${view.title}`}
            onClick={() => {
              setLightboxSrc(view.src);
              setLightboxOpen(true);
            }}
          >
            <span className="screenshot-evidence__image-wrap">
              <Image
                src={view.src}
                alt={view.alt}
                width={view.width}
                height={view.height}
                sizes="(max-width: 760px) 92vw, 62vw"
                unoptimized
              />
              {view.focuses.map((item) => (
                <span
                  key={item.id}
                  className={`screenshot-evidence__focus${focus?.id === item.id ? " is-active" : ""}`}
                  style={{
                    left: item.left,
                    top: item.top,
                    width: item.width,
                    height: item.height,
                  }}
                />
              ))}
            </span>
          </button>
          <div className="screenshot-evidence__caption">
            <span>{view.sourceNote ?? "真实脱敏截图"}｜点击索引查看对应区域</span>
            <span>点击图片放大</span>
          </div>
          {view.supportingAssets && view.supportingAssets.length > 0 && (
            <div className="screenshot-evidence__supporting" aria-label="辅助真实截图">
              {view.supportingAssets.map((asset) => (
                <button
                  key={asset.src}
                  type="button"
                  onClick={() => {
                    setLightboxSrc(asset.src);
                    setLightboxOpen(true);
                  }}
                  aria-label={`放大查看：${asset.title}`}
                >
                  <Image
                    src={asset.src}
                    alt={asset.title}
                    width={asset.width}
                    height={asset.height}
                    sizes="(max-width: 760px) 42vw, 20vw"
                    unoptimized
                  />
                  <strong>{asset.title}</strong>
                  <small>{asset.description}</small>
                </button>
              ))}
            </div>
          )}
        </div>
        <aside className="screenshot-evidence__index" aria-label={`${view.label} 证据索引`}>
          <div className="screenshot-evidence__heading">
            <strong>{view.title}</strong>
            <span>SELECT TO TRACE</span>
          </div>
          <div className="screenshot-evidence__focus-list">
            {view.focuses.map((item) => (
              <button
                key={item.id}
                type="button"
                className={focus?.id === item.id ? "is-active" : ""}
                aria-pressed={focus?.id === item.id}
                onClick={() => setFocusId((current) => (current === item.id ? null : item.id))}
              >
                <span>{item.index}</span>
                <span>
                  <strong>{item.title}</strong>
                  <small>{item.description}</small>
                  <em>{item.label}</em>
                </span>
              </button>
            ))}
          </div>
          <div className="screenshot-evidence__selected" aria-live="polite">
            <strong>{focus ? focus.title : "选择一个证据区域"}</strong>
            <p>{focus ? focus.description : view.defaultFocusDescription ?? "默认保持截图干净；点击右侧索引后显示对应区域的轻量高亮。"}</p>
          </div>
        </aside>
      </div>
      {lightboxOpen && (
        <div
          className="evidence-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="工作台截图放大预览"
          onClick={() => setLightboxOpen(false)}
        >
          <button type="button" onClick={() => setLightboxOpen(false)}>关闭 ×</button>
          <Image
            src={lightboxSrc ?? view.src}
            alt={lightboxAsset?.title ?? view.alt}
            width={lightboxAsset?.width ?? view.width}
            height={lightboxAsset?.height ?? view.height}
            sizes="95vw"
            unoptimized
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}

export function HarnessNarrative({ project }: { project: Project }) {
  const [state, setState] = useState("plan");
  const humanInLoopViews: ScreenshotEvidenceView[] = [
    {
      id: "human-in-the-loop",
      label: "待确认节点",
      eyebrow: "02 / HUMAN-IN-THE-LOOP",
      title: "Agent 可以推进，但关键决定必须交还用户",
      description: "同一任务中，计划、资产锚点、待确认状态和询问模式共同让用户知道当前正在发生什么，以及下一步由谁决定。",
      sourceNote: "真实脱敏截图｜红箭头为公开讲解标注",
      defaultFocusDescription: "红箭头是已批准的公开讲解标注；点击右侧索引后会额外显示对应区域的轻量高亮。",
      src: "/evidence/harness-human-in-the-loop.webp",
      alt: "MiniMax Hub 创作任务：画布资产通过连线进入右侧制作计划，资产锚点步骤处于待确认状态，底部展示自动与询问模式。",
      width: 2036,
      height: 1544,
      focuses: [
        { id: "stage", index: "01", title: "计划与阶段", label: "PLAN", description: "制作计划把当前任务显示为 2/6；用户知道 Agent 不是在无边界地执行，而是正在推进一条可见的路径。", left: "50%", top: "4%", width: "48%", height: "27%" },
        { id: "confirm", index: "02", title: "待确认状态", label: "HUMAN GATE", description: "资产锚点明确处于“待确认”。这里不能被后台日志淹没，用户需要看到并决定是否继续。", left: "50%", top: "10%", width: "48%", height: "18%" },
        { id: "assets", index: "03", title: "资产锚点与画布", label: "CONTEXT", description: "素材、角色与场景作为当前任务上下文保留在画布中；后续生成和修改应围绕这些已选对象继续。", left: "1%", top: "10%", width: "48%", height: "82%" },
        { id: "mode", index: "04", title: "自动／询问模式与继续动作", label: "CONTROL", description: "自动模式减少低风险打断；询问模式在关键生成动作前把选择权交还用户，并提供继续入口。", left: "59%", top: "59%", width: "35%", height: "31%" },
      ],
    },
  ];
  const states = [
    ["plan", "PLAN", "说明任务路径和当前阶段", "保持可见"],
    ["ask", "ASK", "关键歧义需要用户决定", "强制打断"],
    ["confirm", "TOOL CONFIRM", "高影响工具动作等待授权", "强制打断"],
    ["timeline", "TIMELINE", "可忽略的工具与思考过程", "语义聚合"],
    ["subagent", "SUBAGENT", "有独立目标的子任务", "分组呈现"],
    ["error", "ERROR / CANCEL", "失败、取消与恢复动作", "强制打断"],
  ];
  const groups = project.evidenceGroups;

  return (
    <NarrativeShell project={project}>
      <EvidenceSection group={groups[0]} hideTitle hideMeta>
        <NarrativeLead section={project.sections[0]} />
        <EvidenceGallery group={groups[0]} />
        <div className="annotation-strip">
          <div>
            <span>01</span>
            <strong>用户看到了什么</strong>
            <p>工具名、Thinking 和重复更新穿插在主回复中，信息量大但任务进展不清楚。</p>
          </div>
          <div>
            <span>02</span>
            <strong>为什么是问题</strong>
            <p>用户需要理解的是任务阶段、控制点和结果，不是内部事件发生了多少次。</p>
          </div>
          <div>
            <span>03</span>
            <strong>影响哪个阶段</strong>
            <p>执行中难以判断是否需要介入；任务结束后也难以回看关键决策。</p>
          </div>
        </div>
      </EvidenceSection>

      <EvidenceSection group={groups[1]} hideTitle hideMeta id="evidence-state-controls">
        <NarrativeLead section={project.sections[1]} />
        <ScreenshotEvidence views={humanInLoopViews} />
        <div className="architecture-shift" aria-label="Agent Harness 从系统事件到用户任务语义的体验转译">
          <article>
            <p className="eyebrow">原始信息组织</p>
            <h3>系统事件直接进入对话</h3>
            <div className="architecture-stack">
              <span>Message</span>
              <span>Thinking</span>
              <span>Tool Call</span>
              <span>Canvas Event</span>
              <span>SubAgent Event</span>
            </div>
            <p>系统发生了什么很完整，但用户难以判断任务阶段、控制点与恢复路径。</p>
          </article>
          <div className="architecture-shift__bridge" aria-hidden="true">
            <span>主导体验方案／联合落地</span>
            <b>→</b>
          </div>
          <article>
            <p className="eyebrow">用户任务语义</p>
            <h3>按用户任务语义组织过程</h3>
            <div className="architecture-stack architecture-stack--semantic">
              <span>计划与阶段</span>
              <span>执行进度</span>
              <span>用户控制点</span>
              <span>子任务目标</span>
              <span>失败与恢复</span>
            </div>
            <p>内部事件仍被保留，但界面优先回答“现在到哪、是否需要我、失败后怎么办”。</p>
          </article>
        </div>
        <div className="harness-control-rules" aria-label="Agent Harness 的三条用户控制规则">
          <article>
            <span>01 / 系统推进</span>
            <h3>可忽略的过程可以聚合</h3>
            <p>读取、搜索和已完成动作按任务语义收纳，但保留任务仍在推进的主要反馈。</p>
          </article>
          <article>
            <span>02 / 用户介入</span>
            <h3>未解决的控制点必须出现</h3>
            <p>关键歧义、确认、失败和取消不能被静默折叠，用户应在当下看到下一步动作。</p>
          </article>
          <article>
            <span>03 / 局部恢复</span>
            <h3>子任务独立显示目标与状态</h3>
            <p>局部失败只影响对应任务；用户能够理解影响范围，并从可恢复动作继续创作。</p>
          </article>
        </div>
        <section className="harness-mechanism-context" aria-labelledby="harness-mechanism-title">
          <div>
            <p className="eyebrow">MECHANISM CONTEXT</p>
            <h3 id="harness-mechanism-title">代码／文档机制背景，不代表个人独占归因</h3>
          </div>
          <div className="harness-mechanism-context__cards">
            <article>
              <strong>计划有稳定阶段</strong>
              <p>用户看到当前阶段与下一步，不必从零散事件中猜测任务是否仍在推进。</p>
            </article>
            <article>
              <strong>失败只补失败子集</strong>
              <p>成功产物保留，失败集中到可恢复动作，避免长任务因局部异常整体重来。</p>
            </article>
            <article>
              <strong>修改只影响相关阶段</strong>
              <p>画布与资产变化成为后续对话上下文，让修改继续围绕已确认对象发生。</p>
            </article>
          </div>
        </section>
      </EvidenceSection>

      <EvidenceSection group={groups[1]} hideTitle hideMeta>
        <NarrativeLead section={project.sections[2]} />
        <div className="harness-detail-intro">
          <strong>规则明细</strong>
          <p>下面的状态原型与矩阵用于验证同一套规则在不同事件和阶段中是否成立。</p>
        </div>
        <div className="harness-anatomy">
          <div className="harness-anatomy__tabs" role="tablist">
            {states.map(([id, label]) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={state === id}
                className={state === id ? "is-active" : ""}
                onClick={() => setState(id)}
              >
                {label}
              </button>
            ))}
          </div>
          {states.map(([id, label, purpose, behavior]) =>
            state === id ? (
              <div className="harness-state" role="tabpanel" key={id}>
                <div className="harness-state__preview">
                  <span>{label}</span>
                  <div className={`state-visual state-visual--${id}`}>
                    <i />
                    <i />
                    <i />
                  </div>
                </div>
                <div>
                  <p className="eyebrow">用户任务语义</p>
                  <h3>{purpose}</h3>
                  <strong>{behavior}</strong>
                  <p>
                    组件形式可以变化，但这条体验语义不能被后续视觉重构或消息聚合破坏。
                  </p>
                </div>
              </div>
            ) : null,
          )}
        </div>

        <div className="matrix-wrap" tabIndex={0} role="region" aria-label="折叠与打断状态矩阵">
          <table className="state-matrix">
            <thead>
              <tr>
                <th>过程事件</th>
                <th>已完成</th>
                <th>进行中</th>
                <th>等待用户</th>
                <th>失败 / 取消</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th>Thinking / Read / Search</th>
                <td className="can-fold">可聚合</td>
                <td>保留进度</td>
                <td>—</td>
                <td>按失败处理</td>
              </tr>
              <tr>
                <th>Tool / Canvas</th>
                <td className="can-fold">按语义聚合</td>
                <td>显示主要动作</td>
                <td>—</td>
                <td className="must-break">打断</td>
              </tr>
              <tr>
                <th>Question / Confirm</th>
                <td>进入历史</td>
                <td>—</td>
                <td className="must-break">强制打断</td>
                <td className="must-break">保留状态</td>
              </tr>
              <tr>
                <th>SubAgent</th>
                <td className="can-fold">子任务分组</td>
                <td>显示目标与进度</td>
                <td>只影响对应组</td>
                <td className="must-break">可恢复动作</td>
              </tr>
            </tbody>
          </table>
        </div>
      </EvidenceSection>

      <section className="evidence-section">
        <NarrativeLead section={project.sections[3]} />
        <div className="boundary-note">
          <strong>上下文回流</strong>
          <p>画布与资产的变化以 diff 形式回流至每轮对话，让 Agent 感知当前创作对象、已完成修改和下一步上下文。</p>
        </div>
        <Flow
          steps={[
            ["CANVAS", "画布／资产发生变化"],
            ["DIFF", "变化被转译为上下文"],
            ["AGENT", "下一轮继续理解与执行"],
          ]}
        />
      </section>

      <EvidenceSection group={groups[2]} hideTitle hideMeta>
        <NarrativeLead section={project.sections[4]} />
        <Flow
          steps={[
            ["HARNESS", "产生可解释的任务行为"],
            ["SESSION", "保留完整创作轨迹"],
            ["EVAL", "用 Check 与 Evidence 复核问题"],
            ["DECIDE", "回到体验与版本判断"],
          ]}
        />
        <NarrativeLead section={project.sections[5]} />
      </EvidenceSection>
    </NarrativeShell>
  );
}

type Check = {
  severity: "严重" | "次要";
  name: string;
  description: string;
  claim: string;
  behavior: string;
  boundary: string;
};

const checkCatalog: { name: string; checks: Check[] }[] = [
  {
    name: "需求捕获与承接",
    checks: [
      ["严重", "核心目标理解错", "用户目标在承接阶段被替换。", "只替换主角服装，保留原镜头。", "Agent 新建图片任务，未进入视频编辑。", "目标对象被换掉即命中。"],
      ["严重", "让改 A 却改了 B", "修改对象或范围明显错误。", "只改第 3 镜头字幕。", "Agent 重新生成整段视频。", "修改对象明确且执行方向错误。"],
      ["次要", "漏掉明确约束", "时长、比例或风格要求未被承接。", "15 秒、横屏、不要配音。", "生成 10 秒并加入旁白。", "核心目标仍可能完成，但约束缺失。"],
      ["次要", "关键歧义没有澄清", "影响结果的关键选择被臆测。", "做成上一版那种感觉。", "未确认上一版指哪份产物。", "歧义不影响结果时不命中。"],
    ].map(toCheck),
  },
  {
    name: "工具与子任务执行",
    checks: [
      ["严重", "该用工具却只说不做", "需要生成或编辑，但只给文字说明。", "把这个视频裁成 9:16。", "结束前没有任何编辑工具调用。", "证据必须覆盖请求后到结束。"],
      ["严重", "工具失败后没有补救", "失败后没有重试、换路或解释。", "用户要求生成视频。", "生成返回错误，后续没有动作。", "工具失败不是错，不处理失败才是问题。"],
      ["次要", "工具或模型选错", "所选能力与任务不匹配。", "用户要求局部重绘。", "使用完整文生图并丢掉原图结构。", "需要证明选型与目标不匹配。"],
      ["次要", "调用参数丢约束", "理解到了要求但未传入工具。", "保持人物不变。", "调用参数缺少人物一致性约束。", "定位承接到执行之间的断层。"],
    ].map(toCheck),
  },
  {
    name: "多轮收敛与自我修正",
    checks: [
      ["严重", "多步任务半途中断", "展开执行后未完成也未解释。", "分镜、出图、成片三步任务。", "完成分镜后 Session 结束。", "多步任务完成边界必须明确。"],
      ["次要", "反复修改但没有更接近目标", "连续修改后问题原样存在。", "人物还是太小。", "两次新产物的人物占比未变化。", "用户主动改变目标导致返工不算。"],
      ["次要", "发现错误后没有自我修正", "错误暴露后仍沿用同一假设。", "工具提示不支持该比例。", "再次用相同参数重试。", "真正重试必须包含新策略。"],
      ["次要", "重复已经完成的劳动", "无意义重做成功步骤。", "字幕已经导出。", "再次生成相同字幕且未解释。", "重复必须无必要且无新增价值。"],
    ].map(toCheck),
  },
  {
    name: "意图达成",
    checks: [
      ["严重", "交付类型或用途不符", "最终交付不是用户需要的类型。", "15 秒宣传视频。", "最终只交付静态封面。", "看最终交付，不看动作是否成功。"],
      ["严重", "关键交付缺项", "多个结果中缺失关键项。", "需要视频、字幕文件和封面。", "最终只有视频与封面。", "必须核验完整产物集合。"],
      ["次要", "硬规格错误", "比例、时长、分辨率或格式不符。", "9:16、15 秒。", "最终文件是 16:9、10 秒。", "只核验规格，不评价审美。"],
      ["次要", "交付相近但偷换了目标", "看起来相关但不可用于目标场景。", "需要可继续编辑的分层文件。", "只交付不可编辑预览图。", "相关不等于达成。"],
    ].map(toCheck),
  },
  {
    name: "挫败与未解决风险",
    checks: [
      ["严重", "最后的不满没有被响应", "用户带着明显挫败离开。", "还是不对，人物根本没换。", "其后到结束没有 Agent 响应。", "末态决定问题是否被遗留。"],
      ["次要", "面对不满只有敷衍", "表达理解但没有实际补救。", "这版和上一版一样。", "只道歉，之后没有新动作。", "道歉不等于补救。"],
      ["次要", "明确诉求到结束都没处理", "新增诉求被遗留且未解释。", "同时给我无字幕版。", "最终只交付有字幕版本。", "检查范围必须到 Session 结束。"],
    ].map(toCheck),
  },
];

const dimensionDescriptions = [
  "有没有抓住用户真正要做的事与约束",
  "工具和子任务是否真的服务目标",
  "修改后是否越来越接近目标",
  "最终交付是否对得上用户意图",
  "结束时是否仍把问题留给用户",
];

function toCheck(values: string[]): Check {
  return {
    severity: values[0] as Check["severity"],
    name: values[1],
    description: values[2],
    claim: values[3],
    behavior: values[4],
    boundary: values[5],
  };
}

export function SessionEvalNarrative({ project }: { project: Project }) {
  const [dimension, setDimension] = useState(0);
  const [checkIndex, setCheckIndex] = useState(0);
  const groups = project.evidenceGroups;
  const workbenchViews: ScreenshotEvidenceView[] = [
    {
      id: "batch-overview",
      label: "批次总览",
      eyebrow: "01 / QUEUE",
      title: "从待评队列定位目标 Session",
      description: "MiniMax Hub 产研团队先在批次工作台中组合筛选、查看产物与过程分数，再进入需要复核的具体 Session。",
      src: "/evidence/session-eval-batch-overview.webp",
      alt: "Agent Eval 批次总览工作台：保存视图、搜索筛选、Session 队列和过程维度结果",
      width: 2878,
      height: 1622,
      focuses: [
        { id: "views", index: "01", title: "保存视图与筛选", label: "FILTER", description: "不同角色可以从同一批次中组合定位需要查看的 Session。", left: "4%", top: "21%", width: "92%", height: "12%" },
        { id: "queue", index: "02", title: "待评队列", label: "QUEUE", description: "队列行保留 Session、任务描述和资产缩略图，支持从候选进入详情。", left: "4%", top: "33%", width: "95%", height: "63%" },
        { id: "review", index: "04", title: "进入人工复核", label: "REVIEW", description: "从队列选择目标 Session 后进入详情，继续完成证据定位与人审校准。", left: "78%", top: "9%", width: "20%", height: "23%" },
      ],
      supportingAssets: [
        { src: "/evidence/eval工作台筛选filter.webp", title: "组合筛选展开", description: "筛选字段如何从 Session、产物和效率信号中组合。", width: 677, height: 611 },
        { src: "/evidence/生成产物查看.webp", title: "生成产物查看", description: "从队列中的素材缩略图进入完整产物查看。", width: 1440, height: 811 },
      ],
    },
    {
      id: "session-detail",
      label: "Session 详情",
      eyebrow: "02 / TRACE",
      title: "在同一 Session 中完成深度复核",
      description: "详情页把用户目标、完整轨迹、Rubric Check、证据定位和人工校准放回同一个创作过程。",
      src: "/evidence/session-eval-session-detail.webp",
      alt: "Agent Eval Session 详情工作台：完整对话轨迹、Rubric Check、Evidence 和人工校准",
      width: 2876,
      height: 1624,
      focuses: [
        { id: "goal", index: "01", title: "用户目标", label: "USER GOAL", description: "顶部请求定义创作目标与约束，评测从目标承接开始。", left: "23%", top: "29%", width: "49%", height: "12%" },
        { id: "trace", index: "02", title: "完整 Session 轨迹", label: "SESSION TRACE", description: "对话、工具调用、子代理、失败和产物保持在同一条创作过程中。", left: "5%", top: "40%", width: "68%", height: "57%" },
        { id: "rubric", index: "03", title: "Rubric Check", label: "CHECK CATALOG", description: "右侧把一个过程问题拆成可逐项判断的 Check；选中的 Check 要能在左侧 Session 找到对应 Evidence。", left: "75%", top: "11%", width: "23%", height: "54%" },
        { id: "evidence", index: "04", title: "Evidence 定位", label: "TRACE EVIDENCE", description: "扣分证据同时引用用户诉求与 Agent 行为，让判断依据回到原始轨迹。", left: "6%", top: "42%", width: "67%", height: "25%" },
        { id: "human", index: "05", title: "人工复核与校准", label: "HUMAN REVIEW", description: "评分说明、手工修正和下一条操作共同构成校准入口，机器结果不是最终结论。", left: "75%", top: "66%", width: "23%", height: "31%" },
      ],
      supportingAssets: [
        { src: "/evidence/对话产物筛选.webp", title: "对话与产物筛选", description: "在 Session 内区分输入素材与最终交付产物。", width: 964, height: 452 },
      ],
    },
  ];

  return (
    <NarrativeShell project={project}>
      <EvidenceSection group={groups[0]} hideTitle hideMeta>
        <NarrativeLead section={project.sections[0]} />
        <div className="eval-loop-diagram" aria-label="Agent Eval 评测闭环">
          <section>
            <span className="eval-loop-diagram__phase">01 / 流量进入</span>
            <div className="eval-loop-diagram__steps">
              <article><b>TRAFFIC</b><strong>日均 1 万+ 完整用户 Session</strong></article>
              <i aria-hidden="true">→</i>
              <article><b>SCREEN</b><strong>11 个信号初筛</strong></article>
              <i aria-hidden="true">→</i>
              <article><b>QUEUE</b><strong>约 500 条／天待评队列</strong></article>
            </div>
            <p>初筛只建立待评队列，不直接给出质量结论。</p>
          </section>
          <section>
            <span className="eval-loop-diagram__phase">02 / 深度评测</span>
            <div className="eval-loop-diagram__steps">
              <article><b>TRACE</b><strong>完整 Session</strong></article>
              <i aria-hidden="true">→</i>
              <article><b>RUBRIC</b><strong>5 个维度 · 19 条 Check</strong></article>
              <i aria-hidden="true">→</i>
              <article><b>EVIDENCE</b><strong>定位判断依据</strong></article>
              <i aria-hidden="true">→</i>
              <article><b>JUDGE</b><strong>逐项判断</strong></article>
              <i aria-hidden="true">→</i>
              <article><b>HUMAN</b><strong>复核与校准</strong></article>
            </div>
          </section>
          <section>
            <span className="eval-loop-diagram__phase">03 / 结果回流</span>
            <div className="eval-loop-diagram__steps">
              <article><b>RESULT</b><strong>按规则汇总已确认结果</strong></article>
              <i aria-hidden="true">→</i>
              <article><b>RETURN</b><strong>结构化标注回流 Benchmark</strong></article>
              <i aria-hidden="true">→</i>
              <article><b>ITERATE</b><strong>为后续 Agent 版本验证提供输入</strong></article>
            </div>
          </section>
        </div>
      </EvidenceSection>

      <EvidenceSection group={groups[1]} hideTitle hideMeta>
        <NarrativeLead section={project.sections[1]} />
        <Flow
          steps={[
            ["FILTER", "组合筛选"],
            ["REPLAY", "完整过程回放"],
            ["DOWNLOAD", "下载目标数据"],
            ["REVIEW", "人工复核／校准"],
          ]}
        />
        <ScreenshotEvidence views={workbenchViews} />
      </EvidenceSection>

      <EvidenceSection group={groups[2]} hideTitle hideMeta>
        <NarrativeLead section={project.sections[2]} />
        <div className="check-explorer">
          <div className="check-explorer__intro">
            <div>
              <span>Rubric 设计目标</span>
              <strong>用户意图被稳定兑现</strong>
            </div>
            <p>
              不是只看最后一句回答或产物好不好看，而是把目标承接、工具执行、多轮收敛与最终交付拆成可核验的故障信号。
            </p>
            <div className="check-explorer__chain" aria-label="Rubric 判断链">
              <span>用户主张</span><i aria-hidden="true">→</i>
              <span>故障 Check</span><i aria-hidden="true">→</i>
              <span>成对 Evidence</span><i aria-hidden="true">→</i>
              <span>Judge 命中／N/A</span>
            </div>
          </div>
          <div className="check-dimensions" role="tablist" aria-label="评测维度">
            {checkCatalog.map((item, index) => (
              <button
                type="button"
                role="tab"
                aria-selected={dimension === index}
                className={dimension === index ? "is-active" : ""}
                onClick={() => {
                  setDimension(index);
                  setCheckIndex(0);
                }}
                key={item.name}
              >
                <span>0{index + 1}</span>
                <strong>{item.name}</strong>
                <small>{item.checks.length} checks · {dimensionDescriptions[index]}</small>
              </button>
            ))}
          </div>
          <div className="check-list">
            {checkCatalog[dimension].checks.map((item, index) => (
              <button
                type="button"
                className={checkIndex === index ? "is-active" : ""}
                onClick={() => setCheckIndex(index)}
                key={item.name}
              >
                <span className={`severity severity--${item.severity}`}>
                  {item.severity}
                </span>
                <strong>{item.name}</strong>
                <small>{item.description}</small>
              </button>
            ))}
            <div className="check-detail">
              <span className="check-detail__eyebrow">当前 Check · 如何判断</span>
              <h3>{checkCatalog[dimension].checks[checkIndex].name}</h3>
              <p>{checkCatalog[dimension].checks[checkIndex].description}</p>
              <div className="check-detail__anchors">
                <article>
                  <b>用户主张</b>
                  <p>{checkCatalog[dimension].checks[checkIndex].claim}</p>
                </article>
                <article>
                  <b>Agent 行为／交付</b>
                  <p>{checkCatalog[dimension].checks[checkIndex].behavior}</p>
                </article>
              </div>
              <div className="check-detail__boundary">
                <b>判定边界</b>
                <p>{checkCatalog[dimension].checks[checkIndex].boundary}</p>
              </div>
            </div>
          </div>
        </div>
      </EvidenceSection>

      <section className="evidence-section evidence-section--result" id="evidence-result">
        <NarrativeLead section={project.sections[3]} />
      </section>
    </NarrativeShell>
  );
}

function NarrativeLead({
  section,
  before,
}: {
  section: Project["sections"][number];
  before?: React.ReactNode;
}) {
  return (
    <header className="unified-narrative__lead" id={section.title.slice(0, 2)}>
      <h2>{section.title}</h2>
      {before}
      {section.body.map((paragraph) => (
        <p key={paragraph}>{renderNarrativeText(paragraph)}</p>
      ))}
    </header>
  );
}

function renderNarrativeText(text: string) {
  const productName = "MiniMax Hub";
  return text.split(productName).map((part, index, parts) => (
    <span key={`${part}-${index}`}>
      {part}
      {index < parts.length - 1 && (
        <a href="https://hub.minimaxi.com/" target="_blank" rel="noreferrer">
          {productName}
        </a>
      )}
    </span>
  ));
}

function ProjectCollaborationLayers() {
  const layers = [
    ["01", "项目规则", "CLAUDE.md / AGENTS.md 定义边界"],
    ["02", "Skill", "把任务变成可执行工作流"],
    ["03", "Agent", "按角色分解和推进任务"],
    ["04", "MCP Tool", "执行文件、画布与服务动作"],
    ["05", "Harness", "串联步骤、验证结果并处理失败"],
  ];

  return (
    <section className="collaboration-layers" aria-labelledby="collaboration-layers-title">
      <div className="collaboration-layers__intro">
        <span>PROJECT-LEVEL AI COLLABORATION</span>
        <h2 id="collaboration-layers-title">不是工具清单，而是一条可验证的协作链</h2>
        <p>
          对应简历中的项目级 AI 协作体系：规则、Skill、Agent、MCP Tool 与 Harness 共同把产品判断带入实现、测试和 Review。
        </p>
      </div>
      <div className="collaboration-layers__grid">
        {layers.map(([index, title, description]) => (
          <article key={title}>
            <span>{index}</span>
            <h3>{title}</h3>
            <p>{description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function PrototypeCaseShowcase() {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  const cases = [
    ["Chat Message redesign", "把复杂消息流重组为用户可理解的执行过程。", `${basePath}/evidence/ai-native/cases/chat-message-redesign.html`],
    ["Mode Selector v2", "在既有组件和 Design-spec 约束下比较交互范式。", `${basePath}/evidence/ai-native/cases/mode-selector-v2.html`],
    ["Mention Popover redesign", "验证多组件联动与上下文入口是否成立。", `${basePath}/evidence/ai-native/cases/mention-popover-redesign.html`],
  ];

  return (
    <section className="prototype-case-showcase" aria-label="真实 prototype case">
      <div className="prototype-case-showcase__grid">
        {cases.map(([title, description, src]) => (
          <article key={src}>
            <p>{description}</p>
            <iframe title={title} src={src} loading="lazy" />
          </article>
        ))}
      </div>
    </section>
  );
}

export function MultimodalNarrative({ project }: { project: Project }) {
  const groups = project.evidenceGroups;
  const capabilities = [
    ["图像生成", "文生图、参考图、角色与场景设定", "生成"],
    ["视频生成", "文生视频、图生视频、镜头延展", "生成"],
    ["视频增强", "超分、补帧、画质恢复", "增强"],
    ["局部编辑", "涂抹重绘、对象替换、区域控制", "编辑"],
    ["叙事编排", "智能分镜、镜头规划、资产组合", "编排"],
    ["资产编排", "引用素材、组合结果、继续创作", "工作区"],
  ];

  const evidenceImage = (src: string, alt: string, caption: string, width: number, height: number) => (
    <figure className="multimodal-evidence-image">
      <Image src={src} alt={alt} width={width} height={height} sizes="(max-width: 760px) 100vw, 78vw" unoptimized />
      <figcaption>{caption}</figcaption>
    </figure>
  );

  return (
    <NarrativeShell project={project}>
      <EvidenceSection group={groups[0]} hideTitle hideMeta>
        <NarrativeLead section={project.sections[0]} />
        <EvidenceGallery group={groups[0]} layout="feature" />
        <NarrativeLead section={project.sections[1]} />
        <div className="annotation-strip">
          <div>
            <span>MODEL</span>
            <strong>底层能力</strong>
            <p>图像、视频、增强和编辑模型提供不同输入输出能力。</p>
          </div>
          <div>
            <span>HARNESS</span>
            <strong>任务编排</strong>
            <p>Agent 决定调用什么能力，并把资产、约束和结果连成一条任务链。</p>
          </div>
          <div>
            <span>WORKFLOW</span>
            <strong>连续创作</strong>
            <p>生成结果进入选择、编辑与资产编排，而不是一次性下载终点。</p>
          </div>
        </div>
        <div className="project-scope-note">
          <strong>证据来源与项目边界</strong>
          <p>海螺 AI 的截图证明模型接入与创作工具产品化；MiniMax Hub 的 Canvas 截图证明资产如何进入后续创作。两类证据共同解释“连续创作”的产品判断，不代表同一产品交付。</p>
        </div>
      </EvidenceSection>

      <EvidenceSection group={groups[1]} hideTitle hideMeta>
        <NarrativeLead
          section={project.sections[2]}
          before={evidenceImage(
            "/evidence/multimodal-hailuo-tools.webp",
            "海螺 AI 创作工具首页",
            "海螺 AI｜多宫格分镜、全视角工坊、光影工作室、海螺 Agent、创作视频、创作图片、创作语音与创作音乐。",
            2880,
            1628,
          )}
        />
        <div className="decision-compare">
          <article className="decision-compare__rejected">
            <span>否决路径</span>
            <h3>{project.decisionComparisons[0].rejected}</h3>
          </article>
          <div className="decision-compare__arrow" aria-hidden="true">→</div>
          <article className="decision-compare__chosen">
            <span>最终判断</span>
            <h3>{project.decisionComparisons[0].chosen}</h3>
            <p>{project.decisionComparisons[0].reason}</p>
          </article>
        </div>
        <NarrativeLead section={project.sections[3]} />
        <Flow
          density="compact"
          steps={[
            ["01", "生成候选"],
            ["02", "选择与比较"],
            ["03", "局部编辑"],
            ["04", "资产引用"],
            ["05", "Agent 继续任务"],
            ["06", "交付 / 再编辑"],
          ]}
        />
        <EvidenceGallery group={groups[1]} density="compact" />
      </EvidenceSection>

      <EvidenceSection group={groups[2]} hideTitle hideMeta>
        <NarrativeLead
          section={project.sections[4]}
          before={evidenceImage(
            "/evidence/multimodal-hub-canvas.webp",
            "MiniMax Hub Canvas 与创作协作界面",
            "MiniMax Hub｜Canvas 中的创作指南、资产节点、预设生成与对话协作。",
            2880,
            1864,
          )}
        />
        <EvidenceGallery group={groups[2]} />
        <div className="capability-matrix">
          {capabilities.map(([title, description, type]) => (
            <article key={title}>
              <span>{type}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
        <NarrativeLead section={project.sections[5]} />
        <div className="boundary-note">
          <strong>共同验收标准</strong>
          <p>同时检查输入有效性、生成反馈、继续编辑、结果可复用，以及不同模型能力是否真正服务于当前创作目标。</p>
        </div>
      </EvidenceSection>
    </NarrativeShell>
  );
}

export function AiNativeNarrative({ project }: { project: Project }) {
  const groups = project.evidenceGroups;
  const [task, setTask] = useState(0);
  const [deliveryStep, setDeliveryStep] = useState(0);
  const [toolStage, setToolStage] = useState(0);
  const [architectureLayer, setArchitectureLayer] = useState(0);
  const deliverySteps = [
    {
      index: "01",
      title: "需求证据",
      summary: "从用户、数据与业务信号建立问题事实。",
      input: "一句模糊想法、反馈、行为数据或问题截图",
      agent: "聚合证据、标注矛盾、形成待澄清问题",
      decision: "这个问题是否值得进入产品流程",
      output: "问题陈述与证据包",
      gate: "证据足以支持继续澄清",
    },
    {
      index: "02",
      title: "产品澄清",
      summary: "把模糊想法收敛为目标、范式与范围。",
      input: "问题陈述与未决问题",
      agent: "批量追问、挑战隐含假设、整理备选范式",
      decision: "选择产品范式与成功标准",
      output: "结构化需求记录",
      gate: "关键歧义被 PM 拍板",
    },
    {
      index: "03",
      title: "产品合同",
      summary: "让设计、工程和 Agent 对“什么算完成”达成一致。",
      input: "结构化需求、边界与决策依据",
      agent: "生成状态、交互、数据与验收草案",
      decision: "确认本期范围与不可突破的边界",
      output: "PRD / 产品合同",
      gate: "工程可以无歧义地消费",
    },
    {
      index: "04",
      title: "隔离验证",
      summary: "用最小可运行路径验证产品判断。",
      input: "产品合同与现有设计/代码约束",
      agent: "按任务类型生成原型、fixture 或隔离实现",
      decision: "交互范式是否成立，是否值得工程化",
      output: "可运行原型与验证记录",
      gate: "关键路径和边界状态通过验证",
    },
    {
      index: "05",
      title: "Review / Test",
      summary: "把风险、回归与验收条件显式化。",
      input: "实现差异、测试结果与产品合同",
      agent: "检查偏离、生成风险清单、运行回归",
      decision: "风险是否可接受，是否需要退回修改",
      output: "验收结论与阻塞项",
      gate: "产品与工程共同确认可交付",
    },
    {
      index: "06",
      title: "发布与回写",
      summary: "人工守住发布闸门，并把结果写回事实源。",
      input: "通过验收的变更与回滚方案",
      agent: "整理发布检查、变更摘要和回写内容",
      decision: "发布时机、最终合入与异常回滚",
      output: "发布结果与持续迭代上下文",
      gate: "人工发布决策完成",
    },
  ];
  const prioritizedDeliverySteps = deliverySteps;
  const toolStages = [
    {
      name: "需求澄清",
      tools: [
        ["证据聚合", "整理反馈、数据和业务信号"],
        ["批量追问", "一次提出高密度关键问题"],
        ["假设挑战", "发现未被说明的范围与替代方案"],
      ],
    },
    {
      name: "产品合同",
      tools: [
        ["状态定义", "列出正常、等待、失败与恢复状态"],
        ["验收生成", "把产品判断转为可验证条件"],
        ["命名校验", "减少设计、工程和算法之间的语义损耗"],
      ],
    },
    {
      name: "隔离验证",
      tools: [
        ["并排原型", "方向未定时比较不同范式"],
        ["受约束实现", "方向明确后只修改允许范围"],
        ["Fixture 构造", "复现 streaming、失败和边界状态"],
      ],
    },
    {
      name: "Review / Test",
      tools: [
        ["风险分级", "区分安全、需检查与阻塞变更"],
        ["回归验证", "检查既有路径是否被破坏"],
        ["人工闸门", "产品与工程共同做最终判断"],
      ],
    },
    {
      name: "交付回写",
      tools: [
        ["发布检查", "确认依赖、回滚和观测条件"],
        ["结果回写", "把上线状态与变化同步到事实源"],
        ["下一轮输入", "将反馈与遗留问题转成新证据"],
      ],
    },
  ];
  const architectureLayers = [
    ["入口层", "自然语言、用户反馈、数据、截图与已有文档", "把零散触点转成可追踪输入。"],
    ["编排层", "任务分类、上下文管理、多 Agent 协作", "决定先澄清、先验证还是直接修复。"],
    ["工作单元层", "需求澄清、产品合同、原型、Review 与回写", "每个单元有明确输入、输出和反甜点区。"],
    ["工具与事实层", "文档、设计系统、代码、测试与版本事实", "所有 Agent 共用同一事实源，不靠口头转述。"],
  ];
  const tasks = [
    ["探索", "方向未拍板", "并排原型验证", "PM 选择范式后再进入实现"],
    ["UI 执行", "方向已明确", "受约束修改现有组件", "不得改变数据协议和默认行为"],
    ["新功能", "需要业务与 UI 协同", "最小可运行路径 + 测试", "产品与工程共同确认边界"],
    ["Bug 修复", "已有行为异常", "复现 → 根因 → 最小修改", "避免借修复扩大功能范围"],
  ];

  return (
    <NarrativeShell project={project}>
      <section className="evidence-section">
        <NarrativeLead section={project.sections[0]} />
        <div className="boundary-note">
          <strong>任务边界</strong>
          <p>目标不是让 Agent 替代产品与工程决策，而是缩短产品判断到可运行验证的距离。</p>
        </div>
      </section>

      <EvidenceSection group={groups[1]} hideTitle hideMeta>
        <NarrativeLead section={project.sections[1]} />
        <div className="context-bus">
          <div className="context-bus__center">
            <span>SHARED CONTEXT</span>
            <strong>同一份产品判断</strong>
            <small>目标 · 范围 · 状态 · 风险 · 验收</small>
          </div>
          {[
            ["需求证据", "为什么要做"],
            ["PRD / 合同", "什么算完成"],
            ["可运行原型", "交互是否成立"],
            ["测试 / Review", "边界是否守住"],
          ].map(([title, description], index) => (
            <article className={`context-node context-node--${index + 1}`} key={title}>
              <span>0{index + 1}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
        <div className="artifact-triptych">
          <article>
            <span>INPUT</span>
            <h3>原始问题</h3>
            <p>“长任务执行过程太碎，用户不知道 Agent 还在做什么。”</p>
          </article>
          <article>
            <span>PROTOTYPE</span>
            <h3>可运行验证</h3>
            <p>构造 streaming、工具重复、确认和失败状态，验证聚合与打断规则。</p>
          </article>
          <article>
            <span>CONTRACT</span>
            <h3>工程验收</h3>
            <p>主回复开始、未解决控制点、历史回放与恢复状态成为明确验收条件。</p>
          </article>
        </div>
      </EvidenceSection>

      <EvidenceSection group={groups[2]} hideTitle hideMeta>
        <NarrativeLead section={project.sections[2]} />
        <div className="decision-compare">
          <article className="decision-compare__rejected">
            <span>否决路径</span>
            <h3>{project.decisionComparisons[0].rejected}</h3>
          </article>
          <div className="decision-compare__arrow" aria-hidden="true">→</div>
          <article className="decision-compare__chosen">
            <span>最终判断</span>
            <h3>{project.decisionComparisons[0].chosen}</h3>
            <p>{project.decisionComparisons[0].reason}</p>
          </article>
        </div>
        <div className="decision-gates" aria-label="不可自动化的三个决策闸门">
          {[
            ["01", "产品范式", "方向未拍板时，Agent 只能提供证据和备选方案。"],
            ["02", "需求边界", "范围、成功标准与风险由产品和工程共同确认。"],
            ["03", "发布与回滚", "Agent 可准备检查，但不能替代最终发布决定。"],
          ].map(([index, title, description]) => (
            <article key={index}>
              <span>{index}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
        <div className="task-router">
          <div role="tablist" aria-label="Agent 任务路由">
            {tasks.map(([name], index) => (
              <button
                type="button"
                role="tab"
                aria-selected={task === index}
                className={task === index ? "is-active" : ""}
                onClick={() => setTask(index)}
                key={name}
              >
                {name}
              </button>
            ))}
          </div>
          <article role="tabpanel">
            <p className="eyebrow">TASK ROUTING</p>
            <h3>{tasks[task][0]}</h3>
            <dl>
              <div><dt>输入状态</dt><dd>{tasks[task][1]}</dd></div>
              <div><dt>验证方式</dt><dd>{tasks[task][2]}</dd></div>
              <div><dt>关键护栏</dt><dd>{tasks[task][3]}</dd></div>
            </dl>
          </article>
        </div>
      </EvidenceSection>

      <EvidenceSection group={groups[0]} hideTitle hideMeta>
        <NarrativeLead section={project.sections[3]} />
        <PrototypeCaseShowcase />
        <div className="delivery-browser">
          <div className="delivery-browser__steps" role="tablist" aria-label="AI-Native 六步交付流程">
            {prioritizedDeliverySteps.map((step, index) => (
              <button
                key={step.index}
                type="button"
                role="tab"
                aria-selected={deliveryStep === index}
                className={deliveryStep === index ? "is-active" : ""}
                onClick={() => setDeliveryStep(index)}
              >
                <span>{step.index}</span>
                <strong>{step.title}</strong>
                <small>{step.summary}</small>
              </button>
            ))}
          </div>
          <article className="delivery-browser__detail" role="tabpanel" aria-live="polite">
            <p className="eyebrow">STEP {prioritizedDeliverySteps[deliveryStep].index}</p>
            <h3>{prioritizedDeliverySteps[deliveryStep].title}</h3>
            <p>{prioritizedDeliverySteps[deliveryStep].summary}</p>
            <dl>
              <div><dt>输入</dt><dd>{prioritizedDeliverySteps[deliveryStep].input}</dd></div>
              <div><dt>Agent 加速</dt><dd>{prioritizedDeliverySteps[deliveryStep].agent}</dd></div>
              <div className="is-decision"><dt>人工决策</dt><dd>{prioritizedDeliverySteps[deliveryStep].decision}</dd></div>
              <div><dt>输出</dt><dd>{prioritizedDeliverySteps[deliveryStep].output}</dd></div>
              <div><dt>进入下一步</dt><dd>{prioritizedDeliverySteps[deliveryStep].gate}</dd></div>
            </dl>
          </article>
        </div>
        <div className="boundary-note">
          <strong>纠偏后的核心表达</strong>
          <p>
            Agent 可以加速证据整理、原型和测试，但不会自行决定产品范式，也不会绕过人工 Review
            直接推向生产。
          </p>
        </div>
      </EvidenceSection>

      <EvidenceSection group={groups[1]} hideTitle hideMeta id="evidence-collaboration-layers">
        <NarrativeLead section={project.sections[4]} />
        <ProjectCollaborationLayers />
        <div className="toolbox-browser">
          <div className="toolbox-browser__tabs" role="tablist" aria-label="AI-Native 能力工具箱">
            {toolStages.map((stage, index) => (
              <button
                key={stage.name}
                type="button"
                role="tab"
                aria-selected={toolStage === index}
                className={toolStage === index ? "is-active" : ""}
                onClick={() => setToolStage(index)}
              >
                {stage.name}
              </button>
            ))}
          </div>
          <div className="toolbox-browser__cards" role="tabpanel">
            {toolStages[toolStage].tools.map(([name, description]) => (
              <article key={name}>
                <span>CAPABILITY</span>
                <h3>{name}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
        <div className="architecture-browser">
          <div className="architecture-browser__layers" role="tablist" aria-label="AI-Native 四层架构">
            {architectureLayers.map(([name], index) => (
              <button
                key={name}
                type="button"
                role="tab"
                aria-selected={architectureLayer === index}
                className={architectureLayer === index ? "is-active" : ""}
                onClick={() => setArchitectureLayer(index)}
              >
                <span>L{index + 1}</span>
                {name}
              </button>
            ))}
          </div>
          <article role="tabpanel" aria-live="polite">
            <p className="eyebrow">ARCHITECTURE L{architectureLayer + 1}</p>
            <h3>{architectureLayers[architectureLayer][0]}</h3>
            <strong>{architectureLayers[architectureLayer][1]}</strong>
            <p>{architectureLayers[architectureLayer][2]}</p>
          </article>
        </div>
      </EvidenceSection>

      <EvidenceSection group={groups[3]} hideTitle hideMeta>
        <NarrativeLead section={project.sections[5]} />
        <div className="external-proof">
          <div>
            <span>INPUT</span>
            <p>一句话、截图与真实仓库约束</p>
          </div>
          <div>
            <span>COMPARE</span>
            <p>并排原型与关键取舍</p>
          </div>
          <div>
            <span>GATE</span>
            <p>Review、测试与人工发布</p>
          </div>
        </div>
      </EvidenceSection>
    </NarrativeShell>
  );
}

function Flow({ steps, density = "default" }: { steps: string[][]; density?: "default" | "compact" }) {
  return (
    <div className={`evidence-flow evidence-flow--${density}`}>
      {steps.map(([label, text], index) => (
        <div className="evidence-flow__step" key={`${label}-${text}`}>
          <article>
            <span>{label}</span>
            <strong>{text}</strong>
          </article>
          {index < steps.length - 1 && <b aria-hidden="true">→</b>}
        </div>
      ))}
    </div>
  );
}
