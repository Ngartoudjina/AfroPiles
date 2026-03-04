import React from "react";
import { NavigationContainer, DarkTheme } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { StatusBar } from "expo-status-bar";
import { Feather } from "@expo/vector-icons";
import { colors } from "./src/theme/colors";
import FeedScreen from "./src/screens/FeedScreen";
import ExploreScreen from "./src/screens/ExploreScreen";
import ChallengesScreen from "./src/screens/ChallengesScreen";
import CreateScreen from "./src/screens/CreateScreen";
import MessagesScreen from "./src/screens/MessagesScreen";
import ProfileScreen from "./src/screens/ProfileScreen";
import LiveScreen from "./src/screens/LiveScreen";
import SettingsScreen from "./src/screens/SettingsScreen";
import MonetizationScreen from "./src/screens/MonetizationScreen";
import VerificationScreen from "./src/screens/VerificationScreen";
import PrivacyPolicyScreen from "./src/screens/PrivacyPolicyScreen";
import LoginScreen from "./src/screens/auth/LoginScreen";
import RegisterScreen from "./src/screens/auth/RegisterScreen";
import VerifyOtpScreen from "./src/screens/auth/VerifyOtpScreen";
import AuthGateModal from "./src/components/AuthGateModal";
import { AuthProvider, useAuth } from "./src/context/AuthContext";
import { useState } from "react";
import { View, Text } from "react-native"; // Added for the Create button style

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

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

// Create a component that consumes Auth context specifically for tabs
const MainTabNavigator = () => {
  const { isAuthenticated } = useAuth();
  const [authGateVisible, setAuthGateVisible] = useState(false);
  const [authGateMessage, setAuthGateMessage] = useState("");

  const handleProtectedAction = (e: any, message: string) => {
    if (!isAuthenticated) {
      e.preventDefault();
      setAuthGateMessage(message);
      setAuthGateVisible(true);
    }
  };

  return (
    <>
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
            if (route.name === "Challenges") iconName = "award";
            if (route.name === "Create") iconName = "plus-square";
            if (route.name === "Messages") iconName = "message-circle";
            if (route.name === "Profile") iconName = "user";
            return <Feather name={iconName as any} size={size} color={color} />;
          },
        })}
      >
        <Tab.Screen name="Feed" component={FeedScreen} options={{ title: "Accueil" }} />
        <Tab.Screen name="Explore" component={ExploreScreen} options={{ title: "Explorer" }} />
        <Tab.Screen name="Challenges" component={ChallengesScreen} options={{ title: "Défis" }} />
        <Tab.Screen
          name="Create"
          component={CreateScreen}
          options={{
            tabBarIcon: () => (
              <View style={{
                backgroundColor: colors.primary,
                padding: 14,
                borderRadius: 16,
              }}>
                <Feather name="plus" size={22} color={colors.primaryForeground} />
              </View>
            ),
            title: "",
          }}
          listeners={{
            tabPress: (e) => handleProtectedAction(e, "Connectez-vous pour publier une vidéo ou lancer un Live."),
          }}
        />
        <Tab.Screen
          name="Messages"
          component={MessagesScreen}
          options={{ title: "Messages" }}
          listeners={{
            tabPress: (e) => handleProtectedAction(e, "Connectez-vous pour discuter avec vos amis."),
          }}
        />
        <Tab.Screen
          name="Profile"
          component={ProfileScreen}
          options={{ title: "Profil" }}
          listeners={{
            tabPress: (e) => handleProtectedAction(e, "Connectez-vous pour accéder à votre profil et paramètres."),
          }}
        />
        <Tab.Screen
          name="LiveStream"
          component={LiveScreen}
          options={{
            tabBarButton: () => null,
            tabBarStyle: { display: "none" },
            title: ""
          }}
        />
        <Tab.Screen
          name="Settings"
          component={SettingsScreen}
          options={{ tabBarButton: () => null, tabBarStyle: { display: "none" } }}
        />
        <Tab.Screen
          name="Monetization"
          component={MonetizationScreen}
          options={{ tabBarButton: () => null, tabBarStyle: { display: "none" } }}
        />
        <Tab.Screen
          name="Verification"
          component={VerificationScreen}
          options={{ tabBarButton: () => null, tabBarStyle: { display: "none" } }}
        />
        <Tab.Screen
          name="PrivacyPolicy"
          component={PrivacyPolicyScreen}
          options={{ tabBarButton: () => null, tabBarStyle: { display: "none" } }}
        />
      </Tab.Navigator>

      <AuthGateModal
        visible={authGateVisible}
        message={authGateMessage}
        onClose={() => setAuthGateVisible(false)}
      />
    </>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <AppNavigator />
    </AuthProvider>
  );
}

const AppNavigator = () => {
  const { isLoading } = useAuth();

  if (isLoading) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.background, justifyContent: "center", alignItems: "center" }}>
        <Text style={{ color: colors.foreground }}>Chargement d'AfroGlobe...</Text>
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Main" component={MainTabNavigator} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Register" component={RegisterScreen} />
        <Stack.Screen name="VerifyOtp" component={VerifyOtpScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
