import type { ErrorCorrectionLevel } from "../components/types";
import type { ShowcaseExample } from "./ExampleCard";

function buildLogoSrc(): string {
  // SVG compacto: reduz o tamanho do `data:` e mantém o QR legível.
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 128 128"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0ea5e9"/><stop offset="1" stop-color="#1d4ed8"/></linearGradient></defs><rect x="16" y="16" width="96" height="96" rx="22" fill="url(#g)"/><path d="M38 72c10-28 18-28 28 0s18 28 28 0" fill="none" stroke="#ffffff" stroke-width="10" stroke-linecap="round"/></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export function buildShowcaseExamples(): ShowcaseExample[] {
  const baseLevel: ErrorCorrectionLevel = "M";
  const logoSrc = buildLogoSrc();

  const showcase: ShowcaseExample[] = [
    {
      key: "default-svg",
      title: "SVG (Default)",
      description: "QR padrão em SVG simples e limpo.",
      variant: "default",
      renderType: "svg",
      level: baseLevel,
    },
    {
      key: "default-canvas",
      title: "Canvas (Default)",
      description: "QR padrão renderizado em Canvas.",
      variant: "default",
      renderType: "canvas",
      level: baseLevel,
    },
    {
      key: "high-ecc",
      title: "Alta Correção de Erro",
      description: "Nível H — resistente a danos.",
      variant: "default",
      renderType: "svg",
      level: "H",
    },
    {
      key: "rounded",
      title: "Cantos arredondados",
      description: "Arredondamento leve para um visual mais moderno.",
      variant: "rounded",
    },
    {
      key: "dots",
      title: "Dots",
      description: "Módulos em pontos com aparência “clean”.",
      variant: "dots",
    },
    {
      key: "tightSquares",
      title: "Quadrados apertados",
      description: "Módulos quadrados bem encaixados para um visual “tight”.",
      variant: "tightSquares",
    },
    {
      key: "connected",
      title: "Malha contínua (Squircle)",
      description: "Trilhas conectadas com cantos suaves.",
      variant: "connected",
    },
    {
      key: "connectedBlob",
      title: "Malha contínua (Blob)",
      description: "Conexões mais orgânicas para um estilo fluido.",
      variant: "connectedBlob",
    },
    {
      key: "frame",
      title: "Borda scan (cantos)",
      description: "Moldura de cantos no quiet zone com controle detalhado.",
      variant: "frame",
    },
    {
      key: "scanCornersDashed",
      title: "Borda scan (tracejada)",
      description: "Variação tracejada dos cantos para artes de campanha.",
      variant: "scanCornersDashed",
    },
    {
      key: "circleOutline",
      title: "Círculo com contorno",
      description: "QR dentro de um círculo com borda decorativa.",
      variant: "circleOutline",
    },
    {
      key: "circleFilled",
      title: "Círculo preenchido",
      description: "QR recortado em círculo (sem contorno).",
      variant: "circleFilled",
    },
    {
      key: "circleOutlineInverted",
      title: "Círculo contorno (invertido)",
      description: "Background preto e QR branco com contorno circular.",
      variant: "circleOutlineInverted",
      renderType: "svg",
    },
    {
      key: "circleFilledInverted",
      title: "Círculo preenchido (invertido)",
      description: "Background preto e QR branco recortado em círculo.",
      variant: "circleFilledInverted",
      renderType: "svg",
    },
    {
      key: "connectedInverted",
      title: "Malha contínua (invertida)",
      description: "Background preto e QR branco com malha contínua.",
      variant: "connectedInverted",
      renderType: "svg",
    },
    {
      key: "frameInverted",
      title: "Borda scan (invertida)",
      description: "Background preto e cantos em branco com frame.",
      variant: "frameInverted",
      renderType: "svg",
    },
    {
      key: "scanCornersDashedInverted",
      title: "Borda scan tracejada (invertida)",
      description: "Background preto e cantos tracejados em branco.",
      variant: "scanCornersDashedInverted",
      renderType: "svg",
    },
    {
      key: "finderRoundedStrong",
      title: "Finder arredondado (forte)",
      description: "Override forte apenas nos cantos do finder.",
      variant: "finderRoundedStrong",
    },
    {
      key: "logo-custom-rounded",
      title: "Logo central (custom)",
      description: 'Logo central via `variant="custom"`.',
      variant: "custom",
      design: {
        shape: { kind: "rounded", radius: { ratio: 0.16 } },
        module: { shape: "rounded", inset: 0.08, radius: { ratio: 0.35 } },
        finder: { shape: "rounded", radius: { ratio: 0.35 } },
        logo: {
          src: logoSrc,
          safeZone: { shape: "rounded", sizeModules: 7, paddingModules: 1 },
          backgroundColor: "#ffffff",
        },
      },
    },
    {
      key: "logo-custom-circle-outline",
      title: "Logo em círculo (custom)",
      description: "Logo central sobre um layout circular.",
      variant: "custom",
      design: {
        shape: { kind: "circle", radius: { ratio: 0.5 }, paddingModules: 0.5 },
        module: { shape: "square", inset: 0 },
        quietZone: {
          modules: 7,
          color: "#ffffff",
          border: {
            color: "#000000",
            widthModules: 0.6,
            radius: { ratio: 0.5 },
          },
        },
        logo: {
          src: logoSrc,
          safeZone: { shape: "rounded", sizeModules: 7, paddingModules: 1 },
          backgroundColor: "#ffffff",
        },
      },
    },
  ];

  return showcase;
}
