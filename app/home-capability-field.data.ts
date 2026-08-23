export const homeProjectSlugs = [
  "agent-harness",
  "session-eval",
  "multimodal-creation",
  "ai-native-delivery",
] as const;

export type HomepageProjectSlug = (typeof homeProjectSlugs)[number];

export type HomepageCapabilityCluster = {
  id: "agent-systems" | "runtime-control" | "evaluation" | "generative-ai" | "delivery";
  label: string;
};

export type HomepageSkill = {
  id: string;
  label: string;
  projects: readonly HomepageProjectSlug[];
  x: number;
  y: number;
  depth: 0 | 1 | 2;
  cluster: HomepageCapabilityCluster["id"];
  evidence: readonly string[];
};

export type ProjectAnchor = {
  x: number;
  y: number;
  depth: 0 | 1;
};

/**
 * Homepage-only relationship source. Coordinates are a deterministic reading
 * layout, not vector distances or a computed embedding.
 */
export const homeCapabilityField = {
  clusters: [
    { id: "agent-systems", label: "AGENT SYSTEMS" },
    { id: "runtime-control", label: "RUNTIME & CONTROL" },
    { id: "evaluation", label: "EVALUATION & OBSERVABILITY" },
    { id: "generative-ai", label: "GENERATIVE AI & CREATION" },
    { id: "delivery", label: "AI DELIVERY & GOVERNANCE" },
  ] satisfies readonly HomepageCapabilityCluster[],
  projectAnchors: {
    "agent-harness": { x: 12, y: 31, depth: 0 },
    "session-eval": { x: 88, y: 31, depth: 1 },
    "multimodal-creation": { x: 87, y: 76, depth: 0 },
    "ai-native-delivery": { x: 13, y: 76, depth: 1 },
  } satisfies Record<HomepageProjectSlug, ProjectAnchor>,
  skills: [
    { id: "agent-orchestration", label: "Agent Orchestration", projects: ["agent-harness", "multimodal-creation", "ai-native-delivery"], x: 35, y: 8, depth: 0, cluster: "agent-systems", evidence: ["brief.agent-harness", "brief.multimodal", "brief.ai-native"] },
    { id: "task-planning", label: "Task Planning", projects: ["agent-harness", "ai-native-delivery"], x: 50, y: 8, depth: 1, cluster: "agent-systems", evidence: ["agent-harness.sections.03", "resume.ai-native"] },
    { id: "tool-calling", label: "Tool Calling", projects: ["agent-harness", "multimodal-creation", "ai-native-delivery"], x: 65, y: 8, depth: 0, cluster: "agent-systems", evidence: ["resume.agent-harness", "resume.multimodal", "resume.ai-native"] },
    { id: "skills", label: "Skills", projects: ["agent-harness", "ai-native-delivery"], x: 34, y: 15, depth: 2, cluster: "agent-systems", evidence: ["resume.agent-harness", "resume.ai-native"] },
    { id: "multi-agent-coordination", label: "Multi-Agent Coordination", projects: ["agent-harness", "ai-native-delivery"], x: 51, y: 15, depth: 0, cluster: "agent-systems", evidence: ["agent-harness.sections.03", "resume.ai-native"] },
    { id: "context-management", label: "Context Management", projects: ["agent-harness", "multimodal-creation", "ai-native-delivery"], x: 67, y: 15, depth: 1, cluster: "agent-systems", evidence: ["resume.agent-harness", "brief.multimodal", "brief.ai-native"] },
    { id: "task-workflow", label: "Task Workflow", projects: ["agent-harness", "multimodal-creation", "ai-native-delivery"], x: 41, y: 22, depth: 1, cluster: "agent-systems", evidence: ["resume.agent-harness", "brief.multimodal", "resume.ai-native"] },
    { id: "multimodal-agent", label: "Multimodal Agent", projects: ["agent-harness", "multimodal-creation"], x: 61, y: 22, depth: 0, cluster: "agent-systems", evidence: ["agent-harness.summary", "multimodal-creation.summary"] },

    { id: "task-state", label: "Task State", projects: ["agent-harness"], x: 32, y: 31, depth: 1, cluster: "runtime-control", evidence: ["resume.agent-harness"] },
    { id: "process-semantics", label: "Process Semantics", projects: ["agent-harness"], x: 50, y: 30, depth: 0, cluster: "runtime-control", evidence: ["agent-harness.sections.02"] },
    { id: "human-in-the-loop", label: "Human-in-the-Loop", projects: ["agent-harness", "session-eval", "ai-native-delivery"], x: 68, y: 30, depth: 1, cluster: "runtime-control", evidence: ["agent-harness.sections.02", "resume.agent-eval", "brief.ai-native"] },
    { id: "failure-recovery", label: "Failure Recovery", projects: ["agent-harness", "multimodal-creation"], x: 34, y: 38, depth: 0, cluster: "runtime-control", evidence: ["resume.agent-harness", "brief.multimodal"] },
    { id: "retry-cancellation", label: "Retry & Cancellation", projects: ["agent-harness"], x: 51, y: 38, depth: 2, cluster: "runtime-control", evidence: ["agent-harness.sections.04"] },
    { id: "session-replay", label: "Session Replay", projects: ["agent-harness", "session-eval"], x: 68, y: 38, depth: 0, cluster: "runtime-control", evidence: ["agent-harness.sections.04", "session-eval.sections.02"] },
    { id: "execution-trace", label: "Execution Trace", projects: ["agent-harness", "session-eval"], x: 41, y: 45, depth: 1, cluster: "runtime-control", evidence: ["agent-harness.sections.06", "session-eval.sections.03"] },
    { id: "state-synchronization", label: "State Synchronization", projects: ["agent-harness", "multimodal-creation"], x: 61, y: 45, depth: 1, cluster: "runtime-control", evidence: ["agent-harness.sections.05", "brief.multimodal"] },

    { id: "agent-evaluation", label: "Agent Evaluation", projects: ["agent-harness", "session-eval"], x: 35, y: 52, depth: 0, cluster: "evaluation", evidence: ["agent-harness.sections.06", "session-eval.summary"] },
    { id: "observability", label: "Observability", projects: ["agent-harness", "session-eval"], x: 53, y: 52, depth: 1, cluster: "evaluation", evidence: ["agent-harness.sections.02", "session-eval.summary"] },
    { id: "benchmark", label: "Benchmark", projects: ["session-eval"], x: 70, y: 52, depth: 2, cluster: "evaluation", evidence: ["resume.agent-eval"] },
    { id: "batch-filtering", label: "Batch Filtering", projects: ["session-eval"], x: 34, y: 59, depth: 1, cluster: "evaluation", evidence: ["brief.session-eval"] },
    { id: "signal-screening", label: "Signal Screening", projects: ["session-eval"], x: 52, y: 59, depth: 0, cluster: "evaluation", evidence: ["resume.agent-eval"] },
    { id: "evidence-grounding", label: "Evidence Grounding", projects: ["session-eval"], x: 69, y: 59, depth: 1, cluster: "evaluation", evidence: ["brief.session-eval"] },
    { id: "rubric-checks", label: "Rubric & Checks", projects: ["session-eval"], x: 39, y: 66, depth: 0, cluster: "evaluation", evidence: ["resume.agent-eval"] },
    { id: "llm-as-a-judge", label: "LLM-as-a-Judge", projects: ["session-eval"], x: 56, y: 66, depth: 2, cluster: "evaluation", evidence: ["resume.agent-eval"] },
    { id: "feedback-loop", label: "Feedback Loop", projects: ["agent-harness", "session-eval", "multimodal-creation"], x: 70, y: 59, depth: 0, cluster: "evaluation", evidence: ["agent-harness.sections.07", "session-eval.sections.04", "brief.multimodal"] },

    { id: "multimodal-ai", label: "Multimodal AI", projects: ["agent-harness", "multimodal-creation"], x: 33, y: 73, depth: 0, cluster: "generative-ai", evidence: ["agent-harness.summary", "multimodal-creation.summary"] },
    { id: "model-apis", label: "Model APIs", projects: ["multimodal-creation"], x: 50, y: 73, depth: 1, cluster: "generative-ai", evidence: ["resume.multimodal"] },
    { id: "generative-ai", label: "Generative AI", projects: ["multimodal-creation"], x: 67, y: 73, depth: 1, cluster: "generative-ai", evidence: ["resume.multimodal"] },
    { id: "image-generation", label: "Image Generation", projects: ["multimodal-creation"], x: 32, y: 80, depth: 2, cluster: "generative-ai", evidence: ["multimodal-creation.capabilities"] },
    { id: "video-generation", label: "Video Generation", projects: ["multimodal-creation"], x: 50, y: 80, depth: 0, cluster: "generative-ai", evidence: ["multimodal-creation.capabilities"] },
    { id: "creative-toolchain", label: "Creative Toolchain", projects: ["agent-harness", "multimodal-creation"], x: 68, y: 80, depth: 1, cluster: "generative-ai", evidence: ["resume.agent-harness", "resume.multimodal"] },
    { id: "generation-editing", label: "Generation / Editing", projects: ["agent-harness", "multimodal-creation"], x: 40, y: 87, depth: 1, cluster: "generative-ai", evidence: ["agent-harness.sections.05", "brief.multimodal"] },
    { id: "asset-context", label: "Asset Context", projects: ["agent-harness", "multimodal-creation"], x: 61, y: 87, depth: 0, cluster: "generative-ai", evidence: ["agent-harness.sections.05", "brief.multimodal"] },

    { id: "ai-coding", label: "AI Coding", projects: ["agent-harness", "ai-native-delivery"], x: 31, y: 94, depth: 0, cluster: "delivery", evidence: ["agent-harness.sections.04", "brief.ai-native"] },
    { id: "rapid-prototyping", label: "Rapid Prototyping", projects: ["ai-native-delivery"], x: 44, y: 94, depth: 1, cluster: "delivery", evidence: ["resume.ai-native"] },
    { id: "product-specification", label: "Product Specification", projects: ["ai-native-delivery"], x: 57, y: 94, depth: 2, cluster: "delivery", evidence: ["resume.ai-native"] },
    { id: "design-contract", label: "Design Contract", projects: ["ai-native-delivery"], x: 69, y: 94, depth: 0, cluster: "delivery", evidence: ["brief.ai-native"] },
    { id: "mcp", label: "MCP", projects: ["ai-native-delivery"], x: 43, y: 98, depth: 1, cluster: "delivery", evidence: ["resume.ai-native"] },
    { id: "validation-gate", label: "Validation Gate", projects: ["ai-native-delivery"], x: 61, y: 98, depth: 0, cluster: "delivery", evidence: ["resume.ai-native"] },
  ] satisfies readonly HomepageSkill[],
} as const;
