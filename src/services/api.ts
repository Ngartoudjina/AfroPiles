import axios from "axios";
import * as SecureStore from "expo-secure-store";
import { Platform } from "react-native";

// Configure base URL based on platform/emulator
// 10.0.2.2 is used by Android Emulators to reach localhost
// localhost is used by iOS Simulators
const getBaseUrl = () => {
    if (Platform.OS === "android") {
        return "http://10.0.2.2:3000/api";
    }
    return "http://localhost:3000/api"; // Default fallback
};

export const api = axios.create({
    baseURL: getBaseUrl(),
    timeout: 10000,
});

// Automatically attach the JWT token to all requests if present
api.interceptors.request.use(async (config) => {
    try {
        const token = await SecureStore.getItemAsync("afroglobe_jwt");
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
    } catch (error) {
        console.error("Error attaching token:", error);
    }
    return config;
});
