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
    <div className="case-body case-body--unified">
      <aside>
        <p>PRODUCT NARRATIVE</p>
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
        <header className="narrative-heading">
          <p className="eyebrow">PRODUCT NARRATIVE / 01</p>
          <h2>判断与证据在同一条叙事里</h2>
          <p>每段先说明产品判断，再展开对应的交互证据；不再另设 Evidence Story。</p>
        </header>
        {children}
      </div>
    </div>
  );
}

export function ProjectEvidence({ project }: { project: Project }) {
  return (
    <div className="evidence-story">
      <section className="evidence-index" aria-labelledby="evidence-index-title">
        <SectionHead
          kicker="EVIDENCE MAP / 01"
          title="这不是截图集，而是一条产品证据链"
          description="每组材料只回答一个问题：问题如何被发现、为什么做出这个判断、如何验证，以及结果边界在哪里。"
          id="evidence-index-title"
        />
        <div className="evidence-index__grid">
          {project.evidenceGroups.map((group, index) => (
            <a href={`#evidence-${group.id}`} key={group.id}>
              <span>0{index + 1}</span>
              <div>
                <StatusChip status={group.status} />
                <h3>{group.title}</h3>
                <p>{group.purpose}</p>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="decision-block" aria-labelledby="decision-title">
        <SectionHead
          kicker="KEY DECISION / 02"
          title="关键不在做了什么，而在为什么这样做"
          description={project.coreDecision}
          id="decision-title"
        />
        {project.decisionComparisons.map((decision) => (
          <div className="decision-compare" key={decision.chosen}>
            <article className="decision-compare__rejected">
              <span>否决路径</span>
              <h3>{decision.rejected}</h3>
            </article>
            <div className="decision-compare__arrow" aria-hidden="true">
              →
            </div>
            <article className="decision-compare__chosen">
              <span>最终判断</span>
              <h3>{decision.chosen}</h3>
              <p>{decision.reason}</p>
            </article>
          </div>
        ))}
      </section>

      {project.slug === "multimodal-creation" && (
        <MultimodalEvidence project={project} />
      )}
    </div>
  );
}

function SectionHead({
  kicker,
  title,
  description,
  id,
}: {
  kicker: string;
  title: string;
  description: string;
  id: string;
}) {
  return (
    <div className="evidence-heading">
      <p className="eyebrow">{kicker}</p>
      <h2 id={id}>{title}</h2>
      <p>{description}</p>
    </div>
  );
}

function EvidenceGallery({
  group,
  layout = "compare",
}: {
  group: EvidenceGroup;
  layout?: "compare" | "feature";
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
      <div className={`evidence-gallery evidence-gallery--${layout}`}>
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
              <small>隐私检查：{asset.redaction}</small>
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
}: {
  group: EvidenceGroup;
  children: React.ReactNode;
}) {
  return (
    <section className="evidence-section" id={`evidence-${group.id}`}>
      <div className="evidence-section__meta">
        <StatusChip status={group.status} />
        <span>{group.purpose}</span>
      </div>
      <h2>{group.title}</h2>
      {children}
    </section>
  );
}

export function HarnessNarrative({ project }: { project: Project }) {
  const [state, setState] = useState("plan");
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
      <section className="evidence-section">
        <NarrativeLead section={project.sections[0]} />
        <div className="ownership-banner">
          <strong>个人责任边界</strong>
          <p>联合推动问题定义、体验语义、方案收敛与验收；底层架构和后续工程演化属于团队成果。</p>
        </div>
      </section>
      <EvidenceSection group={groups[0]}>
        <NarrativeLead section={project.sections[1]} />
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

      <EvidenceSection group={groups[1]}>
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
        <div className="architecture-shift" aria-label="Agent Harness 从 V1 到 V2 的产品架构演进">
          <article>
            <p className="eyebrow">V1 · EVENT-ORIENTED</p>
            <h3>消息与工具事件直接进入对话</h3>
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
            <span>联合推动的产品转译</span>
            <b>→</b>
          </div>
          <article>
            <p className="eyebrow">V2 · TASK-ORIENTED</p>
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
        <NarrativeLead section={project.sections[3]} />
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
        <NarrativeLead section={project.sections[4]} />
        <div className="boundary-note">
          <strong>产品化原则</strong>
          <p>组件形式可以继续演进，但计划、控制点、子任务、失败与恢复的用户语义必须保持稳定。</p>
        </div>
      </EvidenceSection>

      <EvidenceSection group={groups[2]}>
        <NarrativeLead section={project.sections[5]} />
        <Flow
          steps={[
            ["SIGNAL", "真实 Session / 用户反馈"],
            ["CLUSTER", "按产品模块归类"],
            ["DECIDE", "判断是体验、能力还是故障"],
            ["VERIFY", "原型与边界状态验证"],
            ["LOOP", "结构化需求入口"],
          ]}
        />
        <div className="boundary-note">
          <strong>结果边界</strong>
          <p>
            早期快照中的 10 条提交证明入口被真实使用；它不等于 10
            条需求都高质量，也不用于推导业务增长。
          </p>
        </div>
        <NarrativeLead section={project.sections[6]} />
        <div className="ownership-banner">
          <strong>联合推动，不扩大归因</strong>
          <p>个人贡献聚焦问题定义、体验语义、方案推动与验收协作；团队架构与后续实现不写作个人独立交付。</p>
        </div>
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
  const [method, setMethod] = useState<"old" | "new">("new");
  const [dimension, setDimension] = useState(0);
  const [checkIndex, setCheckIndex] = useState(0);
  const [verdict, setVerdict] = useState<"agree" | "flip" | "na">("agree");
  const [screeningRule, setScreeningRule] = useState<"tight" | "loose" | "final">("final");
  const groups = project.evidenceGroups;
  const check = checkCatalog[dimension].checks[checkIndex];
  const verdictContent = {
    agree: ["0 / 2", "严重故障命中 → 该维度归零", "一致", "保留"],
    flip: ["2 / 2", "人工翻转为未命中 → 恢复满分", "不一致", "重写边界"],
    na: ["N/A", "当前 Session 不适用 → 退出计算", "不一致", "检查适用性"],
  }[verdict];
  const screeningContent = {
    tight: {
      hit: "0",
      purity: "—",
      issue: "漏掉真实不满",
      explanation: "规则只接受极少数精确措辞，召回不足，无法形成有效候选池。",
    },
    loose: {
      hit: "9",
      purity: "≈ 40%",
      issue: "宽泛词带来大量误判",
      explanation: "直接加入宽泛否定词后召回上升，但正常对话也被大量纳入。",
    },
    final: {
      hit: "5",
      purity: "100%*",
      issue: "用户口吻收敛后可用",
      explanation: "将信号收敛为更接近真实不满的表达，抽样 5 条均被确认是真问题。",
    },
  }[screeningRule];

  return (
    <NarrativeShell project={project}>
      <EvidenceSection group={groups[0]}>
        <NarrativeLead section={project.sections[0]} />
        <div className="trace-object">
          <div>
            <p className="eyebrow">WHAT ARE WE EVALUATING?</p>
            <h3>评测对象不是最后一句回答，而是完整任务轨迹</h3>
            <p>一次 Agent 任务的质量，来自目标承接、工具执行、多轮收敛、产物交付与未解决风险的共同事实。</p>
          </div>
          <div className="trace-object__rail">
            {[
              ["01", "用户目标与约束"],
              ["02", "多轮消息"],
              ["03", "工具与子任务"],
              ["04", "运行事件与失败"],
              ["05", "产物与最终交付"],
            ].map(([index, label]) => (
              <span key={index}>
                <b>{index}</b>
                {label}
              </span>
            ))}
          </div>
        </div>
        <NarrativeLead section={project.sections[1]} />
        <div className="method-toggle">
          <div className="segmented" role="tablist" aria-label="评分方法对比">
            <button
              type="button"
              role="tab"
              aria-selected={method === "old"}
              className={method === "old" ? "is-active" : ""}
              onClick={() => setMethod("old")}
            >
              旧方法
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={method === "new"}
              className={method === "new" ? "is-active" : ""}
              onClick={() => setMethod("new")}
            >
              新方法
            </button>
          </div>
          {method === "old" ? (
            <div className="method-panel method-panel--old">
              <div className="old-score-summary">
                <span>TOTAL SCORE</span>
                <strong>3.2</strong>
                <small>“整体体验不佳，仍有改进空间。”</small>
              </div>
              <div className="old-score-dimensions">
                {[
                  ["需求理解", "1.5", "75%"],
                  ["工具执行", "1.4", "70%"],
                  ["多轮收敛", "1.3", "65%"],
                  ["意图达成", "1.2", "60%"],
                  ["未解决风险", "1.1", "55%"],
                ].map(([label, score, width]) => (
                  <div key={label}>
                    <span>{label}</span>
                    <i><b style={{ width }} /></i>
                    <strong>{score}</strong>
                  </div>
                ))}
              </div>
              <div className="score-contradictions">
                <strong>三个无法回答的问题</strong>
                <ol>
                  <li>维度结果如何派生出 3.2？</li>
                  <li>为什么“总体很差”但每维都不低？</li>
                  <li>理由对应哪条消息、动作或产物？</li>
                </ol>
              </div>
            </div>
          ) : (
            <div className="method-panel method-panel--new">
              <div>
                <span>JUDGE</span>
                <strong>逐项判断故障是否发生</strong>
                <small>命中 / 未命中 / N/A</small>
              </div>
              <b>→</b>
              <div>
                <span>EVIDENCE</span>
                <strong>Claim + Behavior 锚定 Trace</strong>
                <small>证据必须真实可定位</small>
              </div>
              <b>→</b>
              <div className="score-card">
                <span>SYSTEM</span>
                <strong>机械派生</strong>
                <small>严重故障清零 · 次要故障累减</small>
              </div>
            </div>
          )}
        </div>
      </EvidenceSection>

      <EvidenceSection group={groups[1]}>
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
        <div className="check-explorer">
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
                {item.name}
                <small>{item.checks.length} checks</small>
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
          </div>
          <article className="check-evidence">
            <p className="eyebrow">HOW TO VERIFY</p>
            <h3>{check.name}</h3>
            <div>
              <span>用户主张 · Claim</span>
              <p>{check.claim}</p>
            </div>
            <div>
              <span>Agent 行为 / 交付 · Behavior</span>
              <p>{check.behavior}</p>
            </div>
            <div className="check-boundary">
              <span>判定边界</span>
              <p>{check.boundary}</p>
            </div>
          </article>
        </div>
      </EvidenceSection>

      <section className="evidence-section evidence-section--flow">
        <NarrativeLead section={project.sections[3]} />
        <div className="evidence-section__meta">
          <StatusChip status="已上线" />
          <span>从同一份事实轨迹生成机器判断、系统派生和人工解释。</span>
        </div>
        <h2>Trace → Decision</h2>
        <Flow
          steps={[
            ["FACT", "完整 Trace 是唯一事实"],
            ["JUDGE", "逐 Check 判断并提交证据"],
            ["DERIVE", "系统根据规则机械派生"],
            ["REVIEW", "人工复核判断边界"],
          ]}
        />
        <div className="invariant-grid">
          <article>
            <span>产品不变量 01</span>
            <h3>Trajectory 是事实，Score 是解释</h3>
            <p>评分可以演进，真实发生过的轨迹不能被新结果覆盖。</p>
          </article>
          <article>
            <span>产品不变量 02</span>
            <h3>Rubric 改了，就是新的判断标准</h3>
            <p>历史人审必须保留当时所依据的标准版本。</p>
          </article>
        </div>
      </section>

      <EvidenceSection group={groups[2]}>
        <NarrativeLead section={project.sections[4]} />
        <div className="status-boundary">
          <article>
            <StatusChip status="已上线" />
            <h3>当前已确认能力</h3>
            <p>轨迹阅读、机器 Judge、Rubric、分数/维度级人工修正与校准聚合。</p>
          </article>
          <article>
            <StatusChip status="探索" />
            <h3>目标态交互</h3>
            <p>逐 Check 确认、翻转、N/A 后机械重算，并连续回流到 Regression。</p>
          </article>
        </div>
        <NarrativeLead section={project.sections[5]} />
        <div className="calibration-demo">
          <article>
            <p className="eyebrow">MACHINE JUDGMENT</p>
            <span className="severity severity--严重">严重</span>
            <h3>工具失败后没有补救</h3>
            <div className="trace-snippet">
              <span>用户主张</span>
              <p>帮我生成一段 8 秒竖屏悬疑短剧开头。</p>
            </div>
            <div className="trace-snippet">
              <span>Agent 行为</span>
              <p>生成失败后只说“正在处理”，没有重试、替代方案或解释。</p>
            </div>
          </article>
          <article className="calibration-review">
            <p className="eyebrow">HUMAN REVIEW · TARGET STATE</p>
            <h3>你认为这条判断成立吗？</h3>
            <div className="verdict-actions">
              {[
                ["agree", "同意命中"],
                ["flip", "改为未命中"],
                ["na", "不适用"],
              ].map(([id, label]) => (
                <button
                  type="button"
                  className={verdict === id ? "is-active" : ""}
                  onClick={() => setVerdict(id as typeof verdict)}
                  key={id}
                >
                  {label}
                </button>
              ))}
            </div>
            <div className="derived-result">
              <span>工具执行维度</span>
              <strong>{verdictContent[0]}</strong>
              <p>{verdictContent[1]}</p>
            </div>
            <div className="calibration-signals">
              <span>
                <b>{verdictContent[2]}</b>人机判断
              </span>
              <span>
                <b>{verdictContent[3]}</b>对标准的动作
              </span>
            </div>
          </article>
        </div>
      </EvidenceSection>

      <EvidenceSection group={groups[3]}>
        <Flow
          steps={[
            ["TRAFFIC", "真实 Agent 流量"],
            ["SCREEN", "低成本信号形成候选池"],
            ["EVAL", "Trace 深度评测与人审"],
            ["ASSET", "泛化为代表 Case"],
            ["REGRESS", "进入 Benchmark / Regression"],
          ]}
        />
        <div className="screening-demo">
          <div className="screening-demo__header">
            <div>
              <p className="eyebrow">VERIFIED TUNING EXAMPLE</p>
              <h3>初筛只负责召回，不负责最终定罪</h3>
            </div>
            <div className="segmented" role="tablist" aria-label="初筛规则版本">
              {[
                ["tight", "过紧"],
                ["loose", "过松"],
                ["final", "收敛"],
              ].map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={screeningRule === id}
                  className={screeningRule === id ? "is-active" : ""}
                  onClick={() => setScreeningRule(id as typeof screeningRule)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
          <div className="screening-demo__metrics" aria-live="polite">
            <div><strong>{screeningContent.hit}</strong><span>候选命中</span></div>
            <div><strong>{screeningContent.purity}</strong><span>抽样确认是真问题</span></div>
            <div><strong>{screeningContent.issue}</strong><span>这一版的问题</span></div>
          </div>
          <p>{screeningContent.explanation}</p>
          <div className="sample-mix" aria-label="候选池必须同时包含风险、结构覆盖和正常基线样本">
            <span className="sample-mix__risk">高风险候选</span>
            <span className="sample-mix__structure">结构覆盖</span>
            <span className="sample-mix__healthy">正常基线</span>
          </div>
          <small>* 这是一次已核实的小样本调优案例，不代表长期线上准确率。</small>
        </div>
        <NarrativeLead section={project.sections[6]} />
        <div className="product-sense-grid">
          {[
            ["01", "把体验问题变成可观察事实", "定位在哪一轮、哪次行动、哪个交付环节出错。"],
            ["02", "把主观评价拆成可校准标准", "明确什么算错、什么不算错、证据落在哪里。"],
            ["03", "让机器扩大覆盖，让人守住标准", "机器压缩流量，人聚焦判断边界与高价值样本。"],
            ["04", "让系统保留历史", "事实、评分、标准和人审各自有身份，不互相覆盖。"],
            ["05", "从一次评测走向持续改进", "问题发现、深评、人审、标准迭代与回归形成闭环。"],
          ].map(([index, title, description]) => (
            <article key={index}>
              <span>{index}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </EvidenceSection>
    </NarrativeShell>
  );
}

function NarrativeLead({ section }: { section: Project["sections"][number] }) {
  return (
    <header className="unified-narrative__lead" id={section.title.slice(0, 2)}>
      <h2>{section.title}</h2>
      {section.body.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </header>
  );
}

function MultimodalEvidence({ project }: { project: Project }) {
  const groups = project.evidenceGroups;
  const capabilities = [
    ["图像生成", "文生图、参考图、角色与场景设定", "生成"],
    ["视频生成", "文生视频、图生视频、镜头延展", "生成"],
    ["视频增强", "超分、补帧、画质恢复", "增强"],
    ["局部编辑", "涂抹重绘、对象替换、区域控制", "编辑"],
    ["叙事编排", "智能分镜、镜头规划、资产组合", "编排"],
    ["Canvas 协作", "资产定位、操作解释、继续编辑", "工作区"],
  ];

  return (
    <>
      <EvidenceSection group={groups[0]}>
        <EvidenceGallery group={groups[0]} layout="feature" />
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
            <span>WORKSPACE</span>
            <strong>用户控制</strong>
            <p>Canvas 让结果可定位、可修改、可复用，而不是一次性下载终点。</p>
          </div>
        </div>
      </EvidenceSection>

      <EvidenceSection group={groups[1]}>
        <Flow
          steps={[
            ["01", "生成候选"],
            ["02", "选择与比较"],
            ["03", "局部编辑"],
            ["04", "资产引用"],
            ["05", "Agent 继续创作"],
            ["06", "交付 / 再编辑"],
          ]}
        />
        <EvidenceGallery group={groups[1]} />
        <div className="recovery-grid">
          <article>
            <span>ASSET NOT READY</span>
            <h3>资产尚未加载</h3>
            <p>保留资产级引用，等待可解析后再定位，而不是展示失效按钮。</p>
          </article>
          <article>
            <span>NODE DELETED</span>
            <h3>节点已被删除</h3>
            <p>明确对象缺失并提供恢复路径，不把定位失败伪装成没有响应。</p>
          </article>
          <article>
            <span>GENERATION FAILED</span>
            <h3>生成工具失败</h3>
            <p>区分重试、换路、账户状态与产品故障，给出用户可执行动作。</p>
          </article>
        </div>
      </EvidenceSection>

      <EvidenceSection group={groups[2]}>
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
        <p className="matrix-footnote">
          10 款 API 在产品层按用户任务归入以上能力，不公开供应商与内部接口名。
        </p>
      </EvidenceSection>
    </>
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

      <EvidenceSection group={groups[1]}>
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

      <EvidenceSection group={groups[2]}>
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

      <EvidenceSection group={groups[0]}>
        <NarrativeLead section={project.sections[3]} />
        <div className="delivery-browser">
          <div className="delivery-browser__steps" role="tablist" aria-label="AI-Native 六步交付流程">
            {deliverySteps.map((step, index) => (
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
            <p className="eyebrow">STEP {deliverySteps[deliveryStep].index}</p>
            <h3>{deliverySteps[deliveryStep].title}</h3>
            <p>{deliverySteps[deliveryStep].summary}</p>
            <dl>
              <div><dt>输入</dt><dd>{deliverySteps[deliveryStep].input}</dd></div>
              <div><dt>Agent 加速</dt><dd>{deliverySteps[deliveryStep].agent}</dd></div>
              <div className="is-decision"><dt>人工决策</dt><dd>{deliverySteps[deliveryStep].decision}</dd></div>
              <div><dt>输出</dt><dd>{deliverySteps[deliveryStep].output}</dd></div>
              <div><dt>进入下一步</dt><dd>{deliverySteps[deliveryStep].gate}</dd></div>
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

      <EvidenceSection group={groups[1]}>
        <NarrativeLead section={project.sections[4]} />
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

      <EvidenceSection group={groups[3]}>
        <NarrativeLead section={project.sections[5]} />
        <div className="boundary-note">
          <strong>迭代检查</strong>
          <p>同时检查复用、失败状态、可回滚性、测试覆盖、人工审查点，以及验证结论能否回到产品决策。</p>
        </div>
        <NarrativeLead section={project.sections[6]} />
        <div className="external-proof">
          <div>
            <span>200+</span>
            <p>Agent 辅助改造页面</p>
          </div>
          <div>
            <span>8 → 3 周</span>
            <p>项目周期</p>
          </div>
          <div>
            <span>58% → 35%</span>
            <p>跳出率</p>
          </div>
        </div>
        <p className="external-proof__note">
          该项目独立于 MiniMax，用于证明“给 Agent
          明确组件、设计系统和分支约束”能够提升大规模页面改造效率，而不是证明内部 Harness
          已实现全自动发布。
        </p>
      </EvidenceSection>
    </NarrativeShell>
  );
}

function Flow({ steps }: { steps: string[][] }) {
  return (
    <div className="evidence-flow">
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
