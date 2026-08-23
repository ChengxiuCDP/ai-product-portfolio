export type AboutStoryItem = {
  index: string;
  label: string;
  text: string;
};

export type AboutFocusItem = {
  title: string;
  description: string;
};

export type AboutFactGroup = {
  label: string;
  items: string[];
};

export type AboutClosingLink = {
  href: string;
  label: string;
};

export const about = {
  eyebrow: "ABOUT ME / 05",
  heroLead: "我是一个从设计走向 AI 的产品经理，",
  heroEmphasis: "关心人如何使用技术，也会亲自把问题推进到可验证的结果。",
  heroIntro:
    "我的背景横跨产品设计、UI/UX、计算机与 AI。现在主要做 Agent 产品体验、真实任务评测和多模态产品化。",
  story: [
    {
      index: "01",
      label: "起点",
      text: "我本科就读于中央美术学院产品设计专业，后来从产品设计进入 UI/UX。设计训练让我持续关注人如何理解信息、完成任务，以及细节如何影响一个产品的使用关系。",
    },
    {
      index: "02",
      label: "转向",
      text: "在做产品和交互的过程中，我开始意识到，很多体验问题不能只靠界面解决。当模型参与理解、生成和执行，产品经理也需要理解模型能力、数据和系统边界。因此我进入哥伦比亚大学计算机设计交叉学科，系统学习机器学习、AI 算法和编程，把设计训练延伸到技术实现。",
    },
    {
      index: "03",
      label: "研究",
      text: "学习和研究期间，我参与 RECITYGEN，将 Diffusion 与 Segment Anything Model 结合到 AIGC 设计工具中，以自然语言和可视化交互支持方案生成与编辑。论文入选 NeurIPS 2024 Creative AI Track，并于 2024 年 12 月在温哥华会议现场进行演讲。这段经历让我进一步确认，AI 产品的难点不只是模型能生成什么，也包括用户如何表达目标、理解结果，并继续完成任务。",
    },
    {
      index: "04",
      label: "实践",
      text: "进入 MiniMax 后，我在较短时间内接触了商业化产品、App、网页、桌面端、多模态创作、Agent Harness 和 Agent Eval。工作从产品交互和功能定义延伸到任务状态、工具调用、上下文、失败恢复、真实 Session、Trace、Check、Judge 和人工校准。",
    },
    {
      index: "05",
      label: "方法",
      text: "我习惯在发现问题后主动上手，而不是只停留在提出想法：进入开发环境，用 AI Coding、代码、原型或数据验证复现问题，再根据结果调整产品方案。这个习惯不局限于工作项目——做个人开源项目 dsh-plugin hub 时，我发现推荐结果偶尔缺失，没有停在“可能是数据问题”的猜测上，而是回到真实会话轨迹定位问题，确认是工具输出 schema 把可空字段声明成了纯字符串，修复后才发现同一逻辑还误判了质量分为 0 的插件。我希望同时理解用户为什么需要一个产品，以及模型和系统在什么条件下能够可靠地完成它。",
    },
  ] satisfies AboutStoryItem[],
  focus: [
    {
      title: "Agent Experience",
      description: "复杂任务如何变得可理解、可控制、可恢复。",
    },
    {
      title: "Agent Evaluation",
      description: "真实任务如何转化为可追溯、可复核的质量信号。",
    },
    {
      title: "AI-Native Delivery",
      description: "产品判断如何更快进入可运行、可比较、可审查的交付。",
    },
  ] satisfies AboutFocusItem[],
  factGroups: [
    {
      label: "Education",
      items: ["中央美术学院｜产品设计", "哥伦比亚大学｜计算机设计硕士（交叉学科）"],
    },
    {
      label: "Research",
      items: ["NeurIPS 2024｜Creative AI Track", "RECITYGEN"],
    },
    {
      label: "Now",
      items: ["AI 产品经理", "Agent Harness、Agent Evaluation、多模态创作与 AI-Native 交付"],
    },
    {
      label: "Contact",
      items: ["1452549837@qq.com"],
    },
  ] satisfies AboutFactGroup[],
  closing: [
    { href: "/resume", label: "查看简历 →" },
    { href: "/#work", label: "浏览项目 →" },
    { href: "mailto:1452549837@qq.com", label: "联系我 →" },
  ] satisfies AboutClosingLink[],
};
