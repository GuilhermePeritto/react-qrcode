import React, { useMemo, useState } from "react";
import { useQRCode } from "../hooks/useQRCode";
import type { ErrorCorrectionLevel, QRCodeDesign, QRCodeProps } from "../components/types";
import { ExampleCard, type ShowcaseExample } from "./ExampleCard";
import { buildShowcaseExamples } from "./showcaseData";
import { buildQrFullExampleCode, buildQrImplementationSnippet } from "./codegen";

export function DemoShowcasePage() {
  const [value, setValue] = useState("https://lovable.dev");

  const baseLevel: NonNullable<QRCodeProps["level"]> = "M";
  const levelForGeneration = baseLevel as ErrorCorrectionLevel;
  const gallerySize = 180;
  const margin = 4;

  const showEmptyWarning = value.trim().length === 0;
  const safeValue = showEmptyWarning ? " " : value;

  const { error } = useQRCode({ value: safeValue, level: levelForGeneration });
  const examples = useMemo<ShowcaseExample[]>(() => buildShowcaseExamples(), []);

  const buildImplementationSnippet = useMemo(() => {
    return (input: {
      value: string;
      size: number;
      margin: number;
      level: NonNullable<QRCodeProps["level"]>;
      type?: QRCodeProps["type"];
      variant?: QRCodeProps["variant"];
      design?: QRCodeDesign;
    }) => {
      const implementation = buildQrImplementationSnippet({
        value: input.value,
        size: input.size,
        margin: input.margin,
        level: input.level,
        type: input.type,
        variant: input.variant,
        design: input.design,
      });

      const full = buildQrFullExampleCode({
        value: input.value,
        size: input.size,
        margin: input.margin,
        level: input.level,
        type: input.type,
        variant: input.variant,
        design: input.design,
        exampleTitle: "Example",
      });

      return { implementation, full };
    };
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f8fafc",
        color: "#0f172a",
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen, Ubuntu, Cantarell, "Helvetica Neue", Arial, sans-serif',
        padding: 22,
      }}
    >
      <div style={{ maxWidth: 1060, margin: "0 auto" }}>
        <div style={{ paddingTop: 6 }}>
          <div>
            <div style={{ fontSize: 18, fontWeight: 900, letterSpacing: -0.2 }}>QR Code Showcase</div>
            <div style={{ fontSize: 13, color: "#475569", marginTop: 4, lineHeight: 1.4 }}>
              Explore diferentes estilos de QR Code. Insira seu link e visualize ou copie o código de cada variação.
            </div>
          </div>

          <div style={{ marginTop: 14 }}>
            <div
              style={{
                maxWidth: 560,
                display: "flex",
                alignItems: "center",
                gap: 10,
                border: "1px solid #e5e7eb",
                borderRadius: 999,
                background: "#fff",
                padding: "10px 14px",
              }}
            >
              <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", color: "#64748b" }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M10 13a5 5 0 0 1 0-7l1.5-1.5a5 5 0 0 1 7 7L17 13" />
                  <path d="M14 11a5 5 0 0 1 0 7L12.5 19.5a5 5 0 0 1-7-7L7 11" />
                </svg>
              </span>
              <input
                type="text"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                placeholder="https://example.com"
                style={{
                  width: "100%",
                  fontFamily: "inherit",
                  border: "none",
                  outline: "none",
                  background: "transparent",
                  color: "#0f172a",
                  fontSize: 14,
                }}
              />
            </div>

            {showEmptyWarning && (
              <div style={{ marginTop: 8, color: "#b45309", fontSize: 13 }}>
                Campo vazio: mostrando um QR de exemplo para manter a demo ativa.
              </div>
            )}

            {error && (
              <div style={{ marginTop: 8, color: "#b91c1c", fontSize: 13 }}>
                {error.message}
              </div>
            )}
          </div>
        </div>

        <div style={{ marginTop: 18 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 12 }}>
            <div>
              <div style={{ fontSize: 16, fontWeight: 900, letterSpacing: -0.2 }}>Estilos</div>
              <div style={{ fontSize: 12, color: "#64748b", marginTop: 3 }}>
                Cada cartão usa `variant` (sem libs externas). Botões: copiar implementação e ver o código.
              </div>
            </div>

            <div style={{ fontSize: 12, color: "#64748b" }}>SVG e Canvas</div>
          </div>

          <div style={{ marginTop: 14, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 18 }}>
            {examples.map((example) => (
              <ExampleCard
                key={example.key}
                example={example}
                value={safeValue}
                size={gallerySize}
                margin={margin}
                baseLevel={baseLevel}
                buildImplementationSnippet={buildImplementationSnippet}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

