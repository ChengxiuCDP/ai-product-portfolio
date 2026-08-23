"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { CapabilityFieldCanvas } from "./capability-field-canvas";
import { type Project } from "./content";
import { homeCapabilityField, type HomepageProjectSlug } from "./home-capability-field.data";

type RelationshipFocus =
  | { kind: "skill"; id: string; locked: boolean }
  | { kind: "project"; slug: HomepageProjectSlug }
  | null;

function clamp(value: number) {
  return Math.min(1, Math.max(0, value));
}

export function HomeCapabilityScene({ projects }: { projects: Project[] }) {
  const sceneRef = useRef<HTMLElement>(null);
  const frameRef = useRef<number | null>(null);
  const [progress, setProgress] = useState(0);
  const [lockedSkillId, setLockedSkillId] = useState<string | null>(null);
  const [previewFocus, setPreviewFocus] = useState<RelationshipFocus>(null);

  useEffect(() => {
    const updateProgress = () => {
      frameRef.current = null;
      const scene = sceneRef.current;
      if (!scene) return;
      const rect = scene.getBoundingClientRect();
      const scrollRange = Math.max(1, rect.height - window.innerHeight);
      setProgress(clamp(-rect.top / scrollRange));
    };
    const requestUpdate = () => {
      if (frameRef.current === null) frameRef.current = window.requestAnimationFrame(updateProgress);
    };
    requestUpdate();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    return () => {
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      if (frameRef.current !== null) window.cancelAnimationFrame(frameRef.current);
    };
  }, []);

  const focus = useMemo<RelationshipFocus>(() => (
    lockedSkillId ? { kind: "skill", id: lockedSkillId, locked: true } : previewFocus
  ), [lockedSkillId, previewFocus]);
  const activeSkill = focus?.kind === "skill"
    ? homeCapabilityField.skills.find((skill) => skill.id === focus.id) ?? null
    : null;
  const activeProjectSlugs = useMemo(() => {
    if (activeSkill) return new Set(activeSkill.projects);
    if (focus?.kind === "project") return new Set([focus.slug]);
    return new Set(projects.map((project) => project.slug));
  }, [activeSkill, focus, projects]);
  const activeSkills = useMemo(() => {
    if (activeSkill) return new Set([activeSkill.id]);
    if (focus?.kind !== "project") return new Set(homeCapabilityField.skills.map((skill) => skill.id));
    return new Set(homeCapabilityField.skills
      .filter((skill) => skill.projects.includes(focus.slug))
      .map((skill) => skill.id));
  }, [activeSkill, focus]);

  const sceneStyle = { "--scene-progress": progress.toFixed(3) } as CSSProperties;
  const activeLabel = activeSkill
    ? `正在查看：${activeSkill.label}`
    : focus?.kind === "project"
      ? `正在查看：${projects.find((project) => project.slug === focus.slug)?.title ?? "项目"}`
      : "选择一个词，查看它在哪些项目中被实践";

  return (
    <section
      className="home-capability-scene"
      id="work"
      ref={sceneRef}
      style={sceneStyle}
      aria-labelledby="capability-field-title"
    >
      <div className="home-capability-scene__sticky">
        <div className="home-capability-scene__intro">
          <p className="eyebrow">SELECTED WORK / 01</p>
          <h2 id="capability-field-title">重点项目</h2>
        </div>

        <div className="capability-field" aria-label="能力与重点项目关系图">
          <CapabilityFieldCanvas
            projects={homeCapabilityField.projectAnchors}
            progress={progress}
            skills={homeCapabilityField.skills}
          />
          <div className="capability-field__legend" aria-live="polite">
            <span>{activeLabel}</span>
            {lockedSkillId ? (
              <button type="button" onClick={() => setLockedSkillId(null)}>清除选择</button>
            ) : null}
          </div>

          <svg className="capability-field__links" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            {homeCapabilityField.skills.flatMap((skill) => skill.projects.map((projectSlug) => {
              const projectPosition = homeCapabilityField.projectAnchors[projectSlug];
              const isActive = activeSkill?.id === skill.id || (focus?.kind === "project" && focus.slug === projectSlug && skill.projects.includes(projectSlug));
              return <line className={isActive ? "is-active" : ""} key={`${skill.id}-${projectSlug}`} x1={skill.x} y1={skill.y} x2={projectPosition.x} y2={projectPosition.y} />;
            }))}
          </svg>

          <div className="capability-field__clusters" aria-hidden="true">
            {homeCapabilityField.clusters.map((cluster) => <span className={`capability-cluster capability-cluster--${cluster.id}`} key={cluster.id}>{cluster.label}</span>)}
          </div>

          <div className="capability-field__skills" aria-label="能力词">
            {homeCapabilityField.skills.map((skill) => {
              const isCurrent = focus?.kind === "skill" && focus.id === skill.id;
              const isRelated = activeSkills.has(skill.id);
              return (
                <button
                  aria-pressed={lockedSkillId === skill.id}
                  className={`capability-skill capability-skill--depth-${skill.depth}${isCurrent ? " is-active" : ""}${!isRelated ? " is-dim" : ""}`}
                  key={skill.id}
                  onBlur={() => { if (!lockedSkillId) setPreviewFocus(null); }}
                  onClick={() => setLockedSkillId((current) => current === skill.id ? null : skill.id)}
                  onFocus={() => { if (!lockedSkillId) setPreviewFocus({ kind: "skill", id: skill.id, locked: false }); }}
                  onPointerEnter={() => { if (!lockedSkillId) setPreviewFocus({ kind: "skill", id: skill.id, locked: false }); }}
                  onPointerLeave={() => { if (!lockedSkillId) setPreviewFocus(null); }}
                  style={{ "--skill-x": `${skill.x}%`, "--skill-y": `${skill.y}%` } as CSSProperties}
                  type="button"
                >
                  {skill.label}
                </button>
              );
            })}
          </div>

          <div className="capability-field__mobile-clusters" aria-label="能力词">
            {homeCapabilityField.clusters.map((cluster) => (
              <section key={cluster.id}>
                <p>{cluster.label}</p>
                <div>
                  {homeCapabilityField.skills.filter((skill) => skill.cluster === cluster.id).map((skill) => {
                    const isCurrent = focus?.kind === "skill" && focus.id === skill.id;
                    const isRelated = activeSkills.has(skill.id);
                    return (
                      <button
                        aria-pressed={lockedSkillId === skill.id}
                        className={`capability-skill${isCurrent ? " is-active" : ""}${!isRelated ? " is-dim" : ""}`}
                        key={skill.id}
                        onBlur={() => { if (!lockedSkillId) setPreviewFocus(null); }}
                        onClick={() => setLockedSkillId((current) => current === skill.id ? null : skill.id)}
                        onFocus={() => { if (!lockedSkillId) setPreviewFocus({ kind: "skill", id: skill.id, locked: false }); }}
                        type="button"
                      >
                        {skill.label}
                      </button>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>

          <div className="capability-field__projects" aria-label="重点项目">
            {projects.map((project) => {
              const projectSlug = project.slug as HomepageProjectSlug;
              const isActive = activeProjectSlugs.has(project.slug);
              const isRelated = activeSkill?.projects.includes(projectSlug) ?? false;
              const position = homeCapabilityField.projectAnchors[projectSlug];
              return (
                <Link
                  className={`capability-project capability-project--depth-${position.depth}${isActive ? " is-active" : " is-dim"}${isRelated ? " is-related" : ""}`}
                  href={`/projects/${project.slug}`}
                  key={project.slug}
                  onBlur={() => { if (!lockedSkillId) setPreviewFocus(null); }}
                  onFocus={() => { if (!lockedSkillId) setPreviewFocus({ kind: "project", slug: projectSlug }); }}
                  onPointerEnter={() => { if (!lockedSkillId) setPreviewFocus({ kind: "project", slug: projectSlug }); }}
                  onPointerLeave={() => { if (!lockedSkillId) setPreviewFocus(null); }}
                  style={{ "--project-x": `${position.x}%`, "--project-y": `${position.y}%` } as CSSProperties}
                >
                  <span className="capability-project__meta">{project.index}</span>
                  <strong>{project.title}</strong>
                  <span className="capability-project__subtitle">{project.subtitle}</span>
                  <p>{project.summary}</p>
                  <span className="capability-project__link">进入案例 ↗</span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
