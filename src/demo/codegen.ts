import type { ErrorCorrectionLevel, QRCodeDesign, QRCodeProps, QRCodeRenderType } from "../components/types";

function escapeJsString(input: string): string {
  // JSON.stringify já faz o escape correto (inclui aspas).
  return JSON.stringify(input);
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && Object.getPrototypeOf(value) === Object.prototype;
}

function isIdentifierLike(key: string): boolean {
  return /^[A-Za-z_$][A-Za-z0-9_$]*$/.test(key);
}

function printJsValue(value: unknown, indentLevel: number): string {
  const indent = "  ".repeat(indentLevel);
  const nextIndent = "  ".repeat(indentLevel + 1);

  if (typeof value === "string") return escapeJsString(value);
  if (typeof value === "number" || typeof value === "boolean") return String(value);
  if (value === null) return "null";

  if (Array.isArray(value)) {
    if (value.length === 0) return "[]";
    const items = value.map((v) => `${nextIndent}${printJsValue(v, indentLevel + 1)}`);
    return `[\n${items.join(",\n")}\n${indent}]`;
  }

  if (isPlainObject(value)) {
    const entries = Object.entries(value);
    if (entries.length === 0) return "{}";
    const lines = entries.map(([k, v]) => {
      const keyCode = isIdentifierLike(k) ? k : escapeJsString(k);
      return `${nextIndent}${keyCode}: ${printJsValue(v, indentLevel + 1)}`;
    });
    return `{\n${lines.join(",\n")}\n${indent}}`;
  }

  // Para qualquer coisa inesperada, cai em JSON.
  return escapeJsString(String(value));
}

export type QrSnippetInput = {
  value: string;
  size: number;
  margin: number;
  level: ErrorCorrectionLevel;
  type?: QRCodeRenderType;
  variant?: QRCodeProps["variant"];
  design?: QRCodeDesign;
};

export function buildQrImplementationSnippet(input: QrSnippetInput): string {
  const props: string[] = [];

  // Mantém o snippet o mais "curto" e copiável possível (parecido com as imagens da demo).
  props.push(`value=${escapeJsString(input.value)}`);
  props.push(`size={${input.size}}`);

  if (input.margin !== 4) {
    props.push(`margin={${input.margin}}`);
  }

  if (input.level !== "M") {
    props.push(`level=${escapeJsString(input.level)}`);
  }

  if (input.type && input.type !== "svg") {
    props.push(`type=${escapeJsString(input.type)}`);
  }

  if (input.variant) {
    props.push(`variant=${escapeJsString(input.variant)}`);
  }

  if (input.design) {
    props.push(`design=${printJsValue(input.design, 1)}`);
  }

  return `<QRCode ${props.join(" ")} />`;
}

export function buildQrFullExampleCode(input: QrSnippetInput & { exampleTitle?: string }): string {
  const exampleTitle = input.exampleTitle ?? "Example";
  const implementation = buildQrImplementationSnippet(input);

  // O snippet deve ser o mais “copiável” possível sem dependências externas.
  // Se houver `design.logo.src` (data URL), ele será embutido no próprio snippet.
  return `import React from "react";
import { QRCode } from "react-qrcode";

export function ${exampleTitle.replace(/[^A-Za-z0-9_]/g, "") || "Example"}() {
  return (
    ${implementation}
  );
}
`;
}

