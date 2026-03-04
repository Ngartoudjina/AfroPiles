import React, { useState } from "react";
import { View, Text, StyleSheet, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView, Alert } from "react-native";
import { Feather } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { colors } from "../../theme/colors";
import { useAuth } from "../../context/AuthContext";
import { api } from "../../services/api";

const RegisterScreen: React.FC = () => {
    const navigation = useNavigation<any>();
    const { login } = useAuth();

    const [email, setEmail] = useState("");
    const [handle, setHandle] = useState("");
    const [password, setPassword] = useState("");
    const [birthYear, setBirthYear] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [agreed, setAgreed] = useState(false);

    const [isLoading, setIsLoading] = useState(false);

    const handleRegister = async () => {
        // Basic 13+ age calculation
        const currentYear = new Date().getFullYear();
        const age = currentYear - parseInt(birthYear);

        if (age < 13) {
            Alert.alert(
                "Inscription refusée",
                "Vous devez avoir au moins 13 ans pour créer un compte AfroGlobe. Pour monétiser ou lancer un Live, l'âge minimum est de 18 ans."
            );
            return;
        }

        if (email && password && handle && agreed) {
            try {
                setIsLoading(true);
                const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;

                const response = await api.post("/auth/register", {
                    email,
                    handle: handle.startsWith("@") ? handle : `@${handle}`,
                    password,
                    birthYear,
                    timezone,
                });

                await login(response.data.token, response.data.user);
                navigation.navigate("VerifyOtp", { email });
            } catch (error: any) {
                Alert.alert(
                    "Erreur d'inscription",
                    error.response?.data?.error || "Une erreur est survenue lors de la connexion au serveur."
                );
            } finally {
                setIsLoading(false);
            }
        }
    };

    const isFormValid = email.length > 0 && handle.length > 2 && password.length > 5 && birthYear.length === 4 && agreed;

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                        <Feather name="arrow-left" size={24} color={colors.foreground} />
                    </TouchableOpacity>
                </View>

                <View style={styles.brandContainer}>
                    <Text style={styles.title}>Créer un compte</Text>
                    <Text style={styles.subtitle}>Rejoignez la plus grande communauté vidéo en Afrique.</Text>
                </View>

                <View style={styles.form}>
                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Adresse Email</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="votre@email.com"
                            placeholderTextColor={colors.muted}
                            value={email}
                            onChangeText={setEmail}
                            keyboardType="email-address"
                            autoCapitalize="none"
                        />
                    </View>

                    <View style={styles.row}>
                        <View style={[styles.inputGroup, { flex: 1, marginRight: 12 }]}>
                            <Text style={styles.label}>Nom d'utilisateur</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="@handle"
                                placeholderTextColor={colors.muted}
                                value={handle}
                                onChangeText={setHandle}
                                autoCapitalize="none"
                            />
                        </View>

                        <View style={[styles.inputGroup, { flex: 0.6 }]}>
                            <Text style={styles.label}>Année nais.</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="Ex: 2000"
                                placeholderTextColor={colors.muted}
                                value={birthYear}
                                onChangeText={setBirthYear}
                                keyboardType="number-pad"
                                maxLength={4}
                            />
                        </View>
                    </View>

                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Mot de passe</Text>
                        <View style={styles.passwordContainer}>
                            <TextInput
                                style={styles.passwordInput}
                                placeholder="6 caractères minimum"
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

                    <TouchableOpacity style={styles.checkboxRow} onPress={() => setAgreed(!agreed)}>
                        <View style={[styles.checkbox, agreed && styles.checkboxChecked]}>
                            {agreed && <Feather name="check" size={12} color="#000" />}
                        </View>
                        <Text style={styles.checkboxText}>
                            J'accepte les Conditions d'utilisation et je confirme avoir lu la Politique de confidentialité.
                        </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={[styles.registerButton, (!isFormValid || isLoading) && styles.registerButtonDisabled]}
                        disabled={!isFormValid || isLoading}
                        onPress={handleRegister}
                    >
                        <Text style={[styles.registerButtonText, (!isFormValid || isLoading) && styles.registerButtonTextDisabled]}>
                            {isLoading ? "Création en cours..." : "S'inscrire"}
                        </Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.footer}>
                    <Text style={styles.footerText}>Vous avez déjà un compte ? </Text>
                    <TouchableOpacity onPress={() => navigation.navigate("Login")}>
                        <Text style={styles.footerLink}>Se connecter</Text>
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
    row: {
        flexDirection: "row",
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
    checkboxRow: {
        flexDirection: "row",
        alignItems: "flex-start",
        marginBottom: 32,
        marginTop: 8,
    },
    checkbox: {
        width: 20,
        height: 20,
        borderRadius: 6,
        borderWidth: 1,
        borderColor: colors.muted,
        marginRight: 12,
        marginTop: 2,
        alignItems: "center",
        justifyContent: "center",
    },
    checkboxChecked: {
        backgroundColor: colors.primary,
        borderColor: colors.primary,
    },
    checkboxText: {
        flex: 1,
        color: "rgba(255,255,255,0.8)",
        fontSize: 13,
        lineHeight: 20,
    },
    registerButton: {
        backgroundColor: colors.primary,
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: "center",
    },
    registerButtonDisabled: {
        backgroundColor: "rgba(250, 204, 21, 0.3)",
    },
    registerButtonText: {
        color: colors.primaryForeground,
        fontSize: 16,
        fontWeight: "bold",
    },
    registerButtonTextDisabled: {
        color: "rgba(0,0,0,0.4)",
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

export default RegisterScreen;
