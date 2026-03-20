### react-qrcode

Biblioteca React em TypeScript para geração de QRCode, com engine de QR vendorizada de terceiro em `src/core/thirdparty` e renderização via SVG ou Canvas.

### Instalação

```bash
npm install react-qrcode
```

### Uso básico

```tsx
import { QRCode } from "react-qrcode";

export function Example() {
  return <QRCode value="https://example.com" />;
}
```

### API do componente `QRCode`

- **`value: string`** (obrigatório): texto/URL a ser codificado.
- **`size?: number`**: tamanho em pixels (largura/altura). Default `128`.
- **`margin?: number`**: quiet zone em múltiplos de módulo. Default `4`.
- **`color?: string`**: cor principal do QR (módulos + finders). Default `"#000000"`.
  - Tem precedência sobre `foregroundColor` (que é legado).
- **`foregroundColor?: string`**: cor dos módulos (legado). Default `"#000000"`.
- **`backgroundColor?: string`**: cor de fundo. Default `"#ffffff"`.
- **`level?: "L" | "M" | "Q" | "H"`**: nível de correção de erro. Default `"M"`.
- **`type?: "svg" | "canvas"`**: tipo de renderização. Default `"svg"`.
- **`variant?: QRCodeVariant`**: preset tipado de estilo (controlado por `design`/`color` internamente).
  - Para usar presets com logo, use `variant="custom"` junto com `design.logo`.
- **`design?: QRCodeDesign`**: estilização extra (módulos, cores, logo e safe zone). Se definido, pode sobrescrever `foregroundColor/backgroundColor` e `margin` via `design.quietZone.modules`.
- **`className?: string`**, **`style?: React.CSSProperties`**: customização de estilo.

Exemplos:

```tsx
// SVG (default)
<QRCode value="https://example.com" />

// Canvas
<QRCode value="https://example.com" type="canvas" />
```

### Hook `useQRCode`

```tsx
import { useQRCode } from "react-qrcode";

const { matrix, version, size, level, error } = useQRCode({ value: "Hello" });
```

Retorna:

- `matrix: boolean[][]`
- `version: number`
- `size: number`
- `level: "L" | "M" | "Q" | "H"`
- `error?: Error` — definido quando a geração falhar (por exemplo, valor vazio ou entrada muito longa).

Internamente o hook mantém um cache em memória (até ~100 combinações `level+value`) e usa `useMemo` para evitar recomputar matrizes idênticas, o que é útil em listas de QRs ou re-renderizações frequentes.

### Notas de geração e engine third-party

- A geração suporta QRCode (versões `1` a `40`) com níveis de correção de erro `L|M|Q|H`, escolhendo automaticamente a menor versão possível quando a `version` não é informada.
- A engine de QR é baseada em uma implementação third-party vendorizada em `src/core/thirdparty/kazuhiko-qrcode*.ts`, preservada como “caixa preta”. A biblioteca apenas encapsula a API, adicionando validações, tipagem e testes.
- Para texto em modo `byte`, a engine usa codificação UTF-8; o sinalizador ECI não é exposto na API pública.
- Por padrão, `generateQRCodeMatrix` rejeita `value` vazio; é possível permitir vazio explicitamente com `allowEmpty: true` nas opções do core.
- Existe um limite de tamanho configurável via `maxInputLength` (default `4096` caracteres); entradas maiores lançam erro de domínio (`INPUT_TOO_LONG`).

### Segurança (logo remota)

Para endurecer o carregamento de logo remota, use:

```tsx
<QRCode
  value="https://example.com"
  design={{
    security: { allowRemoteLogoSrc: false },
    logo: {
      src: "https://cdn.exemplo.com/logo.png",
      safeZone: { sizeModules: 7 },
    },
  }}
/>
```

Com `allowRemoteLogoSrc: false`, a imagem remota **não é renderizada** (data URL e caminhos locais continuam permitidos). A ausência do logo nunca quebra o QR: a matriz continua válida, apenas sem a imagem central.

### Performance e boas práticas

- Prefira o componente `QRCode` (SVG ou Canvas) ou o hook `useQRCode` em vez de recalcular a matriz manualmente em cada render.
- Reaproveite o mesmo `value` e `level` sempre que possível; o hook irá servir resultados a partir do cache em memória.
- Quando for aplicar `design` complexo, procure memorizar o objeto (por exemplo, com `useMemo`) para evitar recomputar o plano de renderização (`buildQrRenderPlan`) em cada re-render.
- Para listas grandes de QRs, considere limitar o tamanho de entrada (`maxInputLength`) e revisar o design para evitar logos muito grandes ou com imagens remotas.

### Estilização (exemplos)
SVG (módulos arredondados + cores + quiet zone):

```tsx
<QRCode
  value="https://example.com"
  design={{
    foregroundColor: "#0b1220",
    backgroundColor: "#ffffff",
    quietZone: {
      modules: 4,
      border: { color: "#e5e7eb", widthModules: 1, radius: { ratio: 0.2 } },
    },
    module: { shape: "rounded", inset: 0.12, radius: { ratio: 0.35 } },
  }}
/>
```

Logo central (safe zone/escavação):

```tsx
<QRCode
  value="https://example.com"
  design={{
    logo: {
      // URL ou data URL
      src: "data:image/png;base64,...",
      safeZone: { shape: "rounded", sizeModules: 7, paddingModules: 1 },
      backgroundColor: "#ffffff",
      border: { color: "#0b1220", widthModules: 0.2 },
    },
    module: { shape: "dot", dotRadius: 0.75 },
  }}
/>
```

Presets tipados e cores invertidas:

```tsx
// Malha contínua invertida (background preto / QR branco)
<QRCode value="https://example.com" variant="connectedInverted" />

// Circle outline invertido
<QRCode value="https://example.com" variant="circleOutlineInverted" />
```

Logo via `variant="custom"`:

```tsx
<QRCode
  value="https://example.com"
  variant="custom"
  design={{
    logo: {
      src: "data:image/svg+xml;charset=utf-8,...",
      safeZone: { shape: "rounded", sizeModules: 7, paddingModules: 1 },
      backgroundColor: "#ffffff",
    },
  }}
/>
```

Finder patterns (arredondar os cantos):

```tsx
<QRCode
  value="https://example.com"
  design={{
    // Design padrão para os módulos (dados)
    module: { shape: "rounded", inset: 0.12, radius: { ratio: 0.25 } },
    // Overrides apenas para o finder pattern (3 cantos 7x7)
    finder: { shape: "rounded", inset: 0, radius: { ratio: 0.8 } },
  }}
/>
```

