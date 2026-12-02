import { ComponentProps, useMemo } from "react";
import { useQuery } from "convex/react";
import { StyleSheet, Text, View } from "react-native";

import { createGlobalStyles } from "@/assets/styles/global.styles";
import { radii, spacing, typography } from "@/constant/designToken";
import { api } from "@/convex/_generated/api";
import useTheme from "@/hooks/useTheme";

import FontAwesome6 from "@expo/vector-icons/FontAwesome6";

interface ProgressItem {
  key: string;
  color: "info" | "success" | "warning";
  title: string;
  icon: ComponentProps<typeof FontAwesome6>["name"];
  value: number;
}

const ProgressStats = () => {
  const { colors } = useTheme();

  const globalStyles = useMemo(() => createGlobalStyles(colors), [colors]);

  const styles = useMemo(
    () =>
      StyleSheet.create({
        statsContainer: {
          gap: spacing.md,
        },
        statCard: {
          position: "relative",
          flexDirection: "row",
          alignItems: "center",
          padding: spacing.base,
          borderRadius: radii["2xl"],
          backgroundColor: colors.surface,
          boxShadow: "0px 1px 2px 0px rgba(0,0,0,.05)",
          overflow: "hidden",
        },
        sideLine: {
          position: "absolute",
          height: 100,
          width: 6,
          start: 0,
          top: 0,
        },
        statIcon: {
          marginHorizontal: spacing.base,
          width: 48,
          height: 48,
          borderRadius: radii.lg,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: colors.border,
        },
        statNumber: {
          ...typography.metricLarge,
          color: colors.text,
        },
        statLabel: {
          ...typography.bodyMuted,
          marginTop: spacing["2xs"],
          color: colors.textSecondary,
        },
      }),
    [colors.border, colors.text, colors.textSecondary, colors.surface],
  );

  const todos = useQuery(api.todos.getTodos);
  const totalTodos: number = todos ? todos.length : 0;
  const completedTodos: number = todos
    ? todos.filter((todo) => todo.isCompleted).length
    : 0;
  const activeTodos: number = totalTodos - completedTodos;

  const items: ProgressItem[] = [
    {
      key: "total",
      color: "info",
      title: "Total Todos",
      icon: "list-check",
      value: totalTodos,
    },
    {
      key: "completed",
      color: "success",
      title: "Completed",
      icon: "circle-check",
      value: completedTodos,
    },
    {
      key: "active",
      color: "warning",
      title: "Active",
      icon: "clock",
      value: activeTodos,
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
        <FontAwesome6
          color={colors.textDarkPrimary}
          name="square-poll-vertical"
          size={15}
        />
        <Text style={globalStyles.sectionTitle}>Progress Stats</Text>
      </View>

      <View style={styles.statsContainer}>
        {items.map((item) => (
          <View
            key={item.key}
            style={[styles.statCard, { borderLeftColor: colors[item.color] }]}
          >
            <View
              style={[styles.sideLine, { backgroundColor: colors[item.color] }]}
            />
            <View style={styles.statIcon}>
              <FontAwesome6
                color={colors[item.color]}
                name={item.icon}
                size={20}
              />
            </View>

            <View>
              <Text style={styles.statNumber}>{item.value}</Text>
              <Text style={styles.statLabel}>{item.title}</Text>
            </View>
          </View>
        ))}
      </View>
    </View>
  );
};

export default ProgressStats;
