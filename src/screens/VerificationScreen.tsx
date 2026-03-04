import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, TextInput, KeyboardAvoidingView, Platform } from "react-native";
import { Feather } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { colors } from "../theme/colors";

const VerificationScreen: React.FC = () => {
    const navigation = useNavigation<any>();
    const [name, setName] = useState("");
    const [docType, setDocType] = useState<"ID" | "PASSPORT">("ID");
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = () => {
        if (name.length > 2) {
            setIsSubmitted(true);
        }
    };

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
            <View style={styles.header}>
                <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                    <Feather name="arrow-left" size={24} color={colors.foreground} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Vérification du compte</Text>
                <View style={{ width: 40 }} />
            </View>

            <ScrollView contentContainerStyle={styles.content}>
                {isSubmitted ? (
                    <View style={styles.successContainer}>
                        <View style={styles.iconCircleSuccess}>
                            <Feather name="check" size={40} color="#10b981" />
                        </View>
                        <Text style={styles.successTitle}>Informations soumises</Text>
                        <Text style={styles.successText}>
                            Nous avons bien reçu votre demande de vérification. Notre équipe va examiner vos documents et vous recevrez une notification d'ici 3 à 5 jours ouvrés.
                        </Text>
                        <TouchableOpacity style={styles.backHomeButton} onPress={() => navigation.goBack()}>
                            <Text style={styles.backHomeButtonText}>Retour aux paramètres</Text>
                        </TouchableOpacity>
                    </View>
                ) : (
                    <View>
                        <View style={styles.infoBox}>
                            <Feather name="shield" size={24} color={colors.foreground} style={{ marginBottom: 12 }} />
                            <Text style={styles.infoTitle}>Pourquoi vérifier votre compte ?</Text>
                            <Text style={styles.infoText}>
                                La vérification de votre identité est obligatoire pour participer aux défis officiels, retirer l'argent issu de la monétisation ou recevoir le badge de Créateur Local Vérifié.
                            </Text>
                        </View>

                        <View style={styles.formGroup}>
                            <Text style={styles.label}>Nom légal complet</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="Ex: Amadou Diallo"
                                placeholderTextColor="rgba(249,250,251,0.4)"
                                value={name}
                                onChangeText={setName}
                            />
                        </View>

                        <View style={styles.formGroup}>
                            <Text style={styles.label}>Type de document</Text>
                            <View style={styles.docTypeRow}>
                                <TouchableOpacity
                                    style={[styles.docTypeBtn, docType === "ID" && styles.docTypeBtnActive]}
                                    onPress={() => setDocType("ID")}
                                >
                                    <Text style={[styles.docTypeText, docType === "ID" && styles.docTypeTextActive]}>Carte d'identité</Text>
                                </TouchableOpacity>
                                <TouchableOpacity
                                    style={[styles.docTypeBtn, docType === "PASSPORT" && styles.docTypeBtnActive]}
                                    onPress={() => setDocType("PASSPORT")}
                                >
                                    <Text style={[styles.docTypeText, docType === "PASSPORT" && styles.docTypeTextActive]}>Passeport</Text>
                                </TouchableOpacity>
                            </View>
                        </View>

                        <View style={styles.uploadArea}>
                            <Feather name="camera" size={32} color={colors.muted} />
                            <Text style={styles.uploadText}>Prendre le recto du document en photo</Text>
                            <TouchableOpacity style={styles.uploadBtn}>
                                <Text style={styles.uploadBtnText}>Ouvrir la caméra</Text>
                            </TouchableOpacity>
                        </View>

                        <TouchableOpacity
                            style={[styles.submitButton, name.length < 3 && styles.submitButtonDisabled]}
                            disabled={name.length < 3}
                            onPress={handleSubmit}
                        >
                            <Text style={[styles.submitButtonText, name.length < 3 && styles.submitButtonTextDisabled]}>
                                Soumettre pour vérification
                            </Text>
                        </TouchableOpacity>
                    </View>
                )}
            </ScrollView>
        </KeyboardAvoidingView>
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
        padding: 16,
        paddingBottom: 40,
    },
    infoBox: {
        backgroundColor: "rgba(59, 130, 246, 0.15)",
        padding: 20,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: "rgba(59, 130, 246, 0.3)",
        marginBottom: 24,
    },
    infoTitle: {
        fontSize: 16,
        fontWeight: "bold",
        color: colors.foreground,
        marginBottom: 8,
    },
    infoText: {
        fontSize: 14,
        color: "rgba(249,250,251,0.8)",
        lineHeight: 22,
    },
    formGroup: {
        marginBottom: 20,
    },
    label: {
        fontSize: 14,
        fontWeight: "bold",
        color: colors.foreground,
        marginBottom: 8,
    },
    input: {
        backgroundColor: "#1e293b",
        borderWidth: 1,
        borderColor: "#334155",
        borderRadius: 12,
        paddingHorizontal: 16,
        paddingVertical: 14,
        color: colors.foreground,
        fontSize: 16,
    },
    docTypeRow: {
        flexDirection: "row",
        gap: 12,
    },
    docTypeBtn: {
        flex: 1,
        backgroundColor: "#1e293b",
        borderWidth: 1,
        borderColor: "#334155",
        borderRadius: 12,
        paddingVertical: 14,
        alignItems: "center",
    },
    docTypeBtnActive: {
        backgroundColor: "rgba(59, 130, 246, 0.15)",
        borderColor: "#3b82f6",
    },
    docTypeText: {
        color: "rgba(249,250,251,0.6)",
        fontSize: 14,
        fontWeight: "600",
    },
    docTypeTextActive: {
        color: "#3b82f6",
    },
    uploadArea: {
        borderWidth: 2,
        borderColor: "#334155",
        borderStyle: "dashed",
        borderRadius: 16,
        padding: 32,
        alignItems: "center",
        marginBottom: 32,
    },
    uploadText: {
        color: colors.muted,
        fontSize: 14,
        textAlign: "center",
        marginTop: 12,
        marginBottom: 16,
    },
    uploadBtn: {
        backgroundColor: "#334155",
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 8,
    },
    uploadBtnText: {
        color: colors.foreground,
        fontSize: 13,
        fontWeight: "600",
    },
    submitButton: {
        backgroundColor: colors.primary,
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: "center",
    },
    submitButtonDisabled: {
        opacity: 0.5,
    },
    submitButtonText: {
        fontSize: 16,
        fontWeight: "bold",
        color: colors.primaryForeground,
    },
    submitButtonTextDisabled: {
        color: "rgba(249,250,251,0.5)",
    },
    successContainer: {
        alignItems: "center",
        justifyContent: "center",
        paddingVertical: 60,
    },
    iconCircleSuccess: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: "rgba(16, 185, 129, 0.2)",
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 24,
    },
    successTitle: {
        fontSize: 22,
        fontWeight: "bold",
        color: colors.foreground,
        marginBottom: 12,
    },
    successText: {
        fontSize: 15,
        color: "rgba(249,250,251,0.7)",
        textAlign: "center",
        lineHeight: 24,
        marginBottom: 40,
    },
    backHomeButton: {
        backgroundColor: "#1e293b",
        paddingHorizontal: 24,
        paddingVertical: 14,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: "#334155",
    },
    backHomeButtonText: {
        color: colors.foreground,
        fontWeight: "600",
        fontSize: 15,
    },
});

export default VerificationScreen;
