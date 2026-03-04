import React, { useState } from "react";
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Alert } from "react-native";
import { Feather } from "@expo/vector-icons";
import { useNavigation, useRoute } from "@react-navigation/native";
import { colors } from "../../theme/colors";
import { api } from "../../services/api";

const VerifyOtpScreen: React.FC = () => {
    const navigation = useNavigation<any>();
    const route = useRoute<any>();
    const email = route.params?.email || "";

    const [otp, setOtp] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const handleVerify = async () => {
        if (otp.length !== 4) return;

        try {
            setIsLoading(true);
            await api.post("/auth/verify-otp", { email, otp });

            Alert.alert("Succès", "Votre compte a été vérifié avec succès !", [
                { text: "Continuer", onPress: () => navigation.navigate("Main") }
            ]);
        } catch (error: any) {
            Alert.alert(
                "Erreur",
                error.response?.data?.error || "Code incorrect ou expiré."
            );
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                    <Feather name="arrow-left" size={24} color={colors.foreground} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Vérification</Text>
                <View style={{ width: 40 }} />
            </View>

            <View style={styles.content}>
                <Text style={styles.title}>Vérifiez votre email</Text>
                <Text style={styles.subtitle}>
                    Un code à 4 chiffres a été envoyé à {email || "votre adresse"}.
                </Text>

                <TextInput
                    style={styles.input}
                    placeholder="Code OTP (ex: 1234)"
                    placeholderTextColor={colors.muted}
                    keyboardType="number-pad"
                    maxLength={4}
                    value={otp}
                    onChangeText={setOtp}
                />

                <TouchableOpacity
                    style={[styles.button, (otp.length !== 4 || isLoading) && styles.buttonDisabled]}
                    disabled={otp.length !== 4 || isLoading}
                    onPress={handleVerify}
                >
                    <Text style={styles.buttonText}>{isLoading ? "Vérification..." : "Valider"}</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingTop: 50,
        paddingBottom: 16,
        paddingHorizontal: 16,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    backButton: {
        width: 40,
        height: 40,
        alignItems: "center",
        justifyContent: "center",
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: "bold",
        color: colors.foreground,
    },
    content: {
        flex: 1,
        padding: 24,
        justifyContent: "center",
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
        marginBottom: 32,
        lineHeight: 22,
    },
    input: {
        backgroundColor: "rgba(255,255,255,0.05)",
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: 12,
        padding: 16,
        fontSize: 24,
        color: colors.foreground,
        marginBottom: 24,
        textAlign: "center",
        letterSpacing: 4,
    },
    button: {
        backgroundColor: colors.primary,
        padding: 16,
        borderRadius: 12,
        alignItems: "center",
    },
    buttonDisabled: {
        opacity: 0.5,
    },
    buttonText: {
        color: "white",
        fontSize: 16,
        fontWeight: "bold",
    },
});

export default VerifyOtpScreen;
