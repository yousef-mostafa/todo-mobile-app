import { useMemo } from "react";
import Constants from "expo-constants";
import { LinearGradient } from "expo-linear-gradient";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { createGlobalStyles } from "@/assets/styles/global.styles";
import DangerZone from "@/components/DangerZone";
import Header from "@/components/Header";
import Preferences from "@/components/Preferences";
import ProgressStats from "@/components/ProgressStats";
import { spacing } from "@/constant/designToken";
import useTheme from "@/hooks/useTheme";

const version = Constants.expoConfig?.version ?? "0.0.0";

const SettingsTab = () => {
  const { colors } = useTheme();

  const globalStyles = useMemo(() => createGlobalStyles(colors), [colors]);

  const styles = useMemo(
    () =>
      StyleSheet.create({
        content: {
          gap: spacing.base,
          paddingBottom: 120,
        },
      }),
    [],
  );

  return (
    <LinearGradient
      colors={colors.gradients.background}
      style={globalStyles.container}
    >
      <SafeAreaView style={globalStyles.safeArea}>
        <Header
          subtitle="Productivity metrics & controls"
          title="Configuration"
          titleIcon="sliders"
        />

        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
          style={globalStyles.scrollView}
        >
          <ProgressStats />
          <Preferences />
          <DangerZone />

          <View
            style={{ flex: 1, alignItems: "center", gap: 4, marginTop: 28 }}
          >
            <Text
              style={{
                fontSize: 12,
                fontWeight: "bold",
                color: colors.textSecondary,
              }}
            >
              {`TaskFlow v${version}`}
            </Text>
            <Text
              style={{
                fontSize: 14,
                color: colors.textSecondary,
              }}
            >
              Designed for everyday focus & calm
            </Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
};

export default SettingsTab;
