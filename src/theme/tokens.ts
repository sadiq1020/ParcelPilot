export const forestGoldColors = {
  // Surfaces & borders
  background: "#06271D",
  cardSurface: "#0E3A2C",
  insetSurface: "#144736",
  border: "#2C5444",
  borderHover: "#3D6E5A",

  // Typography
  textPrimary: "#F4F3E9",
  textSecondary: "#BCC8BE",

  // Brand & primary actions
  gold: "#DDB862",
  goldHighlight: "#E8C672",
  textOnGold: "#06271D",

  // Semantic statuses
  success: "#93D6A6",
  info: "#93CBDD",
  warning: "#EBA66B",
  error: "#F0978C",

  // Subtle translucent tints for chips, hovers, and focus rings
  goldTint: "rgba(221, 184, 98, 0.14)",
  goldFocusRing: "rgba(221, 184, 98, 0.28)",
  successTint: "rgba(147, 214, 166, 0.14)",
  infoTint: "rgba(147, 203, 221, 0.14)",
  warningTint: "rgba(235, 166, 107, 0.14)",
  errorTint: "rgba(240, 151, 140, 0.14)",
  rowHover: "rgba(20, 71, 54, 0.65)",
  backdrop: "rgba(3, 18, 13, 0.76)",
} as const;

export const forestGoldShape = {
  cardRadius: 16,
  inputRadius: 12,
  tooltipRadius: 8,
  pillRadius: 9999,
} as const;

export const forestGoldShadows = {
  none: "none",
  // Used exclusively on the login card
  loginCardGlow:
    "0 0 0 1px rgba(221, 184, 98, 0.24), 0 24px 64px -16px rgba(221, 184, 98, 0.16)",
} as const;
