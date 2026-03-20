import React, { useEffect, useMemo, useRef } from "react";
import { IconCheck, IconCopy, IconX } from "./icons";
import { copyTextToClipboard } from "./clipboard";
import { IconButton } from "./IconButton";

export function CodeModal(props: {
  open: boolean;
  title: string;
  code: string;
  implementationSnippet: string;
  onClose: () => void;
}) {
  const { open, title, code, implementationSnippet, onClose } = props;
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!open) return;

    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  const [copied, setCopied] = React.useState(false);
  const copyLabel = useMemo(() => (copied ? "Copiado!" : "Copiar implementação"), [copied]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Código: ${title}`}
      onMouseDown={(e) => {
        // Fecha apenas se o clique for fora do conteúdo.
        if (e.target === e.currentTarget) onClose();
      }}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(15, 23, 42, 0.55)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 18,
        zIndex: 50,
      }}
    >
      <div
        style={{
          width: "min(980px, 100%)",
          maxHeight: "min(86vh, 860px)",
          overflow: "hidden",
          borderRadius: 16,
          background: "#0b1220",
          border: "1px solid rgba(255,255,255,0.10)",
          boxShadow: "0 18px 60px rgba(0,0,0,0.35)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "12px 14px",
            borderBottom: "1px solid rgba(255,255,255,0.10)",
          }}
        >
          <div style={{ color: "#e5e7eb" }}>
            <div style={{ fontWeight: 800, letterSpacing: -0.2 }}>Código de exemplo</div>
            <div style={{ fontSize: 12, color: "#94a3b8", marginTop: 2 }}>{title}</div>
          </div>

          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <IconButton
              ariaLabel={copyLabel}
              title={copyLabel}
              variant="dark"
              onClick={async () => {
                await copyTextToClipboard(implementationSnippet);
                setCopied(true);
                window.setTimeout(() => setCopied(false), 1200);
              }}
            >
              <span style={{ display: "inline-flex", color: "#e5e7eb" }}>{copied ? <IconCheck /> : <IconCopy />}</span>
            </IconButton>

            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                width: 34,
                height: 34,
                borderRadius: 10,
                border: "1px solid rgba(255,255,255,0.16)",
                background: "rgba(255,255,255,0.06)",
                color: "#e5e7eb",
                cursor: "pointer",
              }}
              aria-label="Fechar"
            >
              <IconX />
            </button>
          </div>
        </div>

        <div
          style={{
            padding: 14,
            overflow: "auto",
            maxHeight: "calc(min(86vh, 860px) - 56px)",
          }}
        >
          <pre
            style={{
              margin: 0,
              background: "#0b1220",
              color: "#e5e7eb",
              fontFamily:
                'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
              fontSize: 12.5,
              lineHeight: 1.5,
              whiteSpace: "pre",
            }}
          >
            {code}
          </pre>
        </div>
      </div>
    </div>
  );
}

