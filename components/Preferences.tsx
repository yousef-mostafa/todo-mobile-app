import { ComponentProps, useMemo, useState } from "react";
import { StyleSheet, Switch, Text, View } from "react-native";

import { createGlobalStyles } from "@/assets/styles/global.styles";
import { radii, spacing, typography } from "@/constant/designToken";
import useTheme from "@/hooks/useTheme";

import FontAwesome6 from "@expo/vector-icons/FontAwesome6";

interface PreferenceItem {
  key: string;
  color: "cardSecondary" | "primaryLight";
  title: string;
  icon: ComponentProps<typeof FontAwesome6>["name"];
  iconColor: "textSecondary" | "textDarkPrimary";
  value: boolean;
  onChange: () => void;
}

const Preferences = () => {
  const [isNotificationsEnabled, setIsNotificationsEnabled] = useState(true);

  const { isDarkMode, toggleDarkMode, colors } = useTheme();

  const globalStyles = useMemo(() => createGlobalStyles(colors), [colors]);

  const styles = useMemo(
    () =>
      StyleSheet.create({
        settingItem: {
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          paddingVertical: spacing.base,
          borderBottomWidth: 1,
          borderBottomColor: colors.borderSubtle,
        },
        settingLeft: {
          flexDirection: "row",
          alignItems: "center",
          flex: 1,
        },
        settingIcon: {
          width: 36,
          height: 36,
          borderRadius: radii.full,
          justifyContent: "center",
          alignItems: "center",
          marginRight: spacing.base,
        },
        settingText: {
          fontSize: typography.bodyDefault.fontSize,
          fontWeight: "600",
          color: colors.text,
        },
      }),
    [colors.borderSubtle, colors.text],
  );

  const items: PreferenceItem[] = [
    {
      key: "dark-mode",
      color: "cardSecondary",
      title: "Dark Mode",
      icon: "moon",
      iconColor: "textSecondary",
      value: isDarkMode,
      onChange: toggleDarkMode,
    },
    {
      key: "notifications",
      color: "primaryLight",
      title: "Notifications",
      icon: "bell",
      iconColor: "textDarkPrimary",
      value: isNotificationsEnabled,
      onChange: () => setIsNotificationsEnabled((current) => !current),
    },
  ];

  return (
    <View>
      <View
        style={{
          flexDirection: "row",
          gap: spacing.sm,
          alignItems: "center",
          marginBottom: spacing.base,
        }}
      >
        <FontAwesome6 color={colors.textDarkPrimary} name="sliders" size={15} />
        <Text style={globalStyles.sectionTitle}>App Preferences</Text>
      </View>

      <View
        style={{
          backgroundColor: colors.surface,
          borderRadius: radii.xl,
          paddingHorizontal: spacing.base,
          boxShadow: "0px 1px 2px 0px rgba(0, 0, 0, 0.05)",
        }}
      >
        {items.map((item, index) => (
          <View
            key={item.key}
            style={[
              styles.settingItem,
              index === items.length - 1 && { borderBottomWidth: 0 },
            ]}
          >
            <View style={styles.settingLeft}>
              <View
                style={[
                  styles.settingIcon,
                  { backgroundColor: colors[item.color] },
                ]}
              >
                <FontAwesome6
                  color={colors[item.iconColor]}
                  name={item.icon}
                  size={16}
                />
              </View>
              <Text style={styles.settingText}>{item.title}</Text>
            </View>
            <Switch
              ios_backgroundColor={colors.border}
              thumbColor={"#fff"}
              trackColor={{ false: colors.border, true: colors[item.color] }}
              value={item.value}
              onValueChange={item.onChange}
            />
          </View>
        ))}
      </View>
    </View>
  );
};

export default Preferences;
