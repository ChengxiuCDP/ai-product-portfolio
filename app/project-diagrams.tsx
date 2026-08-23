import type { ReactNode } from "react";

/**
 * 项目页结构示意图。
 *
 * 这些图替代原先用 CSS 卡片 + 「→」拼出的流程块：那种画法只能表达线性顺序，
 * 无法表达收敛比例、闭环回边、嵌套作用域和分层约束方向，而这几点恰好是各页的论点本身。
 *
 * 约定（见 content/VISUAL-SPEC.md）：
 * - 颜色一律引用 token，不出现硬编码色值；
 * - 文本是真实 <text>，可选中、可读屏、走 --mono 系统字体栈；
 * - 每张图带 <title> 与 <desc>，脱离视觉后语义仍然成立；
 * - ≤620px 由 .project-diagram 容器内部横向滚动保持标签可读（与叙事页图表同一规则）。
 */

function DiagramFigure({
  title,
  caption,
  children,
}: {
  title: string;
  caption?: string;
  children: ReactNode;
}) {
  return (
    <figure className="project-diagram">
      <figcaption>{title}</figcaption>
      <div className="project-diagram__scroll">{children}</div>
      {caption ? <p className="project-diagram__caption">{caption}</p> : null}
    </figure>
  );
}

function ArrowMarker({ id }: { id: string }) {
  return (
    <defs>
      <marker
        id={id}
        markerWidth="7"
        markerHeight="7"
        refX="6"
        refY="3"
        orient="auto"
        markerUnits="userSpaceOnUse"
      >
        <path d="M0,0 L6,3 L0,6 Z" fill="var(--blue)" />
      </marker>
    </defs>
  );
}

/**
 * 01 / session-eval：评测闭环。
 * 漏斗按真实量级收敛（10,000 → 500，约 20:1），末端一条回边闭合回入口。
 * viewBox 宽度对齐 .page-shell 的 800px 上限，桌面端 1:1 渲染，文字保持真实 11px。
 */
export function EvalLoopDiagram() {
  const arrow = "eval-loop-arrow";
  const chain = [
    { id: "trace", label: "TRACE", zh: "完整 Session" },
    { id: "rubric", label: "RUBRIC", zh: "5 维度 / 19 Check" },
    { id: "evidence", label: "EVIDENCE", zh: "定位判断依据" },
    { id: "judge", label: "JUDGE", zh: "逐项判断" },
    { id: "human", label: "HUMAN", zh: "复核与校准" },
  ];
  const boxWidth = 124;
  const boxGap = 10;
  const chainX = 60;

  return (
    <DiagramFigure
      title="Agent Eval 评测闭环"
      caption="漏斗按真实量级绘制：11 个信号把日均 1 万+ 完整用户 Session 收敛为约 500 条／天的待评队列，初筛只建立队列，不直接给出质量结论。末端的结构化标注回流 Benchmark，为后续 Agent 版本验证提供输入——这是一个闭环，不是单向流程。"
    >
      <svg
        className="project-diagram__svg"
        viewBox="0 0 800 460"
        role="img"
        aria-labelledby="eval-loop-title eval-loop-desc"
      >
        <title id="eval-loop-title">Agent Eval 评测闭环示意图</title>
        <desc id="eval-loop-desc">
          上方是一个按真实量级收敛的垂直漏斗：入口为日均 1 万条以上完整用户 Session，中段由 11
          个信号初筛，出口为约 500 条每天的待评队列，收敛比约 20 比 1。队列向下进入五步链路：TRACE
          完整 Session、RUBRIC 5 个维度 19 条 Check、EVIDENCE 定位判断依据、JUDGE 逐项判断、HUMAN
          复核与校准。HUMAN 之后有一条回边绕过整张图底部与左侧，指回漏斗顶部入口，表示结构化标注回流
          Benchmark，为后续 Agent 版本验证提供输入。
        </desc>
        <ArrowMarker id={arrow} />

        {/* 01 / 流量进入 —— 按量级收敛的垂直漏斗 */}
        <text className="pdiag-phase" x="60" y="44">
          01 / 流量进入
        </text>
        <polygon
          points="60,80 300,80 186,200 174,200"
          fill="var(--fill)"
          stroke="var(--line)"
          strokeWidth="1"
        />
        <text className="pdiag-label" x="320" y="96">
          TRAFFIC
        </text>
        <text className="pdiag-value" x="320" y="114">
          10,000+ / DAY
        </text>

        {/* 初筛：横切漏斗的一道过滤 */}
        <line x1="110" x2="312" y1="140" y2="140" stroke="var(--blue)" strokeWidth="1" />
        <text className="pdiag-label pdiag-label--accent" x="320" y="143">
          SCREEN
        </text>
        <text className="pdiag-value" x="320" y="161">
          11 个信号初筛
        </text>

        <text className="pdiag-label" x="196" y="222">
          QUEUE
        </text>
        <text className="pdiag-value" x="196" y="240">
          ~500 / DAY
        </text>

        {/* 队列下行进入链路 */}
        <path
          d="M180,200 L180,304"
          fill="none"
          stroke="var(--blue)"
          strokeWidth="1"
          markerEnd={`url(#${arrow})`}
        />

        {/* 02 / 深度评测 —— 五步链 */}
        <text className="pdiag-phase" x="60" y="292">
          02 / 深度评测
        </text>
        {chain.map((step, index) => {
          const x = chainX + index * (boxWidth + boxGap);
          const isHuman = step.id === "human";
          return (
            <g key={step.id}>
              <rect
                x={x}
                y="310"
                width={boxWidth}
                height="64"
                fill={isHuman ? "var(--tint-blue)" : "var(--paper-soft)"}
                stroke={isHuman ? "var(--blue)" : "var(--line)"}
                strokeWidth="1"
              />
              <text className="pdiag-label" x={x + boxWidth / 2} y="336" textAnchor="middle">
                {step.label}
              </text>
              <text className="pdiag-value" x={x + boxWidth / 2} y="356" textAnchor="middle">
                {step.zh}
              </text>
              {index < chain.length - 1 ? (
                <line
                  x1={x + boxWidth}
                  x2={x + boxWidth + boxGap - 2}
                  y1="342"
                  y2="342"
                  stroke="var(--blue)"
                  strokeWidth="1"
                  markerEnd={`url(#${arrow})`}
                />
              ) : null}
            </g>
          );
        })}

        {/* 03 / 结果回流 —— 闭合回边 */}
        <path
          d="M720,342 L752,342 L752,430 L40,430 L40,64 L172,64 L172,74"
          fill="none"
          stroke="var(--blue)"
          strokeWidth="1"
          markerEnd={`url(#${arrow})`}
        />
        <rect x="272" y="416" width="256" height="26" fill="var(--paper)" />
        <text className="pdiag-phase" x="284" y="434">
          03 / 结果回流
        </text>
        <text className="pdiag-value" x="380" y="434">
          结构化标注回流 Benchmark
        </text>
      </svg>
    </DiagramFigure>
  );
}

/**
 * 02 / agent-harness：V1 单体 vs V2 责任链。
 * 左右两侧刻意不同构——左侧是一个容器装下全部职责，右侧是四个独立单元加一条状态回边，
 * 「职责被拆开」这个论点因此在图形上可见，而不只是文案断言。
 */
export function ArchitectureShiftDiagram() {
  const arrow = "arch-shift-arrow";
  const v1 = ["意图理解", "路径选择", "计划组织", "工具协调", "结果交付"];
  const v2 = [
    { id: "media", label: "MEDIA-AGENT", zh: "意图与交付" },
    { id: "router", label: "ROUTER", zh: "最小路由" },
    { id: "planner", label: "PLANNER", zh: "有状态计划" },
    { id: "executor", label: "EXECUTOR", zh: "work item" },
  ];
  const boxWidth = 106;
  const boxStep = 120;
  const v2X = 300;

  return (
    <DiagramFigure
      title="Agent Harness 从 V1 到 V2 的执行结构"
      caption="V1 把意图、路由、计划、工具与交付集中在单一 media-agent 中，状态依赖上下文维持；V2 拆成四个角色，planner 维护有状态的 Stage Execution Plan，executor 只回报结果与失败项——任务因此可以被修改、恢复和局部推进。"
    >
      <svg
        className="project-diagram__svg"
        viewBox="0 0 800 290"
        role="img"
        aria-labelledby="arch-shift-title arch-shift-desc"
      >
        <title id="arch-shift-title">Agent Harness V1 与 V2 执行结构对比图</title>
        <desc id="arch-shift-desc">
          左侧 V1 是单一 media-agent：一个方框内部并列装着意图理解、路径选择、计划组织、工具协调、结果交付五项职责，彼此之间没有连接，全部由同一个角色承担。右侧
          V2 是责任链：media-agent 负责意图与交付、router 负责最小路由、planner 负责有状态计划、executor
          负责 work item，四个独立方框由箭头依次相连。planner 向下连接到 Stage Execution
          Plan，executor 有一条回边指回 Stage Execution Plan，表示结果与失败项回流，支撑局部重试与恢复。
        </desc>
        <ArrowMarker id={arrow} />

        {/* V1：一个容器装下全部职责 */}
        <text className="pdiag-phase" x="40" y="44">
          V1 / SINGLE MEDIA-AGENT
        </text>
        <text className="pdiag-label" x="40" y="68">
          一个角色集中组织执行
        </text>
        <rect
          x="40"
          y="86"
          width="210"
          height="144"
          fill="var(--fill)"
          stroke="var(--line)"
          strokeWidth="1"
        />
        {v1.map((item, index) => (
          <text className="pdiag-value" key={item} x="60" y={114 + index * 24}>
            {item}
          </text>
        ))}

        <line
          x1="258"
          x2="292"
          y1="158"
          y2="158"
          stroke="var(--blue)"
          strokeWidth="1"
          markerEnd={`url(#${arrow})`}
        />

        {/* V2：四个独立单元 + 状态回边 */}
        <text className="pdiag-phase" x="300" y="44">
          V2 / RESPONSIBILITY CHAIN
        </text>
        <text className="pdiag-label" x="300" y="68">
          四个角色共同推进任务
        </text>
        {v2.map((role, index) => {
          const x = v2X + index * boxStep;
          return (
            <g key={role.id}>
              <rect
                x={x}
                y="86"
                width={boxWidth}
                height="52"
                fill="var(--paper-soft)"
                stroke="var(--line)"
                strokeWidth="1"
              />
              <text className="pdiag-label" x={x + boxWidth / 2} y="108" textAnchor="middle">
                {role.label}
              </text>
              <text className="pdiag-value" x={x + boxWidth / 2} y="126" textAnchor="middle">
                {role.zh}
              </text>
              {index < v2.length - 1 ? (
                <line
                  x1={x + boxWidth}
                  x2={x + boxStep - 2}
                  y1="112"
                  y2="112"
                  stroke="var(--blue)"
                  strokeWidth="1"
                  markerEnd={`url(#${arrow})`}
                />
              ) : null}
            </g>
          );
        })}

        {/* planner 持有的有状态执行骨架 */}
        <line
          x1="553"
          x2="553"
          y1="138"
          y2="170"
          stroke="var(--blue)"
          strokeWidth="1"
          markerEnd={`url(#${arrow})`}
        />
        <rect
          x="440"
          y="176"
          width="266"
          height="46"
          fill="var(--tint-blue)"
          stroke="var(--blue)"
          strokeWidth="1"
        />
        <text className="pdiag-label" x="573" y="196" textAnchor="middle">
          STAGE EXECUTION PLAN
        </text>
        <text className="pdiag-value" x="573" y="214" textAnchor="middle">
          阶段 / 依赖 / 产物的有状态骨架
        </text>

        {/* executor 的结果与失败项回流 */}
        <path
          d="M713,138 L713,250 L500,250 L500,226"
          fill="none"
          stroke="var(--blue)"
          strokeWidth="1"
          markerEnd={`url(#${arrow})`}
        />
        <text className="pdiag-value" x="530" y="268">
          RESULT / RETRY · 只重试失败 work item
        </text>
      </svg>
    </DiagramFigure>
  );
}

/**
 * 03 / ai-native-delivery：规则按目录嵌套继承。
 * 用真正的嵌套矩形表达作用域包含关系——原先的 <ol> 缩进只能暗示层级，说不清「下层只补充上层」。
 */
export function RuleCascadeDiagram() {
  const arrow = "rule-cascade-arrow";
  const leaves = [
    { id: "client", label: "DESKTOP CLIENT", zh: "桌面客户端", note: "页面与模块组织" },
    { id: "package", label: "SHARED PACKAGE", zh: "共享能力包", note: "内部模型与事件" },
    { id: "service", label: "CLOUD SERVICE", zh: "云服务", note: "服务注册与门禁" },
  ];
  const leafWidth = 173;
  const leafStep = 189;

  return (
    <DiagramFigure
      title="分层项目规则的作用域嵌套"
      caption="规则跟着目录走：改到哪一层，就自动带上这一层以上的全部约束。桌面客户端、共享能力包与云服务是同级兄弟，各自只补充自己那一层，不推翻上层——这是很多人和 Agent 能在同一个大仓库里并行工作的前提。"
    >
      <svg
        className="project-diagram__svg"
        viewBox="0 0 800 350"
        role="img"
        aria-labelledby="rule-cascade-title rule-cascade-desc"
      >
        <title id="rule-cascade-title">分层项目规则作用域嵌套图</title>
        <desc id="rule-cascade-desc">
          三层嵌套的矩形表示规则作用域。最外层是仓库根，覆盖架构边界、依赖方向与发布红线。仓库根内部嵌套应用层，覆盖运行时生命周期与跨模块依赖。应用层内部并列嵌套三个同级作用域：桌面客户端负责页面与模块组织、共享能力包负责内部模型与事件、云服务负责服务注册与门禁。左侧一条向下的箭头表示越深的规则越具体，下层只补充上层，不推翻上层。
        </desc>
        <ArrowMarker id={arrow} />

        {/* 仓库根 */}
        <rect
          x="60"
          y="70"
          width="680"
          height="230"
          fill="none"
          stroke="var(--line)"
          strokeWidth="1"
        />
        <text className="pdiag-phase" x="76" y="92">
          REPO ROOT
        </text>
        <text className="pdiag-value" x="76" y="110">
          仓库根 · 架构边界 / 依赖方向 / 发布红线
        </text>

        {/* 应用层 */}
        <rect
          x="92"
          y="126"
          width="616"
          height="158"
          fill="var(--fill)"
          stroke="var(--line)"
          strokeWidth="1"
        />
        <text className="pdiag-phase" x="108" y="148">
          APP
        </text>
        <text className="pdiag-value" x="108" y="166">
          应用层 · 运行时生命周期 / 跨模块依赖
        </text>

        {/* 同级叶子作用域 */}
        {leaves.map((leaf, index) => {
          const x = 124 + index * leafStep;
          return (
            <g key={leaf.id}>
              <rect
                x={x}
                y="184"
                width={leafWidth}
                height="84"
                fill="var(--tint-blue)"
                stroke="var(--blue)"
                strokeWidth="1"
              />
              <text className="pdiag-label" x={x + 14} y="208">
                {leaf.label}
              </text>
              <text className="pdiag-value" x={x + 14} y="228">
                {leaf.zh}
              </text>
              <text className="pdiag-value" x={x + 14} y="248">
                {leaf.note}
              </text>
            </g>
          );
        })}

        {/* 继承方向 */}
        <line
          x1="38"
          x2="38"
          y1="70"
          y2="292"
          stroke="var(--blue)"
          strokeWidth="1"
          markerEnd={`url(#${arrow})`}
        />
        <text className="pdiag-phase" x="60" y="326">
          INHERITS + NARROWS
        </text>
        <text className="pdiag-value" x="212" y="326">
          越深越具体：下层只补充上层，不推翻上层
        </text>
      </svg>
    </DiagramFigure>
  );
}

/**
 * 04 / ai-native-delivery：项目级协作的五层栈。
 * 五条紧贴的横带表示一个被分成五层的整体，而不是五张等权卡片；
 * 两侧方向相反的箭头点明约束向下、结果向上。
 */
export function CollaborationStackDiagram() {
  const arrow = "collab-stack-arrow";
  const bands = [
    { id: "rules", index: "01", label: "LAYERED RULES", zh: "分层项目规则" },
    { id: "contract", index: "02", label: "DESIGN CONTRACT", zh: "视觉与组件合同" },
    { id: "skill", index: "03", label: "TASK SKILL / AGENT", zh: "任务流程与角色" },
    { id: "tool", index: "04", label: "MCP TOOL", zh: "授权边界内执行" },
    { id: "gate", index: "05", label: "GATE + VERIFY", zh: "门禁与人工验收" },
  ];
  const bandHeight = 48;
  const top = 60;

  return (
    <DiagramFigure
      title="项目级 AI 协作的五层"
      caption="Harness 不是其中某一个工具，而是这五层的总和：规则约束能做什么，合同约束产出长什么样，流程约束按什么顺序做，工具约束在哪里执行，门禁决定能不能合入。约束自上而下逐层收紧，结果自下而上回报。"
    >
      <svg
        className="project-diagram__svg"
        viewBox="0 0 800 340"
        role="img"
        aria-labelledby="collab-stack-title collab-stack-desc"
      >
        <title id="collab-stack-title">项目级 AI 协作五层栈示意图</title>
        <desc id="collab-stack-desc">
          一个被分为五层的整体，自上而下依次是：01 分层项目规则、02 视觉与组件合同、03
          任务流程与角色、04 授权边界内执行的 MCP Tool、05 门禁与人工验收。左侧一条向下的箭头表示约束自上而下逐层收紧，右侧一条向上的箭头表示结果自下而上回报。第五层门禁与人工验收以强调色标出，是决定能否合入的判断点。
        </desc>
        <ArrowMarker id={arrow} />

        {bands.map((band, index) => {
          const y = top + index * bandHeight;
          const isGate = band.id === "gate";
          return (
            <g key={band.id}>
              <rect
                x="110"
                y={y}
                width="580"
                height={bandHeight}
                fill={isGate ? "var(--tint-blue)" : "var(--paper-soft)"}
                stroke={isGate ? "var(--blue)" : "var(--line)"}
                strokeWidth="1"
              />
              <text className="pdiag-value" x="128" y={y + 29}>
                {band.index}
              </text>
              <text className="pdiag-label" x="164" y={y + 29}>
                {band.label}
              </text>
              <text className="pdiag-value" x="400" y={y + 29}>
                {band.zh}
              </text>
            </g>
          );
        })}

        {/* 约束向下 */}
        <line
          x1="80"
          x2="80"
          y1={top}
          y2={top + bands.length * bandHeight - 8}
          stroke="var(--blue)"
          strokeWidth="1"
          markerEnd={`url(#${arrow})`}
        />
        {/* 结果向上 */}
        <line
          x1="720"
          x2="720"
          y1={top + bands.length * bandHeight}
          y2={top + 8}
          stroke="var(--line)"
          strokeWidth="1"
          markerEnd={`url(#${arrow})`}
        />

        <text className="pdiag-phase" x="60" y="330">
          CONSTRAINS
        </text>
        <text className="pdiag-value" x="152" y="330">
          约束逐层向下收紧
        </text>
        <text className="pdiag-value" x="740" y="330" textAnchor="end">
          结果逐层向上回报
        </text>
        <text className="pdiag-phase" x="640" y="330" textAnchor="end">
          ESCALATES
        </text>
      </svg>
    </DiagramFigure>
  );
}

/**
 * 05 / multimodal-creation：能力、编排与工作流的地基关系。
 * 三条自下而上收窄的横带表示支撑关系，替代原先三张并排卡片造成的「三个并列项」误读。
 */
export function MultimodalFoundationDiagram() {
  const arrow = "multimodal-foundation-arrow";
  const layers = [
    { id: "model", label: "MODEL", zh: "图像 / 视频 / 增强 / 编辑模型", x: 100, width: 600, y: 184 },
    { id: "harness", label: "HARNESS", zh: "Agent 任务编排", x: 160, width: 480, y: 112 },
    { id: "workflow", label: "WORKFLOW", zh: "连续创作工作流", x: 220, width: 360, y: 40 },
  ];

  return (
    <DiagramFigure
      title="从底层能力到连续创作"
      caption="模型提供不同输入输出能力，Agent 决定调用什么能力并把资产、约束和结果连成一条任务链，生成结果再进入选择、编辑与资产编排。三者是自下而上的支撑关系，不是三个并列的产品模块。"
    >
      <svg
        className="project-diagram__svg"
        viewBox="0 0 800 252"
        role="img"
        aria-labelledby="mm-foundation-title mm-foundation-desc"
      >
        <title id="mm-foundation-title">多模态创作的三层支撑关系图</title>
        <desc id="mm-foundation-desc">
          三层自下而上收窄的横带构成一个地基。最下也最宽的一层是 MODEL，提供图像、视频、增强与编辑模型能力。中间一层是
          HARNESS，负责 Agent 任务编排。最上也最窄的一层是
          WORKFLOW，即连续创作工作流。两支向上的箭头表示下层支撑上层：能力支撑编排，编排支撑工作流。
        </desc>
        <ArrowMarker id={arrow} />

        {layers.map((layer) => {
          const isTop = layer.id === "workflow";
          return (
            <g key={layer.id}>
              <rect
                x={layer.x}
                y={layer.y}
                width={layer.width}
                height="48"
                fill={layer.id === "harness" ? "var(--tint-blue)" : "var(--paper-soft)"}
                stroke={isTop || layer.id === "harness" ? "var(--blue)" : "var(--line)"}
                strokeWidth="1"
              />
              <text className="pdiag-label" x={layer.x + 20} y={layer.y + 29}>
                {layer.label}
              </text>
              <text className="pdiag-value" x={layer.x + 160} y={layer.y + 29}>
                {layer.zh}
              </text>
            </g>
          );
        })}

        <line
          x1="400"
          x2="400"
          y1="184"
          y2="164"
          stroke="var(--blue)"
          strokeWidth="1"
          markerEnd={`url(#${arrow})`}
        />
        <line
          x1="400"
          x2="400"
          y1="112"
          y2="92"
          stroke="var(--blue)"
          strokeWidth="1"
          markerEnd={`url(#${arrow})`}
        />
      </svg>
    </DiagramFigure>
  );
}

/**
 * 06 / multimodal-creation：连续创作循环。
 * 六步首尾闭合成环——原先画成直线，恰好否定了这一页「创作不是一次性下载终点」的论点。
 */
export function CreationCycleDiagram() {
  const arrow = "creation-cycle-arrow";
  const steps = [
    { id: "generate", index: "01", label: "GENERATE", zh: "生成候选", x: 118, y: 60 },
    { id: "select", index: "02", label: "SELECT", zh: "选择与比较", x: 306, y: 60 },
    { id: "edit", index: "03", label: "EDIT", zh: "局部编辑", x: 494, y: 60 },
    { id: "reference", index: "04", label: "REFERENCE", zh: "资产引用", x: 494, y: 250 },
    { id: "continue", index: "05", label: "CONTINUE", zh: "Agent 继续任务", x: 306, y: 250 },
    { id: "deliver", index: "06", label: "DELIVER", zh: "交付 / 再编辑", x: 118, y: 250 },
  ];
  const boxWidth = 164;

  return (
    <DiagramFigure
      title="连续创作的六步循环"
      caption="生成结果进入选择、编辑与资产编排，Agent 带着这些资产继续任务，交付之后仍可回到生成与编辑——这是一个没有终点的循环，不是一次性的下载流程。"
    >
      <svg
        className="project-diagram__svg"
        viewBox="0 0 800 380"
        role="img"
        aria-labelledby="creation-cycle-title creation-cycle-desc"
      >
        <title id="creation-cycle-title">连续创作六步循环图</title>
        <desc id="creation-cycle-desc">
          六个步骤沿一个闭合环路顺时针排列：01 生成候选、02 选择与比较、03 局部编辑、04 资产引用、05
          Agent 继续任务、06 交付／再编辑。06 之后的箭头重新指回
          01，环路首尾闭合，没有起点也没有终点，表示交付之后仍可继续生成与编辑。
        </desc>
        <ArrowMarker id={arrow} />

        {steps.map((step) => (
          <g key={step.id}>
            <rect
              x={step.x}
              y={step.y}
              width={boxWidth}
              height="64"
              fill="var(--paper-soft)"
              stroke="var(--line)"
              strokeWidth="1"
            />
            <text className="pdiag-value" x={step.x + 16} y={step.y + 26}>
              {step.index}
            </text>
            <text className="pdiag-label" x={step.x + 44} y={step.y + 26}>
              {step.label}
            </text>
            <text className="pdiag-value" x={step.x + 16} y={step.y + 48}>
              {step.zh}
            </text>
          </g>
        ))}

        {/* 上行：01 -> 02 -> 03 */}
        <line x1="282" x2="304" y1="92" y2="92" stroke="var(--blue)" strokeWidth="1" markerEnd={`url(#${arrow})`} />
        <line x1="470" x2="492" y1="92" y2="92" stroke="var(--blue)" strokeWidth="1" markerEnd={`url(#${arrow})`} />
        {/* 右侧下行：03 -> 04 */}
        <path d="M658,92 L718,92 L718,282 L660,282" fill="none" stroke="var(--blue)" strokeWidth="1" markerEnd={`url(#${arrow})`} />
        {/* 下行：04 -> 05 -> 06 */}
        <line x1="494" x2="472" y1="282" y2="282" stroke="var(--blue)" strokeWidth="1" markerEnd={`url(#${arrow})`} />
        <line x1="306" x2="284" y1="282" y2="282" stroke="var(--blue)" strokeWidth="1" markerEnd={`url(#${arrow})`} />
        {/* 左侧上行闭合：06 -> 01 */}
        <path d="M118,282 L58,282 L58,92 L116,92" fill="none" stroke="var(--blue)" strokeWidth="1" markerEnd={`url(#${arrow})`} />

        <text className="pdiag-phase" x="400" y="180" textAnchor="middle">
          NO TERMINAL STATE
        </text>
        <text className="pdiag-value" x="400" y="200" textAnchor="middle">
          交付之后仍可回到生成与编辑
        </text>
      </svg>
    </DiagramFigure>
  );
}
