# Changelog

## 0.2.0

### Added
- Prop geral `color` (foreground) com precedência sobre `foregroundColor`.
- Presets tipados via `variant`, incluindo variantes de cores invertidas (QR branco no background preto).
- `variant="custom"` para presets custom (ex.: logo central via `design.logo`).
- Variantes de “malha contínua” com arredondamento controlado nas “pontas”, mantendo o resto conectado.

### Changed
- `generateQRCodeMatrix` agora valida limite de entrada via `maxInputLength` (default `4096`).

### Internal
- Estrutura modular no core (`encoding` e `matrix`) para separar responsabilidades.
- Utilitários compartilhados de render entre SVG e Canvas.
- Cache simples em memória no `useQRCode`.
- Controle de segurança para logo remota com `design.security.allowRemoteLogoSrc`.
- Erro de domínio `QRCodeCoreError` com `code` (`INVALID_VALUE`, `INPUT_TOO_LONG`, `UNSUPPORTED_VERSION`).

## Unreleased

### Planned Breaking Changes
- Remoção completa de `src/core/thirdparty/*`.
- Engine própria única para versões 1-40 sem uso de código third-party.
- Modo Kanji permanece adiado para uma fase posterior.
