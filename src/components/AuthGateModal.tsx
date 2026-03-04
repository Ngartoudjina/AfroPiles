import React, { useState } from "react";
import { View, Text, StyleSheet, Modal, TouchableOpacity, Image } from "react-native";
import { Feather } from "@expo/vector-icons";
import { colors } from "../theme/colors";
import { useNavigation } from "@react-navigation/native";

interface AuthGateModalProps {
    visible: boolean;
    onClose: () => void;
    message?: string;
}

const AuthGateModal: React.FC<AuthGateModalProps> = ({ visible, onClose, message }) => {
    const navigation = useNavigation<any>();

    const handleNavigateToLogin = () => {
        onClose();
        navigation.navigate("Login");
    };

    const handleNavigateToRegister = () => {
        onClose();
        navigation.navigate("Register");
    };

    return (
        <Modal visible={visible} transparent animationType="slide">
            <View style={styles.overlay}>
                <View style={styles.content}>
                    <TouchableOpacity style={styles.closeButton} onPress={onClose}>
                        <Feather name="x" size={24} color={colors.foreground} />
                    </TouchableOpacity>

                    <View style={styles.iconCircle}>
                        <Feather name="user" size={40} color={colors.primary} />
                    </View>

                    <Text style={styles.title}>Connectez-vous à AfroGlobe</Text>
                    <Text style={styles.subtitle}>
                        {message || "Vous devez être connecté pour accéder à cette fonctionnalité."}
                    </Text>

                    <TouchableOpacity style={styles.primaryButton} onPress={handleNavigateToLogin}>
                        <Text style={styles.primaryButtonText}>Se connecter</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.secondaryButton} onPress={handleNavigateToRegister}>
                        <Text style={styles.secondaryButtonText}>Créer un compte</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.7)",
        justifyContent: "flex-end",
    },
    content: {
        backgroundColor: colors.background,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        padding: 24,
        paddingBottom: 40,
        alignItems: "center",
    },
    closeButton: {
        position: "absolute",
        top: 16,
        right: 16,
        padding: 8,
    },
    iconCircle: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: "rgba(250, 204, 21, 0.1)",
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 20,
        marginTop: 10,
    },
    title: {
        fontSize: 22,
        fontWeight: "bold",
        color: colors.foreground,
        textAlign: "center",
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 14,
        color: colors.muted,
        textAlign: "center",
        marginBottom: 32,
        paddingHorizontal: 20,
    },
    primaryButton: {
        backgroundColor: colors.primary,
        width: "100%",
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: "center",
        marginBottom: 12,
    },
    primaryButtonText: {
        fontSize: 16,
        fontWeight: "bold",
        color: colors.primaryForeground,
    },
    secondaryButton: {
        backgroundColor: "transparent",
        width: "100%",
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: "center",
        borderWidth: 1,
        borderColor: colors.border,
    },
    secondaryButtonText: {
        fontSize: 16,
        fontWeight: "bold",
        color: colors.foreground,
    },
});

export default AuthGateModal;
