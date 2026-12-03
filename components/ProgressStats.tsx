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
  color: "infoLight" | "primaryLight" | "warningLight";
  title: string;
  icon: ComponentProps<typeof FontAwesome6>["name"];
  iconColor: "info" | "success" | "warning";
  value: number;
  label: {
    icon?: ComponentProps<typeof FontAwesome6>["name"];
    text: string;
  };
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
          justifyContent: "space-between",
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

        tagContainer: {
          flexDirection: "row",
          alignItems: "center",
          gap: spacing.xs,
          borderRadius: radii.full,
          paddingVertical: spacing.sm,
          paddingHorizontal: spacing.md,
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
  const ratio: number = Math.round((completedTodos * 100) / totalTodos) || 0;

  const items: ProgressItem[] = [
    {
      key: "total",
      color: "infoLight",
      title: "Total Todos",
      icon: "list-check",
      iconColor: "info",
      value: totalTodos,
      label: {
        icon: "folder-open",
        text: "All items",
      },
    },
    {
      key: "completed",
      color: "primaryLight",
      title: "Completed",
      icon: "circle-check",
      iconColor: "success",
      value: completedTodos,
      label: {
        text: "Ratio",
      },
    },
    {
      key: "active",
      color: "warningLight",
      title: "Active",
      icon: "clock",
      iconColor: "warning",
      value: activeTodos,
      label: {
        icon: "hourglass-start",
        text: "In flow",
      },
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
            style={[
              styles.statCard,
              { borderLeftColor: colors[item.iconColor] },
            ]}
          >
            <View
              style={[
                styles.sideLine,
                { backgroundColor: colors[item.iconColor] },
              ]}
            />
            <View style={{ flexDirection: "row" }}>
              <View
                style={[
                  styles.statIcon,
                  { backgroundColor: colors[item.color] },
                ]}
              >
                <FontAwesome6
                  color={colors[item.iconColor]}
                  name={item.icon}
                  size={20}
                />
              </View>

              <View>
                <Text style={styles.statNumber}>{item.value}</Text>
                <Text style={styles.statLabel}>{item.title}</Text>
              </View>
            </View>
            <View
              style={[
                styles.tagContainer,
                { backgroundColor: colors[item.color] },
              ]}
            >
              {item.label.icon ? (
                <FontAwesome6
                  color={colors[item.iconColor]}
                  name={item.icon}
                  size={12}
                />
              ) : (
                <Text
                  style={{ color: colors[item.iconColor], fontWeight: "bold" }}
                >
                  {ratio}%
                </Text>
              )}
              <Text
                style={{
                  color: colors[item.iconColor],
                  fontSize: 12,
                  fontWeight: "bold",
                }}
              >
                {item.label.text}
              </Text>
            </View>
          </View>
        ))}
      </View>
    </View>
  );
};

export default ProgressStats;
