import React from "react";
import { describe, it, expect } from "vitest";
import { render } from "@testing-library/react";
import { QRCode } from "../../components/QRCode";

describe("<QRCode />", () => {
  it("renderiza sem erros com um value simples", () => {
    const { container } = render(<QRCode value="HELLO" />);
    const svg = container.querySelector("svg");
    expect(svg).not.toBeNull();
  });

  it("renderiza um canvas quando type='canvas'", () => {
    const { container } = render(<QRCode value="HELLO" type="canvas" />);
    const canvas = container.querySelector("canvas");
    expect(canvas).not.toBeNull();
  });

  it("renderiza com variante pronta sem design explícito", () => {
    const { container } = render(<QRCode value="HELLO" variant="dots" />);
    const svg = container.querySelector("svg");
    expect(svg).not.toBeNull();
  });

  it("renderiza com variant='custom' usando design obrigatório", () => {
    const { container } = render(
      <QRCode
        value="HELLO"
        variant="custom"
        design={{
          module: { shape: "rounded", inset: 0.06, radius: { ratio: 0.4 } },
          shape: { kind: "rounded", radius: { ratio: 0.12 } },
        }}
      />,
    );
    const svg = container.querySelector("svg");
    expect(svg).not.toBeNull();
  });

  it("renderiza SVG com malha contínua e corner frame", () => {
    const { container } = render(
      <QRCode
        value="HELLO"
        design={{
          module: { shape: "connectedSquircle", inset: 0.06 },
          quietZone: {
            modules: 5,
            cornerFrame: {
              enabled: true,
              color: "#111827",
              widthModules: 0.45,
              lengthModules: 3.2,
              offsetModules: 0.8,
              style: "solid",
            },
          },
        }}
      />,
    );
    const svg = container.querySelector("svg");
    expect(svg).not.toBeNull();
  });

  it("mostra fallback de erro quando value é vazio", () => {
    const { container } = render(<QRCode value="" />);
    const svg = container.querySelector("svg");
    expect(svg).not.toBeNull();
    expect(svg?.textContent).toContain("QR erro");
  });

  it("não renderiza <image> SVG para logo remota quando allowRemoteLogoSrc = false", () => {
    const { container } = render(
      <QRCode
        value="HELLO"
        design={{
          logo: {
            src: "https://cdn.exemplo.com/logo.png",
            safeZone: { sizeModules: 5 },
            backgroundColor: "#fff",
          },
          security: {
            allowRemoteLogoSrc: false,
          },
        }}
      />,
    );
    const img = container.querySelector("image");
    expect(img).toBeNull();
  });

  it("aplica override de design sobre preset de variant", () => {
    const { container } = render(
      <QRCode
        value="HELLO"
        variant="frame"
        design={{
          quietZone: {
            cornerFrame: {
              enabled: true,
              color: "#2563eb",
              widthModules: 0.5,
              lengthModules: 2.8,
            },
          },
        }}
      />,
    );
    const svg = container.querySelector("svg");
    expect(svg).not.toBeNull();
  });

  it("aplica a prop color nos módulos (SVG)", () => {
    const { container } = render(<QRCode value="HELLO" variant="dots" color="#ff0000" />);
    const svg = container.querySelector("svg");
    expect(svg).not.toBeNull();
    expect(svg?.outerHTML).toContain("#ff0000");
  });

  it("mantém módulos brancos em variante invertida (SVG)", () => {
    const { container } = render(<QRCode value="HELLO" variant="circleOutlineInverted" />);
    const svg = container.querySelector("svg");
    expect(svg).not.toBeNull();
    // O resolvedor deveria preservar o preset invertido (módulos em branco).
    expect(svg?.outerHTML).toContain("#ffffff");
  });
});

