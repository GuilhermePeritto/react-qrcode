import React from "react";

export function IconButton(props: {
  ariaLabel: string;
  onClick: () => void;
  children: React.ReactNode;
  disabled?: boolean;
  title?: string;
  variant?: "light" | "dark" | "ghost";
  style?: React.CSSProperties;
}) {
  const { ariaLabel, onClick, children, disabled, title, variant, style: styleOverride } = props;
  const isDark = variant === "dark";
  const isGhost = variant === "ghost";

  return (
    <button
      type="button"
      aria-label={ariaLabel}
      title={title ?? ariaLabel}
      disabled={disabled}
      onClick={onClick}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: 32,
        height: 32,
        borderRadius: 999,
        border: isDark ? "1px solid rgba(255,255,255,0.16)" : isGhost ? "none" : "1px solid #e5e7eb",
        background: isDark ? "rgba(255,255,255,0.06)" : isGhost ? "transparent" : "#fff",
        color: isDark ? "#e5e7eb" : "#0f172a",
        cursor: disabled ? "not-allowed" : "pointer",
        transition: "transform 100ms ease, box-shadow 100ms ease, background 100ms ease, border-color 100ms ease",
        boxShadow: isGhost ? "none" : "0 1px 2px rgba(0,0,0,0.03)",
        ...(styleOverride ?? {}),
      }}
      onMouseDown={(e) => {
        if (disabled) return;
        e.currentTarget.style.transform = "scale(0.98)";
      }}
      onMouseUp={(e) => {
        e.currentTarget.style.transform = "scale(1)";
      }}
    >
      {children}
    </button>
  );
}

