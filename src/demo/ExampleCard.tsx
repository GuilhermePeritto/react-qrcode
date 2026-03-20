import React, { useMemo, useState } from "react";
import { QRCode } from "../components/QRCode";
import type { QRCodeDesign, QRCodeProps } from "../components/types";
import { copyTextToClipboard } from "./clipboard";
import { IconCheck, IconCode, IconCopy, IconEye } from "./icons";
import { IconButton } from "./IconButton";

export type ShowcaseExample = {
  key: string;
  title: string;
  description?: string;
  badge?: string;
  variant?: QRCodeProps["variant"];
  design?: QRCodeDesign;
  renderType?: QRCodeProps["type"];
  level?: QRCodeProps["level"];
};

export function ExampleCard(props: {
  example: ShowcaseExample;
  value: string;
  size: number;
  margin: number;
  baseLevel: NonNullable<QRCodeProps["level"]>;
  buildImplementationSnippet: (input: {
    value: string;
    size: number;
    margin: number;
    level: NonNullable<QRCodeProps["level"]>;
    type?: QRCodeProps["type"];
    variant?: QRCodeProps["variant"];
    design?: QRCodeDesign;
  }) => { implementation: string; full: string };
}) {
  const { example, value, size, margin, baseLevel, buildImplementationSnippet } = props;

  const level = (example.level ?? baseLevel) as NonNullable<QRCodeProps["level"]>;
  const renderType = example.renderType ?? "svg";

  const [copied, setCopied] = useState(false);
  const [showCode, setShowCode] = useState(() => {
    return renderType === "canvas";
  });

  const codePayload = useMemo(() => {
    return buildImplementationSnippet({
      value,
      size,
      margin,
      level,
      type: renderType,
      variant: example.variant,
      design: example.design,
    });
  }, [buildImplementationSnippet, example.variant, example.design, level, margin, renderType, size, value]);

  const renderImplementationWithValueHighlight = (implementation: string) => {
    // Ex.: value="https://..."
    const re = /value=(".*?"|'.*?')/;
    const match = re.exec(implementation);
    if (!match || match.index === undefined) return implementation;

    const start = match.index;
    const end = start + match[0].length;
    const before = implementation.slice(0, start);
    const highlight = implementation.slice(start, end);
    const after = implementation.slice(end);

    return (
      <>
        {before}
        <span
          style={{
            background: "#bfdbfe",
            borderRadius: 6,
            padding: "1px 6px",
          }}
        >
          {highlight}
        </span>
        {after}
      </>
    );
  };

  return (
    <div
      style={{
        border: "1px solid #e5e7eb",
        borderRadius: 16,
        padding: 16,
        background: "#fff",
        boxShadow: "0 1px 2px rgba(0,0,0,0.03)",
        minHeight: 350,
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
        <div style={{ minWidth: 0 }}>
          <div style={{ fontSize: 14, fontWeight: 900, color: "#0f172a", letterSpacing: -0.2 }}>{example.title}</div>
          {example.description ? (
            <div style={{ fontSize: 13, color: "#64748b", marginTop: 3, lineHeight: 1.35 }}>{example.description}</div>
          ) : null}

          {example.badge ? (
            <div style={{ marginTop: 8, display: "inline-flex" }}>
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 800,
                  padding: "4px 8px",
                  borderRadius: 999,
                  background: "#f1f5f9",
                  border: "1px solid #e5e7eb",
                  color: "#334155",
                }}
              >
                {example.badge}
              </span>
            </div>
          ) : null}

          {/* badge acima substitui o layout anterior com flex */}
          {/* mantém espaço visual quando não há descrição/badge */}
          {!example.description && !example.badge ? <div style={{ height: 16 }} /> : null}
        </div>

        <div style={{ display: "flex", gap: 8, flexShrink: 0 }}>
          <IconButton
            ariaLabel={copied ? "Copiado!" : "Copiar implementação"}
            title={copied ? "Copiado!" : "Copiar implementação"}
            variant="ghost"
            onClick={async () => {
              await copyTextToClipboard(codePayload.implementation);
              setCopied(true);
              window.setTimeout(() => setCopied(false), 1200);
            }}
            style={
              copied
                ? {
                    border: "2px solid #8b5cf6",
                    background: "#f5f3ff",
                    color: "#10b981",
                    boxShadow: "0 0 0 2px rgba(139,92,246,0.18)",
                  }
                : undefined
            }
          >
            {copied ? <IconCheck /> : <IconCopy />}
          </IconButton>

          <IconButton
            ariaLabel={showCode ? "Ocultar código" : "Ver código"}
            title={showCode ? "Ocultar código" : "Ver código"}
            variant="ghost"
            onClick={() => setShowCode((prev) => !prev)}
          >
            {showCode ? <IconEye /> : <IconCode />}
          </IconButton>
        </div>
      </div>

      {showCode ? (
        <div
          style={{
            marginTop: 12,
            borderRadius: 12,
            border: "1px solid rgba(15, 23, 42, 0.10)",
            background: "#f1f5f9",
            color: "#0f172a",
            flex: 1,
            minHeight: 210,
            overflow: "hidden",
          }}
        >
          <pre
            style={{
              margin: 0,
              padding: 12,
              height: "100%",
              overflow: "auto",
              fontFamily:
                'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
              fontSize: 12.5,
              lineHeight: 1.45,
              whiteSpace: "pre-wrap",
              wordBreak: "break-word",
            }}
          >
            {/* Mostra apenas o componente do QR (snippet), não o “arquivo completo”. */}
            {renderImplementationWithValueHighlight(codePayload.implementation)}
          </pre>
        </div>
      ) : (
        <div
          style={{
            marginTop: 12,
            borderRadius: 12,
            background: "#fff",
            padding: 12,
            border: "1px solid rgba(15, 23, 42, 0.06)",
            flex: 1,
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: 210 }}>
            <QRCode
              value={value}
              size={size}
              margin={margin}
              level={level}
              type={renderType}
              aria-label={`QR ${example.title}`}
              {...(example.variant === "custom"
                ? { variant: "custom" as const, design: example.design as QRCodeDesign }
                : { variant: example.variant })}
            />
          </div>
        </div>
      )}
    </div>
  );
}

