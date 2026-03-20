import React, { useId, useMemo } from "react";
import type { QRCodeProps } from "./types";
import { useQRCode } from "../hooks/useQRCode";
import { buildQrRenderPlan } from "./buildQrRenderPlan";
import { getCornerFrameSegments, getDashedPattern } from "./renderShared";
import type { QrRenderPlan } from "./renderTypes";
import { resolveQRCodeDesign } from "./resolveQRCodeDesign";

type QRCodeSvgProps = QRCodeProps;

export const QRCodeSvg: React.FC<QRCodeSvgProps> = ({
  value,
  size = 128,
  margin = 4,
  color,
  foregroundColor = "#000000",
  backgroundColor = "#ffffff",
  level = "M",
  variant,
  design,
  className,
  style,
  "aria-label": ariaLabel,
}) => {
  const { matrix, error } = useQRCode({ value, level });
  const resolvedDesign = useMemo(
    () => resolveQRCodeDesign(variant, design, color),
    [variant, design, color],
  );

  const plan: QrRenderPlan | null = useMemo(() => {
    const moduleCount = matrix.length || 0;
    if (moduleCount === 0) {
      return null;
    }
    return buildQrRenderPlan({
      matrix,
      sizePx: size,
      marginModules: margin,
      foregroundColor,
      backgroundColor,
      design: resolvedDesign,
    });
  }, [matrix, size, margin, foregroundColor, backgroundColor, resolvedDesign]);

  if (!plan) {
    // Fallback visual para evitar QR “em branco” quando a geração falhar.
    return (
      <svg
        role="img"
        aria-label={ariaLabel ?? `QR code for: ${value}`}
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className={className}
        style={style}
      >
        <rect x={0} y={0} width={size} height={size} fill={backgroundColor} />
        <rect x={1} y={1} width={size - 2} height={size - 2} fill="none" stroke="#ef4444" strokeWidth={2} />
        {error && (
          <text
            x={size / 2}
            y={size / 2}
            textAnchor="middle"
            dominantBaseline="middle"
            fill="#ef4444"
            fontSize={Math.max(10, Math.floor(size * 0.12))}
          >
            QR erro
          </text>
        )}
      </svg>
    );
  }

  const clipId = useId().replace(/:/g, "");
  const shapeClipId = `${clipId}-shape`;
  const dash =
    plan.cornerFrame?.style === "dashed"
      ? getDashedPattern(plan.cornerFrame.widthModules)
      : undefined;
  const cornerSegments = plan.cornerFrame
    ? getCornerFrameSegments({
        totalModules: plan.totalModules,
        offsetModules: plan.cornerFrame.offsetModules,
        lengthModules: plan.cornerFrame.lengthModules,
        radius: plan.cornerFrame.radius,
      })
    : undefined;

  return (
    <svg
      role="img"
      aria-label={ariaLabel ?? `QR code for: ${value}`}
      width={size}
      height={size}
      viewBox={`0 0 ${plan.totalModules} ${plan.totalModules}`}
      className={className}
      style={style}
    >
      {plan.shapeKind === "circle" && plan.shapeRadius !== undefined ? (
        <circle
          cx={plan.totalModules / 2}
          cy={plan.totalModules / 2}
          r={plan.shapeRadius}
          fill={plan.backgroundColor}
        />
      ) : plan.shapeKind === "rounded" && plan.shapeRadius !== undefined ? (
        <rect
          x={0}
          y={0}
          width={plan.totalModules}
          height={plan.totalModules}
          rx={plan.shapeRadius}
          ry={plan.shapeRadius}
          fill={plan.backgroundColor}
        />
      ) : (
        <rect x={0} y={0} width={plan.totalModules} height={plan.totalModules} fill={plan.backgroundColor} />
      )}

      {plan.frame && (
        plan.shapeKind === "circle" && plan.shapeRadius !== undefined ? (
          <circle
            cx={plan.totalModules / 2}
            cy={plan.totalModules / 2}
            r={Math.max(0, plan.shapeRadius - plan.frame.widthModules / 2)}
            fill="none"
            stroke={plan.frame.color}
            strokeWidth={plan.frame.widthModules}
          />
        ) : (
          <rect
            x={0}
            y={0}
            width={plan.totalModules}
            height={plan.totalModules}
            fill="none"
            stroke={plan.frame.color}
            strokeWidth={plan.frame.widthModules}
            rx={plan.frame.radius}
            ry={plan.frame.radius}
          />
        )
      )}

      {plan.cornerFrame && (
        <g
          fill="none"
          stroke={plan.cornerFrame.color}
          strokeWidth={plan.cornerFrame.widthModules}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={dash}
        >
          {cornerSegments && (
            <>
              <path d={`M ${cornerSegments.topLeft.h.x1} ${cornerSegments.topLeft.h.y1} H ${cornerSegments.topLeft.h.x2}`} />
              <path d={`M ${cornerSegments.topLeft.v.x1} ${cornerSegments.topLeft.v.y1} V ${cornerSegments.topLeft.v.y2}`} />
              <path d={`M ${cornerSegments.topRight.h.x1} ${cornerSegments.topRight.h.y1} H ${cornerSegments.topRight.h.x2}`} />
              <path d={`M ${cornerSegments.topRight.v.x1} ${cornerSegments.topRight.v.y1} V ${cornerSegments.topRight.v.y2}`} />
              <path d={`M ${cornerSegments.bottomLeft.h.x1} ${cornerSegments.bottomLeft.h.y1} H ${cornerSegments.bottomLeft.h.x2}`} />
              <path d={`M ${cornerSegments.bottomLeft.v.x1} ${cornerSegments.bottomLeft.v.y1} V ${cornerSegments.bottomLeft.v.y2}`} />
              <path d={`M ${cornerSegments.bottomRight.h.x1} ${cornerSegments.bottomRight.h.y1} H ${cornerSegments.bottomRight.h.x2}`} />
              <path d={`M ${cornerSegments.bottomRight.v.x1} ${cornerSegments.bottomRight.v.y1} V ${cornerSegments.bottomRight.v.y2}`} />
            </>
          )}
        </g>
      )}

      <defs>
        <clipPath id={shapeClipId}>
          {plan.shapeKind === "circle" && plan.shapeRadius !== undefined ? (
            <circle cx={plan.totalModules / 2} cy={plan.totalModules / 2} r={plan.shapeRadius} />
          ) : plan.shapeKind === "rounded" && plan.shapeRadius !== undefined ? (
            <rect
              x={0}
              y={0}
              width={plan.totalModules}
              height={plan.totalModules}
              rx={plan.shapeRadius}
              ry={plan.shapeRadius}
            />
          ) : (
            <rect x={0} y={0} width={plan.totalModules} height={plan.totalModules} />
          )}
        </clipPath>
      </defs>

      <g clipPath={`url(#${shapeClipId})`}>
      {plan.finderRings.map((f, idx) => (
        <g key={`finder-${f.x}-${f.y}-${idx}`}>
          <rect
            x={f.x}
            y={f.y}
            width={f.size}
            height={f.size}
            rx={f.outerRadius}
            ry={f.outerRadius}
            fill={f.color}
          />
          <rect
            x={f.x + 1}
            y={f.y + 1}
            width={f.size - 2}
            height={f.size - 2}
            rx={Math.max(0, f.outerRadius - 0.5)}
            ry={Math.max(0, f.outerRadius - 0.5)}
            fill={plan.backgroundColor}
          />
          <rect
            x={f.x + f.innerOffset}
            y={f.y + f.innerOffset}
            width={f.innerSize}
            height={f.innerSize}
            rx={f.innerRadius}
            ry={f.innerRadius}
            fill={f.color}
          />
        </g>
      ))}

      {plan.modules.map((m) => {
        const x0 = m.x + m.inset / 2;
        const y0 = m.y + m.inset / 2;
        if (m.shape === "square") {
          return (
            <rect
              key={`m-${m.x}-${m.y}`}
              x={x0}
              y={y0}
              width={m.w}
              height={m.w}
              fill={m.color}
            />
          );
        }
        if (m.shape === "rounded") {
          return (
            <rect
              key={`m-${m.x}-${m.y}`}
              x={x0}
              y={y0}
              width={m.w}
              height={m.w}
              rx={m.cornerRadius}
              ry={m.cornerRadius}
              fill={m.color}
            />
          );
        }
        if (m.shape === "connectedSquircle") {
          const join = 0.22;
          const left = m.wDir ? x0 - join : x0;
          const top = m.n ? y0 - join : y0;
          const right = m.e ? x0 + m.w + join : x0 + m.w;
          const bottom = m.s ? y0 + m.w + join : y0 + m.w;
          const width = right - left;
          const height = bottom - top;
          // Menos arredondamento nas “pontas” (poucos vizinhos).
          const neighborCount =
            (m.n ? 1 : 0) +
            (m.e ? 1 : 0) +
            (m.s ? 1 : 0) +
            (m.wDir ? 1 : 0);
          const tipFactor = 0.25 + 0.75 * (neighborCount / 4);
          const rr = Math.min(width, height) * 0.32 * tipFactor;
          return (
            <rect
              key={`m-${m.x}-${m.y}`}
              x={left}
              y={top}
              width={width}
              height={height}
              rx={rr}
              ry={rr}
              fill={m.color}
            />
          );
        }
        if (m.shape === "connectedSquare") {
          const join = 0.22;
          const left = m.wDir ? x0 - join : x0;
          const top = m.n ? y0 - join : y0;
          const right = m.e ? x0 + m.w + join : x0 + m.w;
          const bottom = m.s ? y0 + m.w + join : y0 + m.w;
          const width = right - left;
          const height = bottom - top;
          return (
            <rect
              key={`m-${m.x}-${m.y}`}
              x={left}
              y={top}
              width={width}
              height={height}
              fill={m.color}
            />
          );
        }
        if (m.shape === "connectedBlob") {
          const c = 0.5;
          const r = 0.34;
          return (
            <g key={`m-${m.x}-${m.y}`} fill={m.color}>
              <circle cx={m.x + c} cy={m.y + c} r={r} />
              {m.e ? <rect x={m.x + c} y={m.y + c - r * 0.55} width={0.5} height={r * 1.1} /> : null}
              {m.s ? <rect x={m.x + c - r * 0.55} y={m.y + c} width={r * 1.1} height={0.5} /> : null}
            </g>
          );
        }
        // dot/circle
        return <circle key={`m-${m.x}-${m.y}`} cx={m.x + 0.5} cy={m.y + 0.5} r={m.r} fill={m.color} />;
      })}
      </g>

      {plan.logo && (
        <>
          {/* Safe zone background (para “escavar”/substituir módulos) */}
          {plan.logo.holeShape === "circle" ? (
            <circle cx={plan.logo.cx} cy={plan.logo.cy} r={plan.logo.holeSize / 2} fill={plan.logo.backgroundColor} />
          ) : (
            <rect
              x={plan.logo.cx - plan.logo.holeSize / 2}
              y={plan.logo.cy - plan.logo.holeSize / 2}
              width={plan.logo.holeSize}
              height={plan.logo.holeSize}
              fill={plan.logo.backgroundColor}
              rx={plan.logo.holeShape === "rounded" ? plan.logo.holeRadius : 0}
              ry={plan.logo.holeShape === "rounded" ? plan.logo.holeRadius : 0}
            />
          )}

          {plan.logo.border && (
            plan.logo.holeShape === "circle" ? (
              <circle
                cx={plan.logo.cx}
                cy={plan.logo.cy}
                r={plan.logo.holeSize / 2}
                fill="none"
                stroke={plan.logo.border.color}
                strokeWidth={plan.logo.border.widthModules}
              />
            ) : (
              <rect
                x={plan.logo.cx - plan.logo.holeSize / 2}
                y={plan.logo.cy - plan.logo.holeSize / 2}
                width={plan.logo.holeSize}
                height={plan.logo.holeSize}
                fill="none"
                stroke={plan.logo.border.color}
                strokeWidth={plan.logo.border.widthModules}
                rx={plan.logo.holeShape === "rounded" ? plan.logo.holeRadius : 0}
                ry={plan.logo.holeShape === "rounded" ? plan.logo.holeRadius : 0}
              />
            )
          )}

          <defs>
            <clipPath id={clipId}>
              {plan.logo.holeShape === "circle" ? (
                <circle cx={plan.logo.cx} cy={plan.logo.cy} r={plan.logo.holeSize / 2} />
              ) : (
                <rect
                  x={plan.logo.cx - plan.logo.holeSize / 2}
                  y={plan.logo.cy - plan.logo.holeSize / 2}
                  width={plan.logo.holeSize}
                  height={plan.logo.holeSize}
                  rx={plan.logo.holeShape === "rounded" ? plan.logo.holeRadius : 0}
                  ry={plan.logo.holeShape === "rounded" ? plan.logo.holeRadius : 0}
                />
              )}
            </clipPath>
          </defs>

          <image
            href={plan.logo.src}
            x={plan.logo.imageX}
            y={plan.logo.imageY}
            width={plan.logo.imageSize}
            height={plan.logo.imageSize}
            preserveAspectRatio="xMidYMid slice"
            clipPath={`url(#${clipId})`}
          />
        </>
      )}
    </svg>
  );
};

