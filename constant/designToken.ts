export const spacing = {
  "2xs": 2,
  xs: 4,
  sm: 6,
  md: 12,
  base: 16,
  lg: 20,
  xl: 24,
  "2xl": 32,
  gutter: 20,
  headerHeight: 64,
  bottomNavHeight: 76,
} as const;

export const radii = {
  xs: 6,
  sm: 10,
  md: 14,
  lg: 18,
  xl: 22,
  "2xl": 26,
  "3xl": 36,
  "4xl": 40,
  "5xl": 48,
  sheet: 32,
  full: 9999,
} as const;

export const typography = {
  titleApp: {
    fontSize: 24,
    fontWeight: "700" as const,
    lineHeight: 28,
    letterSpacing: -0.5,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700" as const,
    lineHeight: 24,
    letterSpacing: -0.25,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "600" as const,
    lineHeight: 22,
  },
  metricLarge: {
    fontSize: 26,
    fontWeight: "800" as const,
    lineHeight: 32,
    letterSpacing: -0.5,
  },
  bodyDefault: {
    fontSize: 16,
    fontWeight: "400" as const,
    lineHeight: 22,
  },
  bodyMuted: {
    fontSize: 14,
    fontWeight: "400" as const,
    lineHeight: 18,
  },
  buttonText: {
    fontSize: 15,
    fontWeight: "600" as const,
    lineHeight: 20,
  },
  tabLabel: {
    fontSize: 11,
    fontWeight: "600" as const,
    lineHeight: 14,
  },
} as const;

export const colors = {
  white: "#ffffff",
  emerald50: "#ecfdf5",
  emerald300: "rgba(130, 245, 193 , .5)",
  emerald400: "#34d399",
  emerald500: "#10b981",
  emerald600: "#059669",
  emerald700: "#006C49",
  emeraldAlpha15: "rgba(16, 185, 129, 0.15)",
  slate50: "#f8fafc",
  slate100: "#f1f5f9",
  slate200: "#e2e8f0",
  slate400: "#94a3b8",
  slate500: "#64748b",
  slate700: "#334155",
  slate900: "#1e293b",
  slate950: "#0f172a",
  navy700: "#25334d",
  navy800: "#1a253a",
  navy900: "#131d31",
  navy950: "#0b1120",
  amber400: "#fbbf24",
  amber500: "#f59e0b",
  amber600: "#d97706",
  red200: "#FFDAD6",
  red400: "#f87171",
  red500: "#ef4444",
  red600: "#dc2626",
  blue400: "#60a5fa",
  blue500: "#3b82f6",
  blue600: "#2563eb",
  shadowLight: "rgba(0, 0, 0, 0.08)",
  shadowDark: "rgba(0, 0, 0, 0.35)",
};
export interface ColorScheme {
  surface: string;
  card: string;
  cardSecondary: string;
  input: string;
  modal: string;
  text: string;
  textDarkPrimary: string;
  textSecondary: string;
  textOnPrimary: string;
  primary: string;
  primaryHover: string;
  primaryLight: string;
  primaryContainer: string;
  border: string;
  borderSubtle: string;
  borderActive: string;
  success: string;
  warning: string;
  warningLight: string;
  danger: string;
  dangerLight: string;
  dangerDark: string;
  info: string;
  infoLight: string;
  shadow: string;
  gradients: {
    background: [string, string];
    surface: [string, string];
    primary: [string, string];
    success: [string, string];
    warning: [string, string];
    danger: [string, string];
    info: [string, string];
    muted: [string, string];
    empty: [string, string];
  };
  backgrounds: {
    input: string;
    editInput: string;
    iconContainer: string;
  };
  statusBarStyle: "light-content" | "dark-content";
}

export const lightColors: ColorScheme = {
  surface: colors.white,
  card: colors.white,
  cardSecondary: colors.slate100,
  input: colors.slate50,
  modal: colors.white,
  text: colors.slate950,
  textSecondary: colors.slate700,
  textDarkPrimary: colors.emerald700,
  textOnPrimary: colors.white,
  primary: colors.emerald500,
  primaryHover: colors.emerald600,
  primaryLight: colors.emerald300,
  primaryContainer: colors.emerald50,
  border: colors.slate200,
  borderSubtle: colors.slate100,
  borderActive: colors.emerald500,
  success: colors.emerald600,
  warning: colors.amber500,
  warningLight: "rgba(245, 158, 11 , .2)",
  danger: colors.red500,
  dangerLight: colors.red200,
  dangerDark: colors.red600,
  info: colors.blue600,
  infoLight: "rgba(96, 165, 250 , .2)",
  shadow: colors.shadowLight,
  gradients: {
    background: [colors.slate50, colors.slate200],
    surface: [colors.white, colors.slate50],
    primary: [colors.emerald500, colors.emerald600],
    success: [colors.emerald500, colors.emerald600],
    warning: [colors.amber500, colors.amber600],
    danger: [colors.red500, colors.red600],
    info: [colors.blue500, colors.blue600],
    muted: [colors.slate400, colors.slate500],
    empty: [colors.slate100, colors.slate200],
  },
  backgrounds: {
    input: colors.slate50,
    editInput: colors.white,
    iconContainer: colors.slate100,
  },
  statusBarStyle: "dark-content",
};

export const darkColors: ColorScheme = {
  surface: colors.slate900,
  card: colors.navy900,
  cardSecondary: colors.slate700,
  input: colors.slate950,
  modal: colors.navy900,
  text: colors.slate50,
  textSecondary: colors.slate400,
  textDarkPrimary: colors.emerald400,
  textOnPrimary: colors.white,
  primary: colors.emerald500,
  primaryHover: colors.emerald600,
  primaryLight: "rgba(16, 185, 129 , .2)",
  primaryContainer: colors.emeraldAlpha15,
  border: colors.navy700,
  borderSubtle: colors.navy800,
  borderActive: colors.emerald400,
  success: colors.emerald400,
  warning: colors.amber400,
  warningLight: "rgba(245, 158, 11 , .2)",
  danger: colors.red500,
  dangerLight: "rgba(239, 68, 68 , .2)",
  dangerDark: colors.red400,
  info: colors.blue400,
  infoLight: "rgba(96, 165, 250 , .2)",
  shadow: colors.shadowDark,
  gradients: {
    background: [colors.navy950, colors.navy900],
    surface: [colors.navy900, colors.slate900],
    primary: [colors.emerald500, colors.emerald600],
    success: [colors.emerald400, colors.emerald500],
    warning: [colors.amber400, colors.amber600],
    danger: [colors.red400, colors.red600],
    info: [colors.blue400, colors.blue500],
    muted: [colors.slate700, colors.slate900],
    empty: [colors.slate900, colors.navy900],
  },
  backgrounds: {
    input: colors.slate950,
    editInput: colors.slate950,
    iconContainer: colors.slate950,
  },
  statusBarStyle: "light-content",
};
