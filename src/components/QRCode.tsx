import React from "react";
import type { QRCodeProps } from "./types";
import { QRCodeCanvas } from "./QRCodeCanvas";
import { QRCodeSvg } from "./QRCodeSvg";
import { resolveQRCodeDesign } from "./resolveQRCodeDesign";

export const QRCode: React.FC<QRCodeProps> = (props) => {
  const { type = "svg", variant, design, color, ...rest } = props;
  const resolvedDesign = resolveQRCodeDesign(variant, design, color);
  const nextProps = {
    ...rest,
    color,
    design: resolvedDesign,
  };

  if (type === "canvas") {
    return <QRCodeCanvas {...nextProps} />;
  }

  return <QRCodeSvg {...nextProps} />;
};
