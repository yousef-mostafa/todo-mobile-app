import { useMemo } from "react";
import { useMutation } from "convex/react";
import { Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";

import { radii, spacing, typography } from "@/constant/designToken";
import { api } from "@/convex/_generated/api";
import useTheme from "@/hooks/useTheme";

import FontAwesome from "@expo/vector-icons/FontAwesome";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";

const DangerZone = () => {
  const { colors } = useTheme();

  const styles = useMemo(
    () =>
      StyleSheet.create({
        sectionTitleDanger: {
          ...typography.sectionTitle,
          color: colors.danger,
        },
        actionButton: {
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          padding: spacing.base,
          backgroundColor: colors.surface,
          borderRadius: radii.xl,
          boxShadow: "0px 1px 2px 0px rgba(0, 0, 0, 0.05)",
        },
        actionLeft: {
          flexDirection: "row",
          alignItems: "center",
          flex: 1,
        },
        actionIcon: {
          width: 36,
          height: 36,
          borderRadius: radii.full,
          justifyContent: "center",
          alignItems: "center",
          marginRight: spacing.base,
          backgroundColor: colors.dangerLight,
        },
        actionTextDanger: {
          fontSize: typography.bodyDefault.fontSize,
          fontWeight: "600",
          color: colors.dangerDark,
        },
      }),
    [colors.dangerDark, colors.surface, colors.danger, colors.dangerLight],
  );

  const clearAllTodos = useMutation(api.todos.resetApp);

  const handleResetApp = async () => {
    Alert.alert(
      "Reset App",
      "⚠️ This will delete ALL your todos permanently. This action cannot be undone.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete All",
          style: "destructive",
          onPress: async () => {
            try {
              const result = await clearAllTodos();
              Alert.alert(
                "App Reset",
                `Successfully deleted ${result.deletedCount} todo${result.deletedCount === 1 ? "" : "s"}. Your app has been reset.`,
              );
            } catch {
              Alert.alert("Error", "Failed to reset app");
            }
          },
        },
      ],
    );
  };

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
        <FontAwesome color={colors.danger} name="warning" size={15} />
        <Text style={styles.sectionTitleDanger}>Danger Zone</Text>
      </View>

      <TouchableOpacity
        activeOpacity={0.7}
        style={[styles.actionButton, { borderBottomWidth: 0 }]}
        onPress={handleResetApp}
      >
        <View style={styles.actionLeft}>
          <View style={styles.actionIcon}>
            <FontAwesome6
              color={colors.dangerDark}
              name="trash-can"
              size={16}
            />
          </View>
          <View>
            <Text style={styles.actionTextDanger}>Reset App Data</Text>
            <Text style={{ color: colors.textSecondary }}>
              Clear all todos and reset stats
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    </View>
  );
};

export default DangerZone;
