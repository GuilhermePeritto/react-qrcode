import React, { useEffect, useMemo, useRef, useState } from "react";
import type { QRCodeProps } from "./types";
import { useQRCode } from "../hooks/useQRCode";
import { buildQrRenderPlan } from "./buildQrRenderPlan";
import { getCornerFrameSegments } from "./renderShared";
import { resolveQRCodeDesign } from "./resolveQRCodeDesign";

type QRCodeCanvasProps = QRCodeProps;

export const QRCodeCanvas: React.FC<QRCodeCanvasProps> = ({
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
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [logoImage, setLogoImage] = useState<HTMLImageElement | null>(null);
  const resolvedDesign = useMemo(
    () => resolveQRCodeDesign(variant, design, color),
    [variant, design, color],
  );

  const plan = useMemo(() => {
    if (!matrix || matrix.length === 0) return null;
    return buildQrRenderPlan({
      matrix,
      sizePx: size,
      marginModules: margin,
      foregroundColor,
      backgroundColor,
      design: resolvedDesign,
    });
  }, [matrix, size, margin, foregroundColor, backgroundColor, resolvedDesign]);

  useEffect(() => {
    if (!plan?.logo) {
      setLogoImage(null);
      return;
    }

    const src = plan.logo.src;
    if (!src) {
      setLogoImage(null);
      return;
    }

    let active = true;
    const img = new Image();
    // Para URLs remotas (quando o servidor permite). Para data URLs, não faz diferença.
    img.crossOrigin = "anonymous";
    img.onload = () => {
      if (!active) return;
      setLogoImage(img);
    };
    img.onerror = () => {
      if (!active) return;
      setLogoImage(null);
    };
    img.src = src;

    return () => {
      active = false;
    };
  }, [plan?.logo?.src]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = size;
    canvas.height = size;

    // Fallback visual quando a geração falha.
    if (matrix.length === 0) {
      ctx.fillStyle = backgroundColor;
      ctx.fillRect(0, 0, size, size);
      ctx.strokeStyle = "#ef4444";
      ctx.lineWidth = 2;
      ctx.strokeRect(1, 1, size - 2, size - 2);

      if (error) {
        ctx.fillStyle = "#ef4444";
        ctx.font = `bold ${Math.max(10, Math.floor(size * 0.12))}px sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("QR erro", size / 2, size / 2);
      }

      return;
    }

    if (!plan) return;
    const ms = plan.moduleSizePx;

    const drawRoundedRect = (x: number, y: number, w: number, h: number, r: number) => {
      const radius = Math.min(r, w / 2, h / 2);
      ctx.beginPath();
      ctx.moveTo(x + radius, y);
      ctx.arcTo(x + w, y, x + w, y + h, radius);
      ctx.arcTo(x + w, y + h, x, y + h, radius);
      ctx.arcTo(x, y + h, x, y, radius);
      ctx.arcTo(x, y, x + w, y, radius);
      ctx.closePath();
    };

    // Limpa e pinta o fundo de acordo com o shape global.
    ctx.clearRect(0, 0, size, size);
    ctx.fillStyle = plan.backgroundColor;
    if (plan.shapeKind === "circle" && plan.shapeRadius !== undefined) {
      const cx = (plan.totalModules / 2) * ms;
      const cy = (plan.totalModules / 2) * ms;
      ctx.beginPath();
      ctx.arc(cx, cy, plan.shapeRadius * ms, 0, Math.PI * 2);
      ctx.fill();
    } else if (plan.shapeKind === "rounded" && plan.shapeRadius !== undefined) {
      drawRoundedRect(0, 0, plan.totalModules * ms, plan.totalModules * ms, plan.shapeRadius * ms);
      ctx.fill();
    } else {
      ctx.fillRect(0, 0, size, size);
    }

    // Clipping global da forma (square/rounded/circle)
    ctx.save();
    if (plan.shapeKind === "circle" && plan.shapeRadius !== undefined) {
      const rPx = plan.shapeRadius * ms;
      const cx = (plan.totalModules / 2) * ms;
      const cy = (plan.totalModules / 2) * ms;
      ctx.beginPath();
      ctx.arc(cx, cy, rPx, 0, Math.PI * 2);
      ctx.clip();
    } else if (plan.shapeKind === "rounded" && plan.shapeRadius !== undefined) {
      const rPx = plan.shapeRadius * ms;
      drawRoundedRect(0, 0, plan.totalModules * ms, plan.totalModules * ms, rPx);
      ctx.clip();
    }

    // Módulos
    for (const f of plan.finderRings) {
      const fx = f.x * ms;
      const fy = f.y * ms;
      const outerSize = f.size * ms;
      const midSize = (f.size - 2) * ms;
      const innerSize = f.innerSize * ms;

      ctx.fillStyle = f.color;
      drawRoundedRect(fx, fy, outerSize, outerSize, f.outerRadius * ms);
      ctx.fill();

      ctx.fillStyle = plan.backgroundColor;
      drawRoundedRect(fx + ms, fy + ms, midSize, midSize, Math.max(0, (f.outerRadius - 0.5) * ms));
      ctx.fill();

      ctx.fillStyle = f.color;
      drawRoundedRect(
        (f.x + f.innerOffset) * ms,
        (f.y + f.innerOffset) * ms,
        innerSize,
        innerSize,
        f.innerRadius * ms,
      );
      ctx.fill();
    }

    for (const m of plan.modules) {
      ctx.fillStyle = m.color;
      const px = m.x * ms;
      const py = m.y * ms;
      const insetPx = (m.inset / 2) * ms;

      if (m.shape === "square") {
        ctx.fillRect(px + insetPx, py + insetPx, m.w * ms, m.w * ms);
        continue;
      }

      if (m.shape === "rounded") {
        drawRoundedRect(px + insetPx, py + insetPx, m.w * ms, m.w * ms, m.cornerRadius * ms);
        ctx.fill();
        continue;
      }

      if (m.shape === "connectedSquircle") {
        const join = 0.22;
        const cellX = m.x + m.inset / 2;
        const cellY = m.y + m.inset / 2;
        const left = (m.wDir ? cellX - join : cellX) * ms;
        const top = (m.n ? cellY - join : cellY) * ms;
        const right = (m.e ? cellX + m.w + join : cellX + m.w) * ms;
        const bottom = (m.s ? cellY + m.w + join : cellY + m.w) * ms;
        const ww = right - left;
        const hh = bottom - top;
        const neighborCount =
          (m.n ? 1 : 0) +
          (m.e ? 1 : 0) +
          (m.s ? 1 : 0) +
          (m.wDir ? 1 : 0);
        const tipFactor = 0.25 + 0.75 * (neighborCount / 4);
        drawRoundedRect(left, top, ww, hh, Math.min(ww, hh) * 0.32 * tipFactor);
        ctx.fill();
        continue;
      }

      if (m.shape === "connectedSquare") {
        const join = 0.22;
        const cellX = m.x + m.inset / 2;
        const cellY = m.y + m.inset / 2;
        const left = (m.wDir ? cellX - join : cellX) * ms;
        const top = (m.n ? cellY - join : cellY) * ms;
        const right = (m.e ? cellX + m.w + join : cellX + m.w) * ms;
        const bottom = (m.s ? cellY + m.w + join : cellY + m.w) * ms;
        const ww = right - left;
        const hh = bottom - top;
        ctx.fillRect(left, top, ww, hh);
        continue;
      }

      if (m.shape === "connectedBlob") {
        const cx = (m.x + 0.5) * ms;
        const cy = (m.y + 0.5) * ms;
        const br = 0.34 * ms;
        ctx.beginPath();
        ctx.arc(cx, cy, br, 0, Math.PI * 2);
        ctx.fill();
        if (m.e) ctx.fillRect(cx, cy - br * 0.55, 0.5 * ms, br * 1.1);
        if (m.s) ctx.fillRect(cx - br * 0.55, cy, br * 1.1, 0.5 * ms);
        continue;
      }

      // dot/circle
      ctx.beginPath();
      ctx.arc((m.x + 0.5) * ms, (m.y + 0.5) * ms, m.r * ms, 0, Math.PI * 2);
      ctx.fill();
    }

    // Safe zone do logo (background e border)
    if (plan.logo) {
      const { logo } = plan;
      ctx.fillStyle = logo.backgroundColor;
      if (logo.holeShape === "circle") {
        ctx.beginPath();
        ctx.arc(logo.cx * ms, logo.cy * ms, (logo.holeSize / 2) * ms, 0, Math.PI * 2);
        ctx.fill();
      } else {
        const x = (logo.cx - logo.holeSize / 2) * ms;
        const y = (logo.cy - logo.holeSize / 2) * ms;
        const w = logo.holeSize * ms;
        const h = logo.holeSize * ms;
        drawRoundedRect(x, y, w, h, logo.holeShape === "rounded" ? logo.holeRadius * ms : 0);
        ctx.fill();
      }

      if (logo.border) {
        ctx.strokeStyle = logo.border.color;
        ctx.lineWidth = logo.border.widthModules * ms;
        ctx.beginPath();
        if (logo.holeShape === "circle") {
          ctx.arc(logo.cx * ms, logo.cy * ms, (logo.holeSize / 2) * ms, 0, Math.PI * 2);
        } else {
          const x = (logo.cx - logo.holeSize / 2) * ms;
          const y = (logo.cy - logo.holeSize / 2) * ms;
          const w = logo.holeSize * ms;
          const h = logo.holeSize * ms;
          drawRoundedRect(x, y, w, h, logo.holeShape === "rounded" ? logo.holeRadius * ms : 0);
        }
        ctx.stroke();
      }

      // Desenha logo (se carregado)
      if (logoImage) {
        const dx = logo.imageX * ms;
        const dy = logo.imageY * ms;
        const dw = logo.imageSize * ms;
        const dh = logo.imageSize * ms;

        // “Cover” (recorte) para evitar distorção.
        const imgW = logoImage.naturalWidth || logoImage.width;
        const imgH = logoImage.naturalHeight || logoImage.height;
        if (imgW > 0 && imgH > 0) {
          const imgRatio = imgW / imgH;
          const targetRatio = dw / dh;
          let sx = 0;
          let sy = 0;
          let sw = imgW;
          let sh = imgH;
          if (imgRatio > targetRatio) {
            sw = imgH * targetRatio;
            sx = (imgW - sw) / 2;
          } else {
            sh = imgW / targetRatio;
            sy = (imgH - sh) / 2;
          }

          ctx.save();
          if (logo.holeShape === "circle") {
            ctx.beginPath();
            ctx.arc(logo.cx * ms, logo.cy * ms, (logo.holeSize / 2) * ms, 0, Math.PI * 2);
            ctx.clip();
          } else {
            const x = (logo.cx - logo.holeSize / 2) * ms;
            const y = (logo.cy - logo.holeSize / 2) * ms;
            const w = logo.holeSize * ms;
            const h = logo.holeSize * ms;
            drawRoundedRect(x, y, w, h, logo.holeShape === "rounded" ? logo.holeRadius * ms : 0);
            ctx.clip();
          }

          ctx.drawImage(logoImage, sx, sy, sw, sh, dx, dy, dw, dh);
          ctx.restore();
        }
      }
    }

    ctx.restore();

    // Borda/Frame externo após o clip (quando configurado).
    if (plan.frame) {
      ctx.strokeStyle = plan.frame.color;
      ctx.lineWidth = plan.frame.widthModules * ms;
      if (plan.shapeKind === "circle" && plan.shapeRadius !== undefined) {
        const cx = (plan.totalModules / 2) * ms;
        const cy = (plan.totalModules / 2) * ms;
        ctx.beginPath();
        ctx.arc(cx, cy, Math.max(0, plan.shapeRadius * ms - ctx.lineWidth / 2), 0, Math.PI * 2);
        ctx.stroke();
      } else if (plan.shapeKind === "rounded" && plan.shapeRadius !== undefined) {
        drawRoundedRect(0, 0, plan.totalModules * ms, plan.totalModules * ms, plan.shapeRadius * ms);
        ctx.stroke();
      } else {
        ctx.strokeRect(0, 0, plan.totalModules * ms, plan.totalModules * ms);
      }
    }

    if (plan.cornerFrame) {
      const cf = plan.cornerFrame;
      const off = cf.offsetModules * ms;
      const max = plan.totalModules * ms;
      const segments = getCornerFrameSegments({
        totalModules: plan.totalModules,
        offsetModules: cf.offsetModules,
        lengthModules: cf.lengthModules,
        radius: cf.radius,
      });
      ctx.save();
      ctx.strokeStyle = cf.color;
      ctx.lineWidth = cf.widthModules * ms;
      ctx.lineCap = "round";
      if (cf.style === "dashed") {
        ctx.setLineDash([Math.max(1, ctx.lineWidth * 2), Math.max(1, ctx.lineWidth * 1.5)]);
      } else {
        ctx.setLineDash([]);
      }

      const drawLine = (x1: number, y1: number, x2: number, y2: number) => {
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      };

      // top-left
      drawLine(
        segments.topLeft.h.x1 * ms,
        segments.topLeft.h.y1 * ms,
        segments.topLeft.h.x2 * ms,
        segments.topLeft.h.y2 * ms,
      );
      drawLine(
        segments.topLeft.v.x1 * ms,
        segments.topLeft.v.y1 * ms,
        segments.topLeft.v.x2 * ms,
        segments.topLeft.v.y2 * ms,
      );
      // top-right
      drawLine(
        segments.topRight.h.x1 * ms,
        segments.topRight.h.y1 * ms,
        segments.topRight.h.x2 * ms,
        segments.topRight.h.y2 * ms,
      );
      drawLine(
        segments.topRight.v.x1 * ms,
        segments.topRight.v.y1 * ms,
        segments.topRight.v.x2 * ms,
        segments.topRight.v.y2 * ms,
      );
      // bottom-left
      drawLine(
        segments.bottomLeft.h.x1 * ms,
        segments.bottomLeft.h.y1 * ms,
        segments.bottomLeft.h.x2 * ms,
        segments.bottomLeft.h.y2 * ms,
      );
      drawLine(
        segments.bottomLeft.v.x1 * ms,
        segments.bottomLeft.v.y1 * ms,
        segments.bottomLeft.v.x2 * ms,
        segments.bottomLeft.v.y2 * ms,
      );
      // bottom-right
      drawLine(
        segments.bottomRight.h.x1 * ms,
        segments.bottomRight.h.y1 * ms,
        segments.bottomRight.h.x2 * ms,
        segments.bottomRight.h.y2 * ms,
      );
      drawLine(
        segments.bottomRight.v.x1 * ms,
        segments.bottomRight.v.y1 * ms,
        segments.bottomRight.v.x2 * ms,
        segments.bottomRight.v.y2 * ms,
      );
      ctx.restore();
    }
  }, [plan, logoImage, matrix.length, size, backgroundColor, error]);

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label={ariaLabel ?? `QR code for: ${value}`}
      className={className}
      style={style}
    />
  );
};

