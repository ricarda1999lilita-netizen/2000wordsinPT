// BL = BilingualLabel
// Renders a Portuguese label with an English subtitle beneath it.
// Use inside any button or heading that needs dual-language display.
// Props:
//   pt  — Portuguese (primary, shown at normal size)
//   en  — English (secondary, shown smaller below)
//   enStyle — optional inline style overrides for the English line

import React from "react";

type Props = {
  pt: string;
  en: string;
  enStyle?: React.CSSProperties;
};

export default function BL({ pt, en, enStyle }: Props) {
  return (
    <span style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
      <span>{pt}</span>
      <span style={{
        fontSize: "0.56em",
        fontWeight: 400,
        opacity: 0.62,
        letterSpacing: "0.02em",
        lineHeight: 1.3,
        ...enStyle,
      }}>
        {en}
      </span>
    </span>
  );
}
