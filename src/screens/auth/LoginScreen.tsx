import React, { useState } from "react";
import { View, Text, StyleSheet, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView } from "react-native";
import { Feather } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { colors } from "../../theme/colors";
import { useAuth } from "../../context/AuthContext";
import { api } from "../../services/api";

const LoginScreen: React.FC = () => {
    const navigation = useNavigation<any>();
    const { login } = useAuth();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const handleLogin = async () => {
        if (email && password) {
            try {
                setIsLoading(true);
                const response = await api.post("/auth/login", {
                    identifier: email,
                    password: password,
                });

                await login(response.data.token, response.data.user);
                navigation.navigate("Main"); // Redirect to Main Feed
            } catch (error: any) {
                alert(error.response?.data?.error || "Identifiants invalides ou erreur système.");
            } finally {
                setIsLoading(false);
            }
        }
    };

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                        <Feather name="x" size={24} color={colors.foreground} />
                    </TouchableOpacity>
                </View>

                <View style={styles.brandContainer}>
                    <Text style={styles.title}>Connexion</Text>
                    <Text style={styles.subtitle}>Gérez votre compte, regardez des vidéos, commentez et bien plus encore.</Text>
                </View>

                <View style={styles.form}>
                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Email ou nom d'utilisateur</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="Email"
                            placeholderTextColor={colors.muted}
                            value={email}
                            onChangeText={setEmail}
                            autoCapitalize="none"
                            keyboardType="email-address"
                        />
                    </View>

                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Mot de passe</Text>
                        <View style={styles.passwordContainer}>
                            <TextInput
                                style={styles.passwordInput}
                                placeholder="Mot de passe"
                                placeholderTextColor={colors.muted}
                                value={password}
                                onChangeText={setPassword}
                                secureTextEntry={!showPassword}
                            />
                            <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={styles.eyeBtn}>
                                <Feather name={showPassword ? "eye" : "eye-off"} size={20} color={colors.muted} />
                            </TouchableOpacity>
                        </View>
                    </View>

                    <TouchableOpacity style={styles.forgotPassword}>
                        <Text style={styles.forgotPasswordText}>Mot de passe oublié ?</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={[styles.loginButton, (!email || !password || isLoading) && styles.loginButtonDisabled]}
                        disabled={!email || !password || isLoading}
                        onPress={handleLogin}
                    >
                        <Text style={[styles.loginButtonText, (!email || !password || isLoading) && styles.loginButtonTextDisabled]}>
                            {isLoading ? "Connexion..." : "Connexion"}
                        </Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.socialAuthContainer}>
                    <View style={styles.divider}>
                        <View style={styles.line} />
                        <Text style={styles.dividerText}>Ou connectez-vous avec</Text>
                        <View style={styles.line} />
                    </View>

                    <View style={styles.socialButtonsRow}>
                        <TouchableOpacity style={styles.socialButton}>
                            <Feather name="facebook" size={24} color="#1877F2" />
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.socialButton}>
                            <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 20 }}>G</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.socialButton}>
                            <Feather name="twitter" size={24} color="#1DA1F2" />
                        </TouchableOpacity>
                    </View>
                </View>

                <View style={styles.footer}>
                    <Text style={styles.footerText}>Vous n'avez pas de compte ? </Text>
                    <TouchableOpacity onPress={() => navigation.navigate("Register")}>
                        <Text style={styles.footerLink}>S'inscrire</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    scrollContent: {
        flexGrow: 1,
        padding: 24,
    },
    header: {
        paddingTop: 30,
        marginBottom: 30,
    },
    backButton: {
        width: 40,
        height: 40,
        justifyContent: "center",
    },
    brandContainer: {
        marginBottom: 40,
    },
    title: {
        fontSize: 28,
        fontWeight: "bold",
        color: colors.foreground,
        marginBottom: 12,
    },
    subtitle: {
        fontSize: 15,
        color: colors.muted,
        lineHeight: 22,
    },
    form: {
        marginBottom: 30,
    },
    inputGroup: {
        marginBottom: 20,
    },
    label: {
        fontSize: 14,
        fontWeight: "600",
        color: colors.foreground,
        marginBottom: 8,
    },
    input: {
        backgroundColor: "rgba(255,255,255,0.05)",
        borderWidth: 1,
        borderColor: "rgba(255,255,255,0.1)",
        borderRadius: 12,
        paddingHorizontal: 16,
        paddingVertical: 14,
        color: colors.foreground,
        fontSize: 16,
    },
    passwordContainer: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "rgba(255,255,255,0.05)",
        borderWidth: 1,
        borderColor: "rgba(255,255,255,0.1)",
        borderRadius: 12,
    },
    passwordInput: {
        flex: 1,
        paddingHorizontal: 16,
        paddingVertical: 14,
        color: colors.foreground,
        fontSize: 16,
    },
    eyeBtn: {
        padding: 14,
    },
    forgotPassword: {
        alignItems: "flex-start",
        marginBottom: 24,
    },
    forgotPasswordText: {
        color: colors.foreground,
        fontSize: 14,
        fontWeight: "600",
    },
    loginButton: {
        backgroundColor: colors.primary,
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: "center",
    },
    loginButtonDisabled: {
        backgroundColor: "rgba(250, 204, 21, 0.3)",
    },
    loginButtonText: {
        color: colors.primaryForeground,
        fontSize: 16,
        fontWeight: "bold",
    },
    loginButtonTextDisabled: {
        color: "rgba(0,0,0,0.4)",
    },
    socialAuthContainer: {
        marginBottom: 40,
    },
    divider: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 24,
    },
    line: {
        flex: 1,
        height: 1,
        backgroundColor: "rgba(255,255,255,0.1)",
    },
    dividerText: {
        color: colors.muted,
        paddingHorizontal: 16,
        fontSize: 14,
    },
    socialButtonsRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        gap: 16,
    },
    socialButton: {
        flex: 1,
        height: 56,
        backgroundColor: "rgba(255,255,255,0.05)",
        borderRadius: 12,
        alignItems: "center",
        justifyContent: "center",
        borderWidth: 1,
        borderColor: "rgba(255,255,255,0.1)",
    },
    footer: {
        flexDirection: "row",
        justifyContent: "center",
        marginTop: "auto",
    },
    footerText: {
        color: colors.muted,
        fontSize: 14,
    },
    footerLink: {
        color: colors.primary,
        fontSize: 14,
        fontWeight: "bold",
    },
});

export default LoginScreen;
