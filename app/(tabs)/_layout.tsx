import { Tabs } from "expo-router";

import useTheme from "@/hooks/useTheme";

import FontAwesome6 from "@expo/vector-icons/FontAwesome6";

const TabsLayout = () => {
  const { colors, spacing, typography } = useTheme();

  const routes = [
    {
      name: "index",
      title: "Todos",
      icon: "bolt",
    },
    // {
    //   name: "profile",
    //   title: "Profile",
    //   icon: "user",
    // },
    {
      name: "settings",
      title: "Settings",
      icon: "gear",
    },
  ];

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopWidth: 1,
          borderTopColor: colors.border,
          height: spacing.bottomNavHeight,
          paddingBottom: 14,
          paddingTop: 8,
        },
        tabBarLabelStyle: {
          fontSize: typography.tabLabel.fontSize,
          fontWeight: typography.tabLabel.fontWeight,
          lineHeight: typography.tabLabel.lineHeight,
        },
        headerShown: false,
      }}
    >
      {routes.map((route) => (
        <Tabs.Screen
          key={route.name}
          name={route.name}
          options={{
            title: route.title,
            tabBarIcon: ({ color, size }) => (
              <FontAwesome6
                color={color as string}
                name={route.icon}
                size={size}
              />
            ),
          }}
        />
      ))}
    </Tabs>
  );
};

export default TabsLayout;
