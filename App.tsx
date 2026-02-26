import React from "react";
import { NavigationContainer, DefaultTheme, DarkTheme } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { StatusBar } from "expo-status-bar";
import { Feather } from "@expo/vector-icons";
import { colors } from "./src/theme/colors";
import FeedScreen from "./src/screens/FeedScreen";
import ExploreScreen from "./src/screens/ExploreScreen";
import CreateScreen from "./src/screens/CreateScreen";
import MessagesScreen from "./src/screens/MessagesScreen";
import ProfileScreen from "./src/screens/ProfileScreen";

const Tab = createBottomTabNavigator();

const navTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: colors.background,
    card: colors.background,
    text: colors.foreground,
    border: colors.border,
    primary: colors.primary,
  },
};

export default function App() {
  return (
    <NavigationContainer theme={navTheme}>
      <StatusBar style="light" />
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarStyle: {
            backgroundColor: "#020617",
            borderTopColor: colors.border,
            height: 64,
          },
          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: "#6B7280",
          tabBarLabelStyle: {
            fontSize: 10,
          },
          tabBarIcon: ({ color, size }) => {
            let iconName: string = "home";
            if (route.name === "Feed") iconName = "home";
            if (route.name === "Explore") iconName = "search";
            if (route.name === "Create") iconName = "plus-square";
            if (route.name === "Messages") iconName = "message-circle";
            if (route.name === "Profile") iconName = "user";
            return <Feather name={iconName as any} size={size} color={color} />;
          },
        })}
      >
        <Tab.Screen name="Feed" component={FeedScreen} options={{ title: "Accueil" }} />
        <Tab.Screen name="Explore" component={ExploreScreen} options={{ title: "Explorer" }} />
        <Tab.Screen
          name="Create"
          component={CreateScreen}
          options={{
            title: "",
            tabBarIcon: ({ color }) => (
              <Feather
                name="plus"
                size={22}
                color={colors.primaryForeground}
                style={{
                  backgroundColor: colors.primary,
                  padding: 14,
                  borderRadius: 16,
                }}
              />
            ),
          }}
        />
        <Tab.Screen name="Messages" component={MessagesScreen} options={{ title: "Messages" }} />
        <Tab.Screen name="Profile" component={ProfileScreen} options={{ title: "Profil" }} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

