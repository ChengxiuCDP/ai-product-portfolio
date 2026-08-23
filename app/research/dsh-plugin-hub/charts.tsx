import type { ReactNode } from "react";
import type {
  HubGapItem,
  HubGrowthPoint,
  HubLayer,
  HubScopeStep,
  HubScoreSegment,
} from "./content";
import styles from "./charts.module.css";

export function ChartFigure({
  title,
  caption,
  children,
}: {
  title: string;
  caption: string;
  children: ReactNode;
}) {
  return (
    <figure className={styles.figure}>
      <figcaption>{title}</figcaption>
      {children}
      <p className={styles.figureCaption}>{caption}</p>
    </figure>
  );
}

function formatNumber(value: number) {
  return value.toLocaleString("en-US");
}

export function GrowthChart({
  title,
  caption,
  points,
}: {
  title: string;
  caption: string;
  points: HubGrowthPoint[];
}) {
  const width = 640;
  const height = 220;
  const padLeft = 44;
  const padRight = 12;
  const padTop = 30;
  const padBottom = 36;
  const max = Math.max(...points.map((point) => point.value));
  const x = (index: number) =>
    padLeft + (index * (width - padLeft - padRight)) / (points.length - 1);
  const y = (value: number) =>
    height - padBottom - (value * (height - padTop - padBottom)) / max;
  const line = points
    .map(
      (point, index) =>
        (index === 0 ? "M" : "L") + x(index).toFixed(1) + "," + y(point.value).toFixed(1),
    )
    .join(" ");
  const ariaLabel =
    title +
    "：" +
    points.map((point) => point.label + " " + formatNumber(point.value)).join("，");

  return (
    <ChartFigure title={title} caption={caption}>
      <div className={styles.growthWrap}>
        <svg
          className={styles.growthSvg}
          viewBox={"0 0 " + width + " " + height}
          role="img"
          aria-label={ariaLabel}
        >
          {[0, 4000, 8000].map((tick) => (
            <g key={tick}>
              <line
                className={styles.growthGridline}
                x1={padLeft}
                x2={width - padRight}
                y1={y(tick)}
                y2={y(tick)}
              />
              <text className={styles.growthAxis} x={2} y={y(tick) + 4}>
                {formatNumber(tick)}
              </text>
            </g>
          ))}
          <line
            className={styles.growthBaseline}
            x1={padLeft}
            x2={width - padRight}
            y1={height - padBottom}
            y2={height - padBottom}
          />
          <path className={styles.growthLine} d={line} />
          {points.map((point, index) => (
            <g key={point.label}>
              <circle className={styles.growthDot} cx={x(index)} cy={y(point.value)} r={4} />
              <text
                className={styles.growthValue}
                x={x(index)}
                y={y(point.value) - 12}
                textAnchor="middle"
              >
                {formatNumber(point.value)}
              </text>
              <text
                className={styles.growthAxis}
                x={x(index)}
                y={height - 12}
                textAnchor="middle"
              >
                {point.label}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </ChartFigure>
  );
}

function GapGroup({
  label,
  items,
  empty,
}: {
  label: string;
  items: HubGapItem[];
  empty: boolean;
}) {
  return (
    <div>
      <span className={styles.gapGroupLabel}>{label}</span>
      {items.map((item) => {
        const percent = (item.value / 12) * 100;
        return (
          <div className={styles.barRow} key={item.label}>
            <span className={styles.barName}>{item.label}</span>
            <span className={styles.barTrack}>
              {empty ? (
                <span className={styles.barFillEmpty} />
              ) : (
                <span className={styles.barFill} style={{ width: percent + "%" }} />
              )}
            </span>
            <span className={styles.barValue}>{item.display}</span>
          </div>
        );
      })}
    </div>
  );
}

export function GapBars({
  title,
  caption,
  crowded,
  empty,
}: {
  title: string;
  caption: string;
  crowded: HubGapItem[];
  empty: HubGapItem[];
}) {
  return (
    <ChartFigure title={title} caption={caption}>
      <div className={styles.gapGrid}>
        <GapGroup label="拥挤功能位" items={crowded} empty={false} />
        <GapGroup label="真空功能位" items={empty} empty={true} />
      </div>
    </ChartFigure>
  );
}

export function LayerStack({
  title,
  caption,
  stages,
}: {
  title: string;
  caption: string;
  stages: HubLayer[];
}) {
  return (
    <ChartFigure title={title} caption={caption}>
      <div className={styles.layerStack}>
        {stages.map((stage) => (
          <div
            className={stage.highlight ? styles.layerHighlight : styles.layer}
            key={stage.label}
          >
            <span className={styles.layerLabel}>{stage.label}</span>
            <span className={styles.layerItems}>{stage.items.join(" · ")}</span>
            <span className={styles.layerNote}>{stage.note}</span>
          </div>
        ))}
      </div>
    </ChartFigure>
  );
}

export function ScoreStack({
  title,
  caption,
  segments,
}: {
  title: string;
  caption: string;
  segments: HubScoreSegment[];
}) {
  return (
    <ChartFigure title={title} caption={caption}>
      <div className={styles.scoreTrack}>
        {segments.map((segment) => (
          <span
            className={styles.scoreSegment}
            style={{ width: segment.width + "%" }}
            key={segment.label}
          />
        ))}
      </div>
      <div className={styles.scoreLegend}>
        {segments.map((segment) => (
          <span
            className={styles.scoreLegendItem}
            style={{ width: segment.width + "%" }}
            key={segment.label}
          >
            <span className={styles.scoreLegendValue}>{segment.value}</span>
            <span className={styles.scoreLegendLabel}>{segment.label}</span>
          </span>
        ))}
      </div>
    </ChartFigure>
  );
}

export function ScopeBars({
  title,
  caption,
  steps,
}: {
  title: string;
  caption: string;
  steps: HubScopeStep[];
}) {
  const max = Math.max(...steps.map((step) => step.value));
  return (
    <ChartFigure title={title} caption={caption}>
      <div className={styles.scopeBars}>
        {steps.map((step) => {
          const percent = (Math.sqrt(step.value) / Math.sqrt(max)) * 100;
          return (
            <div className={styles.scopeRow} key={step.index}>
              <span className={styles.scopeIndex}>{step.index}</span>
              <span className={styles.scopeName}>{step.label}</span>
              <span className={styles.scopeTrack}>
                <span className={styles.scopeFill} style={{ width: percent + "%" }} />
              </span>
              <span className={styles.scopeValue}>{formatNumber(step.value)}</span>
              <span className={styles.scopeNote}>{step.note}</span>
            </div>
          );
        })}
      </div>
    </ChartFigure>
  );
}
