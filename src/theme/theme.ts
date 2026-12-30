"use client";

import { createTheme } from "@mui/material/styles";
import {
  forestGoldColors,
  forestGoldShape,
} from "./tokens";

const displayFont = "var(--font-display), Georgia, serif";
const bodyFont = "var(--font-sans), system-ui, -apple-system, sans-serif";

export const parcelPilotTheme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: forestGoldColors.gold,
      light: forestGoldColors.goldHighlight,
      contrastText: forestGoldColors.textOnGold,
    },
    secondary: {
      main: forestGoldColors.insetSurface,
      contrastText: forestGoldColors.textPrimary,
    },
    background: {
      default: forestGoldColors.background,
      paper: forestGoldColors.cardSurface,
    },
    text: {
      primary: forestGoldColors.textPrimary,
      secondary: forestGoldColors.textSecondary,
    },
    divider: forestGoldColors.border,
    success: {
      main: forestGoldColors.success,
      contrastText: forestGoldColors.textOnGold,
    },
    info: {
      main: forestGoldColors.info,
      contrastText: forestGoldColors.textOnGold,
    },
    warning: {
      main: forestGoldColors.warning,
      contrastText: forestGoldColors.textOnGold,
    },
    error: {
      main: forestGoldColors.error,
      contrastText: forestGoldColors.textOnGold,
    },
    action: {
      hover: forestGoldColors.rowHover,
      selected: forestGoldColors.goldTint,
      focus: forestGoldColors.goldFocusRing,
    },
  },
  shape: {
    borderRadius: forestGoldShape.cardRadius,
  },
  typography: {
    fontFamily: bodyFont,
    fontSize: 14,
    // Display font reserved for app name, page titles, and large KPI numbers
    h1: {
      fontFamily: displayFont,
      fontWeight: 600,
      fontSize: "2.5rem",
      lineHeight: 1.15,
      letterSpacing: "-0.01em",
    },
    h2: {
      fontFamily: displayFont,
      fontWeight: 600,
      fontSize: "2rem",
      lineHeight: 1.2,
      letterSpacing: "-0.01em",
    },
    h3: {
      fontFamily: displayFont,
      fontWeight: 500,
      fontSize: "1.625rem",
      lineHeight: 1.25,
    },
    h4: {
      fontFamily: bodyFont,
      fontWeight: 600,
      fontSize: "1.25rem",
      lineHeight: 1.35,
    },
    h5: {
      fontFamily: bodyFont,
      fontWeight: 600,
      fontSize: "1.0625rem",
      lineHeight: 1.4,
    },
    h6: {
      fontFamily: bodyFont,
      fontWeight: 600,
      fontSize: "0.9375rem",
      lineHeight: 1.4,
    },
    body1: {
      fontFamily: bodyFont,
      fontSize: "0.9375rem",
      lineHeight: 1.55,
    },
    body2: {
      fontFamily: bodyFont,
      fontSize: "0.875rem",
      lineHeight: 1.5,
    },
    button: {
      fontFamily: bodyFont,
      fontWeight: 600,
      fontSize: "0.875rem",
      textTransform: "none",
    },
    caption: {
      fontFamily: bodyFont,
      fontSize: "0.8125rem",
      color: forestGoldColors.textSecondary,
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        ":root": {
          colorScheme: "dark",
        },
        body: {
          backgroundColor: forestGoldColors.background,
          color: forestGoldColors.textPrimary,
          fontFamily: bodyFont,
          minHeight: "100vh",
        },
        "a:focus-visible, button:focus-visible, [tabindex]:focus-visible": {
          outline: `2px solid ${forestGoldColors.gold}`,
          outlineOffset: 2,
        },
        "@media (prefers-reduced-motion: reduce)": {
          "*, *::before, *::after": {
            animationDuration: "0.01ms !important",
            animationIterationCount: "1 !important",
            transitionDuration: "0.01ms !important",
            scrollBehavior: "auto !important",
          },
        },
      },
    },
    MuiAppBar: {
      defaultProps: {
        elevation: 0,
        color: "transparent",
      },
      styleOverrides: {
        root: {
          backgroundColor: forestGoldColors.cardSurface,
          backgroundImage: "none",
          borderBottom: `1px solid ${forestGoldColors.border}`,
          boxShadow: "none",
        },
      },
    },
    MuiPaper: {
      defaultProps: {
        elevation: 0,
      },
      styleOverrides: {
        root: {
          backgroundColor: forestGoldColors.cardSurface,
          backgroundImage: "none",
          boxShadow: "none",
          border: `1px solid ${forestGoldColors.border}`,
          borderRadius: forestGoldShape.cardRadius,
        },
      },
    },
    MuiCard: {
      defaultProps: {
        elevation: 0,
      },
      styleOverrides: {
        root: {
          backgroundColor: forestGoldColors.cardSurface,
          backgroundImage: "none",
          boxShadow: "none",
          border: `1px solid ${forestGoldColors.border}`,
          borderRadius: forestGoldShape.cardRadius,
        },
      },
    },
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          borderRadius: forestGoldShape.pillRadius,
          paddingInline: 20,
          paddingBlock: 9,
          fontWeight: 600,
          transition:
            "background-color 150ms ease, border-color 150ms ease, color 150ms ease",
          "&:focus-visible": {
            outline: `2px solid ${forestGoldColors.gold}`,
            outlineOffset: 2,
          },
        },
        contained: {
          "&.MuiButton-colorPrimary": {
            backgroundColor: forestGoldColors.gold,
            color: forestGoldColors.textOnGold,
            "&:hover": {
              backgroundColor: forestGoldColors.goldHighlight,
            },
          },
        },
        outlined: {
          borderColor: forestGoldColors.border,
          color: forestGoldColors.textPrimary,
          "&:hover": {
            borderColor: forestGoldColors.borderHover,
            backgroundColor: forestGoldColors.insetSurface,
          },
        },
        text: {
          color: forestGoldColors.textSecondary,
          "&:hover": {
            color: forestGoldColors.textPrimary,
            backgroundColor: forestGoldColors.insetSurface,
          },
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          color: forestGoldColors.textSecondary,
          "&:hover": {
            color: forestGoldColors.textPrimary,
            backgroundColor: forestGoldColors.insetSurface,
          },
          "&:focus-visible": {
            outline: `2px solid ${forestGoldColors.gold}`,
            outlineOffset: 2,
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: forestGoldShape.pillRadius,
          fontWeight: 500,
          fontSize: "0.8125rem",
          border: `1px solid ${forestGoldColors.border}`,
          backgroundColor: forestGoldColors.insetSurface,
          color: forestGoldColors.textPrimary,
        },
        colorPrimary: {
          backgroundColor: forestGoldColors.goldTint,
          borderColor: forestGoldColors.gold,
          color: forestGoldColors.goldHighlight,
        },
        colorSuccess: {
          backgroundColor: forestGoldColors.successTint,
          borderColor: forestGoldColors.success,
          color: forestGoldColors.success,
        },
        colorInfo: {
          backgroundColor: forestGoldColors.infoTint,
          borderColor: forestGoldColors.info,
          color: forestGoldColors.info,
        },
        colorWarning: {
          backgroundColor: forestGoldColors.warningTint,
          borderColor: forestGoldColors.warning,
          color: forestGoldColors.warning,
        },
        colorError: {
          backgroundColor: forestGoldColors.errorTint,
          borderColor: forestGoldColors.error,
          color: forestGoldColors.error,
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: forestGoldShape.inputRadius,
          backgroundColor: forestGoldColors.insetSurface,
          color: forestGoldColors.textPrimary,
          "& .MuiOutlinedInput-notchedOutline": {
            borderColor: forestGoldColors.border,
          },
          "&:hover .MuiOutlinedInput-notchedOutline": {
            borderColor: forestGoldColors.borderHover,
          },
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderColor: forestGoldColors.gold,
            borderWidth: 1.5,
          },
          "&.Mui-focused": {
            boxShadow: `0 0 0 3px ${forestGoldColors.goldFocusRing}`,
          },
        },
        input: {
          fontSize: "0.9375rem",
          "&::placeholder": {
            color: forestGoldColors.textSecondary,
            opacity: 0.75,
          },
        },
      },
    },
    MuiInputLabel: {
      styleOverrides: {
        root: {
          color: forestGoldColors.textSecondary,
          fontSize: "0.875rem",
          "&.MuiInputLabel-shrink": {
            backgroundColor: forestGoldColors.cardSurface,
            paddingInline: 6,
            borderRadius: 4,
          },
          "&.Mui-focused": {
            color: forestGoldColors.gold,
          },
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          backgroundColor: forestGoldColors.cardSurface,
          border: `1px solid ${forestGoldColors.border}`,
          borderRadius: forestGoldShape.cardRadius,
          boxShadow: "none",
        },
      },
    },
    MuiBackdrop: {
      styleOverrides: {
        root: {
          backgroundColor: forestGoldColors.backdrop,
          backdropFilter: "blur(4px)",
        },
      },
    },
    MuiTableContainer: {
      styleOverrides: {
        root: {
          backgroundColor: forestGoldColors.cardSurface,
          border: `1px solid ${forestGoldColors.border}`,
          borderRadius: forestGoldShape.cardRadius,
        },
      },
    },
    MuiTableHead: {
      styleOverrides: {
        root: {
          backgroundColor: forestGoldColors.insetSurface,
          "& .MuiTableCell-head": {
            backgroundColor: forestGoldColors.insetSurface,
            color: forestGoldColors.textSecondary,
            fontWeight: 600,
            fontSize: "0.875rem",
            borderBottom: `1px solid ${forestGoldColors.border}`,
            whiteSpace: "nowrap",
          },
        },
      },
    },
    MuiTableRow: {
      styleOverrides: {
        root: {
          "&:hover": {
            backgroundColor: forestGoldColors.rowHover,
          },
          "&:last-child .MuiTableCell-body": {
            borderBottom: 0,
          },
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        body: {
          fontSize: "0.875rem",
          color: forestGoldColors.textPrimary,
          borderBottom: `1px solid ${forestGoldColors.border}`,
        },
      },
    },
    MuiMenu: {
      styleOverrides: {
        paper: {
          backgroundColor: forestGoldColors.cardSurface,
          border: `1px solid ${forestGoldColors.border}`,
          borderRadius: forestGoldShape.inputRadius,
          marginTop: 6,
        },
      },
    },
    MuiMenuItem: {
      styleOverrides: {
        root: {
          fontSize: "0.875rem",
          borderRadius: 8,
          marginInline: 6,
          marginBlock: 2,
          "&:hover": {
            backgroundColor: forestGoldColors.insetSurface,
          },
          "&.Mui-selected": {
            backgroundColor: forestGoldColors.goldTint,
            color: forestGoldColors.goldHighlight,
            "&:hover": {
              backgroundColor: forestGoldColors.goldTint,
            },
          },
        },
      },
    },
    MuiTooltip: {
      defaultProps: {
        arrow: true,
      },
      styleOverrides: {
        tooltip: {
          backgroundColor: forestGoldColors.insetSurface,
          color: forestGoldColors.textPrimary,
          border: `1px solid ${forestGoldColors.border}`,
          borderRadius: forestGoldShape.tooltipRadius,
          fontSize: "0.8125rem",
          padding: "6px 10px",
        },
        arrow: {
          color: forestGoldColors.insetSurface,
          "&::before": {
            border: `1px solid ${forestGoldColors.border}`,
          },
        },
      },
    },
    MuiAlert: {
      styleOverrides: {
        root: {
          borderRadius: forestGoldShape.inputRadius,
          border: `1px solid ${forestGoldColors.border}`,
          fontSize: "0.875rem",
        },
      },
    },
    MuiDivider: {
      styleOverrides: {
        root: {
          borderColor: forestGoldColors.border,
        },
      },
    },
  },
});
