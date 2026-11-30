import { useEffect, useMemo, useState } from "react";
import { useMutation } from "convex/react";
import { LinearGradient } from "expo-linear-gradient";
import {
  ActivityIndicator,
  Alert,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { radii, spacing, typography } from "@/constant/designToken";
import { api } from "@/convex/_generated/api";
import { Doc } from "@/convex/_generated/dataModel";
import useTheme from "@/hooks/useTheme";

import FontAwesome6 from "@expo/vector-icons/FontAwesome6";

type Todo = Doc<"todos">;

const TodoCard = ({ item }: { item: Todo }) => {
  const { colors } = useTheme();

  const styles = useMemo(
    () =>
      StyleSheet.create({
        todoItem: {
          backgroundColor: colors.surface,
          flexDirection: "row",
          alignItems: "center",
          padding: spacing.base,
          borderRadius: radii.full,
          shadowColor: colors.shadow,
          shadowOffset: {
            width: 0,
            height: 1,
          },
          shadowOpacity: 2,
          shadowRadius: 0,
          elevation: 4,
        },
        checkbox: {
          marginInlineEnd: spacing.md,
        },
        checkboxInner: {
          width: 32,
          height: 32,
          borderRadius: radii.full,
          borderWidth: 2,
          justifyContent: "center",
          alignItems: "center",
        },
        todoTextContainer: {
          flex: 1,
        },
        todoText: {
          ...typography.bodyDefault,
          fontWeight: "medium",
          color: colors.text,
        },
        todoTextCompleted: {
          textDecorationLine: "line-through",
          color: colors.textSecondary,
          opacity: 0.7,
        },
        todoActions: {
          flexDirection: "row",
          alignItems: "center",
          gap: spacing.sm,
          marginLeft: spacing.sm,
        },
        actionButton: {
          width: 36,
          height: 36,
          borderRadius: radii.full,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: colors.backgrounds.iconContainer,
        },
        editContainer: {
          flex: 1,
        },
        editInput: {
          borderWidth: 2,
          borderRadius: radii.full,
          paddingHorizontal: spacing.base,
          paddingVertical: spacing.sm,
          fontSize: typography.bodyDefault.fontSize,
          fontWeight: typography.bodyDefault.fontWeight,
          marginBottom: spacing.sm,
          backgroundColor: colors.backgrounds.editInput,
          borderColor: colors.primary,
          color: colors.text,
        },
        editButtons: {
          flexDirection: "row",
          justifyContent: "flex-end",
          gap: spacing.sm,
        },
        editButton: {
          flexDirection: "row",
          alignItems: "center",
          gap: spacing.xs,
          paddingHorizontal: spacing.base,
          paddingVertical: spacing.xs,
          borderRadius: radii.full,
        },
        editButtonText: {
          color: "#ffffff",
          fontSize: 14,
        },
      }),
    [
      colors.surface,
      colors.shadow,
      colors.text,
      colors.textSecondary,
      colors.backgrounds.editInput,
      colors.primary,
      colors.backgrounds.iconContainer,
    ],
  );

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [editText, setEditText] = useState<string>(item.text);

  useEffect(() => {
    return () => {
      setEditText(item.text);
    };
  }, [item]);

  const toggleTodoIsComplete = useMutation(api.todos.ToggleTodoIsComplete);
  const updateTodo = useMutation(api.todos.updateTodo);
  const deleteTodo = useMutation(api.todos.deleteTodo);

  async function handleToggleComplete() {
    setIsLoading(true);
    try {
      await toggleTodoIsComplete({ id: item._id });
    } catch (error) {
      Alert.alert(
        "Error",
        `Failed to ${item.isCompleted ? "mark task as active" : "complete task"}: ` +
          error,
      );
    } finally {
      setIsLoading(false);
    }
  }

  async function handleSaveEdit() {
    setIsLoading(true);
    const trimmedValue = editText.trim();
    if (trimmedValue === item.text) {
      setIsEditing(false);
      setIsLoading(false);
      return;
    }
    try {
      await updateTodo({ id: item._id, text: trimmedValue });
      setIsEditing(false);
    } catch (error) {
      Alert.alert("Error", `Failed to update "${item.text}": \n` + error);
    } finally {
      setIsLoading(false);
    }
  }

  async function handleDelete() {
    setIsLoading(true);
    try {
      await deleteTodo({ id: item._id });
    } catch (error) {
      Alert.alert("Error", `Failed to delete "${item.text}": \n` + error);
    } finally {
      setIsLoading(false);
    }
  }

  function handleDeleteConfirmationAlert() {
    Alert.alert("Delete Todo", "Are you sure you want to delete this todo?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => handleDelete(),
      },
    ]);
  }

  return (
    <Pressable style={styles.todoItem} onPress={handleToggleComplete}>
      {/* checkbox */}
      <TouchableOpacity
        activeOpacity={0.7}
        style={styles.checkbox}
        onPress={handleToggleComplete}
      >
        <LinearGradient
          colors={
            item.isCompleted ? colors.gradients.success : colors.gradients.empty
          }
          style={[
            styles.checkboxInner,
            {
              borderColor: item.isCompleted ? "transparent" : colors.border,
            },
          ]}
        >
          {item.isCompleted && (
            <FontAwesome6 color="#fff" name="check" size={12} />
          )}
        </LinearGradient>
      </TouchableOpacity>

      {isEditing ? (
        <View style={styles.editContainer}>
          <TextInput
            autoFocus
            placeholder="Edit your task..."
            placeholderTextColor={colors.textSecondary}
            style={styles.editInput}
            value={editText}
            onChangeText={setEditText}
          />
          <View style={styles.editButtons}>
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => {
                setIsEditing(false);
                setEditText(item.text);
              }}
            >
              <LinearGradient
                colors={colors.gradients.muted}
                style={styles.editButton}
              >
                <FontAwesome6 color="#fff" name="xmark" size={14} />
                <Text style={styles.editButtonText}>Cancel</Text>
              </LinearGradient>
            </TouchableOpacity>
            <TouchableOpacity activeOpacity={0.8} onPress={handleSaveEdit}>
              <LinearGradient
                colors={colors.gradients.primary}
                style={styles.editButton}
              >
                <FontAwesome6 color="#fff" name="check" size={14} />
                <Text style={styles.editButtonText}>Save</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </View>
      ) : (
        <>
          <View style={styles.todoTextContainer}>
            <Text
              numberOfLines={1}
              style={[
                styles.todoText,
                item.isCompleted && styles.todoTextCompleted,
              ]}
            >
              {item.text}
              {isLoading && (
                <ActivityIndicator color={colors.primary} size="small" />
              )}
            </Text>
          </View>
          <View style={styles.todoActions}>
            <TouchableOpacity
              activeOpacity={0.8}
              style={styles.actionButton}
              onPress={() => setIsEditing(true)}
            >
              <FontAwesome6 color={colors.warning} name="pencil" size={14} />
            </TouchableOpacity>
            <TouchableOpacity
              activeOpacity={0.8}
              style={styles.actionButton}
              onPress={handleDeleteConfirmationAlert}
            >
              <FontAwesome6 color={colors.danger} name="trash-alt" size={14} />
            </TouchableOpacity>
          </View>
        </>
      )}
    </Pressable>
  );
};

export default TodoCard;
