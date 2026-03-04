import React, { createContext, useState, useContext, useEffect } from 'react';
import * as SecureStore from 'expo-secure-store';
import { api } from '../services/api';

export type User = {
    id: string;
    email: string;
    handle: string;
    birthYear: number;
    location: string;
    isAfrica: boolean;
    totalViews: number;
    totalLikes: number;
    followers: number;
};

type AuthContextType = {
    isAuthenticated: boolean;
    isLoading: boolean;
    user: User | null;
    login: (token: string, userData: any) => Promise<void>;
    logout: () => Promise<void>;
    updateUser: (data: Partial<User>) => void;
};

const AuthContext = createContext<AuthContextType>({
    isAuthenticated: false,
    isLoading: true,
    user: null,
    login: async () => { },
    logout: async () => { },
    updateUser: () => { }
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [user, setUser] = useState<User | null>(null);

    // Check token on app load
    useEffect(() => {
        const checkToken = async () => {
            try {
                const token = await SecureStore.getItemAsync('afroglobe_jwt');
                if (token) {
                    // Verify token by trying to fetch profile
                    const res = await api.get('/users/profile');
                    setUser(res.data);
                    setIsAuthenticated(true);
                }
            } catch (error) {
                console.log("No valid session found or network error", error);
                await SecureStore.deleteItemAsync('afroglobe_jwt');
            } finally {
                setIsLoading(false);
            }
        };
        checkToken();
    }, []);

    const login = async (token: string, userData: any) => {
        await SecureStore.setItemAsync('afroglobe_jwt', token);
        setUser(userData);
        setIsAuthenticated(true);
    };

    const logout = async () => {
        await SecureStore.deleteItemAsync('afroglobe_jwt');
        setUser(null);
        setIsAuthenticated(false);
    };

    const updateUser = (data: Partial<User>) => {
        if (user) {
            setUser({ ...user, ...data });
        }
    };

    return (
        <AuthContext.Provider value={{ isAuthenticated, isLoading, user, login, logout, updateUser }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
