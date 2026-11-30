import { ComponentProps, ReactNode, useMemo } from "react";
import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet, Text, View } from "react-native";

import { createGlobalStyles } from "@/assets/styles/global.styles";
import { radii, spacing, typography } from "@/constant/designToken";
import useTheme from "@/hooks/useTheme";

import FontAwesome6 from "@expo/vector-icons/FontAwesome6";

interface Props {
  title: string;
  titleIcon: ComponentProps<typeof FontAwesome6>["name"];
  subtitle?: string;
  children?: ReactNode;
}

const Header = ({ title, titleIcon, subtitle, children }: Props) => {
  const { colors } = useTheme();

  const globalStyles = useMemo(() => createGlobalStyles(colors), [colors]);

  const styles = useMemo(
    () =>
      StyleSheet.create({
        header: {
          backgroundColor: colors.surface,
          padding: spacing.gutter,
          marginVertical: spacing.base,
          borderRadius: radii["5xl"],
          boxShadow: "0px 1px 2px 0px rgba(0, 0, 0, 0.05)",
        },
        iconContainer: {
          width: 48,
          height: 48,
          borderRadius: radii.full,
          justifyContent: "center",
          alignItems: "center",
          marginRight: spacing.base,
        },
        title: {
          ...typography.titleApp,
          color: colors.text,
        },
        subtitle: {
          marginTop: spacing["2xs"],
          ...typography.bodyMuted,
          color: colors.textSecondary,
        },
      }),
    [colors.textSecondary, colors.text, colors.surface],
  );

  return (
    <View style={styles.header}>
      <View style={globalStyles.titleContainer}>
        <LinearGradient
          colors={colors.gradients.primary}
          style={styles.iconContainer}
        >
          <FontAwesome6 color="#fff" name={titleIcon} size={18} />
        </LinearGradient>

        <View style={globalStyles.fullWidthContainer}>
          <Text style={styles.title}>{title}</Text>
          {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
        </View>
      </View>

      {children}
    </View>
  );
};

export default Header;
