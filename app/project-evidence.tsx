"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { aiNativeDeliveryModel, type EvidenceGroup, type Project, type ProjectStatus } from "./content";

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
  layout?: "compare" | "feature" | "timeline";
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

  const renderFigure = (asset: NonNullable<EvidenceGroup["assets"]>[number], index: number) => (
    <figure key={asset.src}>
      <button
        type="button"
        onClick={() => setActive(index)}
        aria-label={`放大查看：${asset.caption}`}
      >
        <Image
          src={asset.src}
          alt={asset.alt}
          width={asset.width}
          height={asset.height}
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
  );

  const timelinePhases = [
    { id: "initial", title: "最初暴露", description: "工具参数、思考和系统执行状态直接进入用户视野。" },
    { id: "intermediate", title: "中间调优", description: "过程已经开始收敛，任务语义仍在继续调整。" },
    { id: "current", title: "最新调整", description: "过程按任务语义聚合，主回复保持连续。" },
  ] as const;

  const renderPhase = (phase: (typeof timelinePhases)[number]) => {
    const assets = group.assets?.filter((asset) => asset.phase === phase.id) ?? [];
    return (
      <section className={`evidence-gallery__phase evidence-gallery__phase--${phase.id}`} key={phase.id}>
        <header className="evidence-gallery__phase-header">
          <div>
            <p className="eyebrow">{phase.id.toUpperCase()}</p>
            <h3>{phase.title}</h3>
          </div>
          <p>{phase.description}</p>
        </header>
        <div className="evidence-gallery__phase-assets">
          {assets.map((asset) => renderFigure(asset, group.assets?.indexOf(asset) ?? 0))}
        </div>
      </section>
    );
  };

  return (
    <>
      {layout === "timeline" ? (
        <div className={`evidence-gallery evidence-gallery--timeline evidence-gallery--${density}`}>
          {renderPhase(timelinePhases[0])}
          <div className="evidence-gallery__phase-pair">
            {renderPhase(timelinePhases[1])}
            {renderPhase(timelinePhases[2])}
          </div>
        </div>
      ) : (
        <div className={`evidence-gallery evidence-gallery--${layout} evidence-gallery--${density}`}>
          {group.assets.map((asset, index) => renderFigure(asset, index))}
        </div>
      )}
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
            width={group.assets[active].width}
            height={group.assets[active].height}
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
        <EvidenceGallery group={groups[0]} layout="timeline" />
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

      <EvidenceSection group={groups[1]} hideTitle hideMeta id="evidence-decision">
        <NarrativeLead section={project.sections[1]} />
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
      </EvidenceSection>

      <EvidenceSection group={groups[1]} hideTitle hideMeta id="evidence-architecture">
        <NarrativeLead section={project.sections[2]} />
        <div className="architecture-shift" aria-label="Agent Harness 从 V1 单一 media-agent 到 V2 四角色执行链">
          <article>
            <p className="eyebrow">V1 / SINGLE MEDIA-AGENT</p>
            <h3>一个角色集中组织执行</h3>
            <div className="architecture-stack">
              <span>意图理解</span>
              <span>路径选择</span>
              <span>计划组织</span>
              <span>工具协调</span>
              <span>结果交付</span>
            </div>
            <p>执行组织集中在单一 media-agent 中，状态、计划和恢复边界容易依赖上下文维持。</p>
          </article>
          <div className="architecture-shift__bridge" aria-hidden="true">
            <span>职责拆分／状态外显</span>
            <b>→</b>
          </div>
          <article>
            <p className="eyebrow">V2 / RESPONSIBILITY CHAIN</p>
            <h3>四个角色共同推进任务</h3>
            <div className="architecture-stack architecture-stack--semantic">
              <span>media-agent / 意图与交付</span>
              <span>router / 最小路由</span>
              <span>planner / 有状态计划</span>
              <span>executor / work item</span>
              <span>状态、结果与恢复</span>
            </div>
            <p>planner 维护 Stage Execution Plan，executor 返回结果与失败项，任务因此可以被修改、恢复和局部推进。</p>
          </article>
        </div>
        <section className="harness-mechanism-context" aria-labelledby="harness-mechanism-title">
          <div>
            <p className="eyebrow">EXECUTION FRAMEWORK</p>
            <h3 id="harness-mechanism-title">计划、状态和局部恢复如何连在一起</h3>
          </div>
          <div className="harness-mechanism-context__cards">
            <article>
              <strong>Stage Execution Plan</strong>
              <p>阶段、依赖和产物清单成为有状态的执行骨架，进度不再藏在 Prompt 和上下文里。</p>
            </article>
            <article>
              <strong>task id + delta</strong>
              <p>用户修改需求时找回原计划，只 patch 受影响阶段，已完成部分不重复执行。</p>
            </article>
            <article>
              <strong>item-level retry</strong>
              <p>只重试失败 work item，保留成功产物；防空转、限重试和上下文管理共同支撑恢复。</p>
            </article>
          </div>
        </section>
        <ScreenshotEvidence views={humanInLoopViews} />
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
      </EvidenceSection>

      <EvidenceSection group={groups[1]} hideTitle hideMeta id="evidence-state-controls">
        <NarrativeLead section={project.sections[3]} />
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
        <NarrativeLead section={project.sections[4]} />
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
        <NarrativeLead section={project.sections[5]} />
        <Flow
          steps={[
            ["HARNESS", "产生可解释的任务行为"],
            ["SESSION", "保留完整创作轨迹"],
            ["EVAL", "用 Check 与 Evidence 复核问题"],
            ["DECIDE", "回到体验与版本判断"],
          ]}
        />
        <NarrativeLead section={project.sections[6]} />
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
        <section className="check-explorer" aria-label="Rubric 设计画布">
          <div className="check-explorer__intro">
            <div>
              <span>Rubric 设计目标</span>
              <strong>评测意图兑现的全过程</strong>
            </div>
            <p>
              用户目标会穿过素材与上下文、Agent 编排、工具与子任务、多轮修改和最终交付；过程 Rubric 让每一步都能被回看、判断与复核。
            </p>
          </div>
          <div className="check-explorer__journey" aria-label="用户意图到最终交付的创作过程">
            <span><b>01 / INTENT</b>用户目标与约束</span>
            <i aria-hidden="true">→</i>
            <span><b>02 / HARNESS</b>Agent 编排与执行</span>
            <i aria-hidden="true">→</i>
            <span><b>03 / ITERATION</b>多轮修改与失败处理</span>
            <i aria-hidden="true">→</i>
            <span><b>04 / DELIVERY</b>交付与遗留风险</span>
          </div>
          <div className="check-explorer__decision" aria-label="为什么使用过程 Rubric">
            <div>
              <span>为什么不只看最终产物或总分？</span>
              <p>一次结果看似成立，仍无法说明用户意图和关键约束是否被稳定承接。</p>
            </div>
            <div className="check-explorer__decision-paths">
              <article>
                <b>一次总分</b>
                <p>只能知道表现高低，难以定位问题、稳定归因或指导修复。</p>
              </article>
              <i aria-hidden="true">→</i>
              <article>
                <b>逐 Check + Evidence</b>
                <p>回到原始 Session，判断哪一轮、哪次执行或哪项交付没有兑现目标。</p>
              </article>
            </div>
          </div>
          <p className="check-explorer__reference">行业参照：多步工具型 Agent 通常同时关注任务轨迹、工具执行与可验证结果；MiniMax Hub 的维度、Check 与证据规则来自实际评测体系。</p>
          <div className="check-explorer__chain" aria-label="Rubric 判断链">
            <span>用户主张</span><i aria-hidden="true">→</i>
            <span>故障 Check</span><i aria-hidden="true">→</i>
            <span>成对 Evidence</span><i aria-hidden="true">→</i>
            <span>Judge 命中／N/A</span>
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
        </section>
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
  return (
    <section className="collaboration-layers" aria-labelledby="collaboration-layers-title">
      <div className="collaboration-layers__intro">
        <span>PROJECT-LEVEL AI COLLABORATION</span>
        <h2 id="collaboration-layers-title">从仓库规则到可验证执行</h2>
        <p>
          视觉合同位于项目规则与任务工作流之间：它既约束产出长什么样，也约束 UI 修改不能越过哪些功能和数据边界。
        </p>
      </div>
      <div className="collaboration-layers__grid">
        {aiNativeDeliveryModel.collaborationLayers.map((layer) => (
          <article key={layer.title}>
            <span>{layer.label}</span>
            <h3>{layer.title}</h3>
            <p>{layer.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function PrototypeCaseShowcase() {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

  return (
    <section className="prototype-case-showcase" aria-label="真实 prototype case">
      <div className="prototype-case-showcase__grid">
        {aiNativeDeliveryModel.prototypeCases.map((prototypeCase) => (
          <article key={prototypeCase.src}>
            <p>{prototypeCase.description}</p>
            <iframe title={prototypeCase.title} src={`${basePath}${prototypeCase.src}`} loading="lazy" />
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
  const [activeTrack, setActiveTrack] = useState(0);
  const [activeConstraint, setActiveConstraint] = useState(0);
  const track = aiNativeDeliveryModel.tracks[activeTrack];
  const constraint = aiNativeDeliveryModel.constraints[activeConstraint];

  return (
    <NarrativeShell project={project}>
      <section className="evidence-section">
        <NarrativeLead section={project.sections[0]} />
        <div className="ai-cost-chain" aria-label="方向未定时直接进入工程的成本链">
          {aiNativeDeliveryModel.costItems.map((item) => (
            <article key={item.label}>
              <span>{item.label}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
        <div className="boundary-note">
          <strong>产品判断</strong>
          <p>效率不等于更快地产生代码，而是让不确定性在成本最低的阶段被暴露和拍板。</p>
        </div>
      </section>

      <EvidenceSection group={groups[0]} hideTitle hideMeta>
        <NarrativeLead section={project.sections[1]} />
        <div className="ai-shared-contract">
          <span>SHARED PRODUCT &amp; VISUAL CONTRACT</span>
          <h3>产品目标 · 真实组件 · 仓库上下文 · 视觉约束</h3>
          <p>两条路径都从事实和约束出发；区别只在于当前更需要比较方向，还是进入受约束的真实实现。</p>
        </div>
        <div className="ai-track-browser">
          <div className="ai-track-browser__tabs" role="tablist" aria-label="两条并行提效路径">
            {aiNativeDeliveryModel.tracks.map((item, index) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={activeTrack === index}
                aria-controls="ai-track-detail"
                className={activeTrack === index ? "is-active" : ""}
                onClick={() => setActiveTrack(index)}
              >
                <span>{item.label}</span>
                <strong>{item.id === "prototype" ? "方向不确定" : "方向已明确"}</strong>
                <small>{item.title}</small>
              </button>
            ))}
          </div>
          <article id="ai-track-detail" className="ai-track-browser__detail" role="tabpanel" aria-live="polite">
            <p className="eyebrow">{track.label}</p>
            <h3>{track.title}</h3>
            <p>{track.summary}</p>
            <div className="ai-track-browser__steps">
              {track.steps.map((step) => (
                <article key={step.label}>
                  <span>{step.label}</span>
                  <strong>{step.title}</strong>
                </article>
              ))}
            </div>
            <div className="ai-track-browser__value">
              <strong>核心价值</strong>
              <p>{track.value}</p>
            </div>
          </article>
        </div>
        <p className="ai-track-browser__handoff">
          轻量连接：当某个原型方向被确认且需要正式工程化时，它可以成为路线 B 的明确输入；但两条路径并不构成所有任务必须遵循的固定先后顺序。
        </p>
      </EvidenceSection>

      <EvidenceSection group={groups[1]} hideTitle hideMeta>
        <NarrativeLead section={project.sections[2]} />
        <PrototypeCaseShowcase />
        <div className="boundary-note">
          <strong>原型职责</strong>
          <p>用可运行对比推进产品拍板；不把探索原型伪装成已经进入正式工程或上线的功能。</p>
        </div>
      </EvidenceSection>

      <EvidenceSection group={groups[2]} hideTitle hideMeta id="evidence-collaboration-layers">
        <NarrativeLead section={project.sections[3]} />
        <ProjectCollaborationLayers />
        <div className="ai-constraint-browser">
          <div className="ai-constraint-browser__tabs" role="tablist" aria-label="四类可执行视觉约束">
            {aiNativeDeliveryModel.constraints.map((item, index) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={activeConstraint === index}
                aria-controls="ai-constraint-detail"
                className={activeConstraint === index ? "is-active" : ""}
                onClick={() => setActiveConstraint(index)}
              >
                {item.title}
              </button>
            ))}
          </div>
          <article id="ai-constraint-detail" className="ai-constraint-browser__detail" role="tabpanel" aria-live="polite">
            <header>
              <p className="eyebrow">{constraint.label}</p>
              <h3>{constraint.title}</h3>
            </header>
            <dl>
              <div><dt>规则</dt><dd>{constraint.rule}</dd></div>
              <div><dt>避免的问题</dt><dd>{constraint.risk}</dd></div>
              <div><dt>对 AI Coding 的作用</dt><dd>{constraint.effect}</dd></div>
            </dl>
          </article>
        </div>
      </EvidenceSection>

      <EvidenceSection group={groups[3]} hideTitle hideMeta>
        <NarrativeLead section={project.sections[4]} />
        <div className="ai-outcomes">
          {aiNativeDeliveryModel.outcomes.map((item) => (
            <article key={item.label}>
              <span>{item.label}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
        <div className="boundary-note">
          <strong>责任边界</strong>
          <p>
            个人主导 replicate-ui-prototype，并与设计、研发共同沉淀视觉约束；项目级 AI 协作体系由研发主导，本人参与建设。Review、MR Gate 与回滚属于该团队体系的工程背景，不作为个人重点成果展开。
          </p>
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
