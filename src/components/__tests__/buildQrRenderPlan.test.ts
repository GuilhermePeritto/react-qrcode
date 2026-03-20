import { describe, it, expect } from "vitest";
import { buildQrRenderPlan } from "../buildQrRenderPlan";
import type { QRCodeDesign } from "../types";

describe("buildQrRenderPlan", () => {
  const matrix = [
    [true, false],
    [false, true],
  ];

  it("gera offsets de quiet zone e cria instruções para módulos dark", () => {
    const plan = buildQrRenderPlan({
      matrix,
      sizePx: 100,
      marginModules: 1,
      foregroundColor: "#000",
      backgroundColor: "#fff",
    });

    expect(plan.totalModules).toBe(4);
    expect(plan.quietZoneModules).toBe(1);
    expect(plan.modules.length).toBe(2);

    const coords = plan.modules.map((m) => [m.x, m.y]);
    expect(coords).toContainEqual([1, 1]);
    expect(coords).toContainEqual([2, 2]);
  });

  it("usa shape.square como padrão quando design.shape não é definido", () => {
    const plan = buildQrRenderPlan({
      matrix,
      sizePx: 100,
      marginModules: 1,
      foregroundColor: "#000",
      backgroundColor: "#fff",
    });

    expect(plan.shapeKind).toBe("square");
    // shapeRadius é calculado a partir do ratio default; aqui só garantimos que existe.
    expect(plan.shapeRadius).toBeGreaterThan(0);
  });

  it("calcula shape.circle quando design.shape.kind = \"circle\"", () => {
    const design: QRCodeDesign = {
      shape: {
        kind: "circle",
        radius: { ratio: 0.5 },
        paddingModules: 0.5,
      },
    };

    const plan = buildQrRenderPlan({
      matrix,
      sizePx: 100,
      marginModules: 1,
      foregroundColor: "#000",
      backgroundColor: "#fff",
      design,
    });

    expect(plan.shapeKind).toBe("circle");
    expect(plan.shapeRadius).toBeCloseTo((plan.totalModules - plan.shapePaddingModules * 2) / 2);
    expect(plan.shapePaddingModules).toBeCloseTo(0.5);
  });

  it("gera módulos com conectividade para connectedSquircle", () => {
    const matrix3 = [
      [true, true, false],
      [false, true, false],
      [false, false, false],
    ];
    const design: QRCodeDesign = {
      module: { shape: "connectedSquircle", inset: 0.06 },
    };
    const plan = buildQrRenderPlan({
      matrix: matrix3,
      sizePx: 120,
      marginModules: 0,
      foregroundColor: "#111",
      backgroundColor: "#fff",
      design,
    });

    const m00 = plan.modules.find((m) => m.x === 0 && m.y === 0);
    const m10 = plan.modules.find((m) => m.x === 1 && m.y === 0);
    expect(m00?.shape).toBe("connectedSquircle");
    expect(m00?.e).toBe(true);
    expect(m10?.wDir).toBe(true);
    expect(m10?.s).toBe(true);
  });

  it("gera cornerFrame quando quietZone.cornerFrame está habilitado", () => {
    const design: QRCodeDesign = {
      quietZone: {
        cornerFrame: {
          enabled: true,
          color: "#111827",
          widthModules: 0.5,
          lengthModules: 3,
          offsetModules: 0.75,
          style: "dashed",
        },
      },
    };
    const plan = buildQrRenderPlan({
      matrix,
      sizePx: 100,
      marginModules: 2,
      foregroundColor: "#000",
      backgroundColor: "#fff",
      design,
    });
    expect(plan.cornerFrame).toBeDefined();
    expect(plan.cornerFrame?.style).toBe("dashed");
    expect(plan.cornerFrame?.lengthModules).toBeCloseTo(3);
  });

  it("remove módulos dentro do safe zone do logo", () => {
    const matrix3 = [
      [false, true, false],
      [false, false, false],
      [false, false, true],
    ];
    const design: QRCodeDesign = {
      logo: {
        src: "data:image/png;base64,AAAA",
        safeZone: {
          shape: "circle",
          sizeModules: 2,
        },
        backgroundColor: "#fff",
      },
    };

    const plan = buildQrRenderPlan({
      matrix: matrix3,
      sizePx: 100,
      marginModules: 1,
      foregroundColor: "#000",
      backgroundColor: "#eee",
      design,
    });

    // Com moduleCount=3 e quietZone=1, a lógica do safe zone deve remover
    // um dos módulos e manter apenas 1 instrução.
    expect(plan.modules.length).toBe(1);
    expect(plan.modules[0].x).toBe(3);
    expect(plan.modules[0].y).toBe(3);
  });

  it("bloqueia logo remota quando allowRemoteLogoSrc = false", () => {
    const matrix3 = [
      [true, true],
      [true, true],
    ];
    const design: QRCodeDesign = {
      logo: {
        src: "https://cdn.exemplo.com/logo.png",
        safeZone: {
          sizeModules: 2,
        },
        backgroundColor: "#fff",
      },
      security: {
        allowRemoteLogoSrc: false,
      },
    };

    const plan = buildQrRenderPlan({
      matrix: matrix3,
      sizePx: 100,
      marginModules: 1,
      foregroundColor: "#000",
      backgroundColor: "#eee",
      design,
    });

    expect(plan.logo).toBeUndefined();
  });

  it("aplica rounded + inset no cálculo geométrico do módulo", () => {
    const design: QRCodeDesign = {
      module: {
        shape: "rounded",
        inset: 0.1,
        radius: { ratio: 0.5 },
      },
    };

    const plan = buildQrRenderPlan({
      matrix,
      sizePx: 100,
      marginModules: 1,
      foregroundColor: "#000",
      backgroundColor: "#fff",
      design,
    });

    expect(plan.modules.length).toBe(2);
    const m = plan.modules[0];
    expect(m.shape).toBe("rounded");
    expect(m.inset).toBeCloseTo(0.1);

    const w = 1 - 0.1;
    const expectedCorner = Math.min(w / 2, w * 0.5);
    expect(m.w).toBeCloseTo(w);
    expect(m.cornerRadius).toBeCloseTo(expectedCorner);
  });

  it("aplica design.finder nos módulos do finder pattern", () => {
    const moduleCount = 8;
    const matrix = Array.from({ length: moduleCount }, () =>
      new Array<boolean>(moduleCount).fill(true),
    );

    const design: QRCodeDesign = {
      module: {
        shape: "rounded",
        inset: 0,
        radius: { ratio: 0.1 },
      },
      finder: {
        shape: "rounded",
        inset: 0,
        radius: { ratio: 0.8 },
        foregroundColor: "#ff0000",
      },
    };

    const plan = buildQrRenderPlan({
      matrix,
      sizePx: 100,
      marginModules: 0,
      foregroundColor: "#000",
      backgroundColor: "#fff",
      design,
    });

    const finderModule = plan.modules.find((m) => m.x === 0 && m.y === 0);
    const dataModule = plan.modules.find(
      (m) => m.x === moduleCount - 1 && m.y === moduleCount - 1,
    );

    expect(finderModule).not.toBeUndefined();
    expect(dataModule).not.toBeUndefined();

    // w=1-inset=1; cornerRadius = min(0.5, w*radiusRatio)
    expect(finderModule!.cornerRadius).toBeCloseTo(0.5);
    expect(dataModule!.cornerRadius).toBeCloseTo(0.1);
    expect(finderModule!.color).toBe("#ff0000");
    expect(dataModule!.color).toBe("#000");
  });

  it("mantém a cor global quando design.finder.foregroundColor não é informado", () => {
    const moduleCount = 8;
    const matrix = Array.from({ length: moduleCount }, () =>
      new Array<boolean>(moduleCount).fill(true),
    );

    const design: QRCodeDesign = {
      module: {
        shape: "rounded",
        inset: 0,
        radius: { ratio: 0.1 },
      },
      finder: {
        shape: "rounded",
        inset: 0,
        radius: { ratio: 0.8 },
      },
    };

    const plan = buildQrRenderPlan({
      matrix,
      sizePx: 100,
      marginModules: 0,
      foregroundColor: "#123456",
      backgroundColor: "#fff",
      design,
    });

    const finderModule = plan.modules.find((m) => m.x === 0 && m.y === 0);
    const dataModule = plan.modules.find(
      (m) => m.x === moduleCount - 1 && m.y === moduleCount - 1,
    );

    expect(finderModule).not.toBeUndefined();
    expect(dataModule).not.toBeUndefined();
    expect(finderModule!.color).toBe("#123456");
    expect(dataModule!.color).toBe("#123456");
  });

  it("gera finderRings no modo continuous e remove módulos dos finders", () => {
    const moduleCount = 21;
    const matrix = Array.from({ length: moduleCount }, () =>
      new Array<boolean>(moduleCount).fill(true),
    );

    const design: QRCodeDesign = {
      foregroundColor: "#22c7d6",
      module: { shape: "dot", dotRadius: 0.62, inset: 0.12 },
      finder: {
        renderMode: "continuous",
        shape: "rounded",
        radius: { ratio: 0.28 },
        foregroundColor: "#ff3131",
      },
    };

    const plan = buildQrRenderPlan({
      matrix,
      sizePx: 210,
      marginModules: 0,
      foregroundColor: "#000",
      backgroundColor: "#fff",
      design,
    });

    expect(plan.finderRings.length).toBe(3);
    for (const ring of plan.finderRings) {
      expect(ring.color).toBe("#ff3131");
      expect(ring.size).toBe(7);
      expect(ring.innerSize).toBe(3);
    }

    // No modo continuous, as células dos finders são substituídas por anéis contínuos.
    const finderCornerCell = plan.modules.find((m) => m.x === 0 && m.y === 0);
    expect(finderCornerCell).toBeUndefined();
  });

  it("mantém fallback em modules quando finder.renderMode não é informado", () => {
    const moduleCount = 21;
    const matrix = Array.from({ length: moduleCount }, () =>
      new Array<boolean>(moduleCount).fill(true),
    );

    const design: QRCodeDesign = {
      finder: {
        shape: "rounded",
        radius: { ratio: 0.8 },
      },
    };

    const plan = buildQrRenderPlan({
      matrix,
      sizePx: 210,
      marginModules: 0,
      foregroundColor: "#111",
      backgroundColor: "#fff",
      design,
    });

    expect(plan.finderRings.length).toBe(0);
    const finderCornerCell = plan.modules.find((m) => m.x === 0 && m.y === 0);
    expect(finderCornerCell).not.toBeUndefined();
  });
});
