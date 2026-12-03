import { useMemo } from "react";
import { useQuery } from "convex/react";
import { LinearGradient } from "expo-linear-gradient";
import { FlatList, StatusBar, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { createGlobalStyles } from "@/assets/styles/global.styles";
import AddTodo from "@/components/AddTodo";
import EmptyState from "@/components/EmptyState";
import Header from "@/components/Header";
import LoadingSpinner from "@/components/LoadingSpinner";
import TodoCard from "@/components/TodoCard";
import { radii, spacing } from "@/constant/designToken";
import { api } from "@/convex/_generated/api";
import { Doc } from "@/convex/_generated/dataModel";
import useTheme from "@/hooks/useTheme";

type Todo = Doc<"todos">;

export default function Index() {
  const { colors } = useTheme();

  const globalStyles = useMemo(() => createGlobalStyles(colors), [colors]);

  const styles = useMemo(
    () =>
      StyleSheet.create({
        progressContainer: {
          marginTop: spacing.base,
        },
        progressTextContainer: {
          marginBottom: spacing.xs,
          flexDirection: "row",
          justifyContent: "space-between",
        },
        progressTitle: {
          fontSize: 12,
          fontWeight: "bold",
          color: colors.textSecondary,
          textTransform: "uppercase",
        },
        progressText: {
          fontSize: 14,
          fontWeight: "bold",
          color: colors.textDarkPrimary,
        },
        progressBar: {
          height: 8,
          borderRadius: radii.full,
          overflow: "hidden",
          backgroundColor: colors.border,
        },
        progressFill: {
          height: "100%",
          borderRadius: radii.full,
        },
        todoList: {
          flex: 1,
        },
        todoListContent: {
          gap: spacing.md,
          paddingBottom: 100,
        },
      }),
    [colors.border, colors.textSecondary, colors.textDarkPrimary],
  );

  const todos: Todo[] | undefined = useQuery(api.todos.getTodos);
  const isLoading = todos === undefined;

  const completedCount = todos
    ? todos.filter((todo) => todo.isCompleted).length
    : 0;

  const totalCount = todos ? todos.length : 0;
  const completedPercentage =
    totalCount > 0 ? (completedCount / totalCount) * 100 : 0;

  if (isLoading)
    return (
      <LoadingSpinner
        showMessage
        message="Loading your todos..."
        size="large"
      />
    );

  return (
    <LinearGradient
      colors={colors.gradients.background}
      style={globalStyles.container}
    >
      <StatusBar barStyle={colors.statusBarStyle} />
      <SafeAreaView style={globalStyles.safeArea}>
        <Header
          subtitle={`${completedCount} of ${totalCount} Complete`}
          title="My Tasks"
          titleIcon="bolt"
        >
          <View style={styles.progressContainer}>
            <View style={styles.progressTextContainer}>
              <Text style={styles.progressTitle}>Progress</Text>

              <Text style={styles.progressText}>
                {Math.round(completedPercentage)} %
              </Text>
            </View>

            <View style={styles.progressBar}>
              <LinearGradient
                colors={colors.gradients.success}
                style={[
                  styles.progressFill,
                  { width: `${completedPercentage}%` },
                ]}
              />
            </View>
          </View>
        </Header>
        <FlatList
          contentContainerStyle={[
            styles.todoListContent,
            !todos.length && { flex: 1, justifyContent: "center" },
          ]}
          data={todos}
          keyboardShouldPersistTaps="handled"
          keyExtractor={(item) => item._id}
          ListEmptyComponent={
            <EmptyState
              icon="clipboard"
              subtitle="Add your first todo above to get started"
              title="No todos yet!"
            />
          }
          renderItem={({ item }: { item: Todo }) => <TodoCard item={item} />}
          showsVerticalScrollIndicator={false}
          style={styles.todoList}
        />
        <AddTodo />
      </SafeAreaView>
    </LinearGradient>
  );
}
