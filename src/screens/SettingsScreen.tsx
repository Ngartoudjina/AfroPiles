import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert } from "react-native";
import { Feather } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { colors } from "../theme/colors";
import { useAuth } from "../context/AuthContext";
import { api } from "../services/api";

const SettingsScreen: React.FC = () => {
    const navigation = useNavigation<any>();
    const { logout } = useAuth();

    const handleLogout = async () => {
        Alert.alert(
            "Déconnexion",
            "Êtes-vous sûr de vouloir vous déconnecter ?",
            [
                { text: "Annuler", style: "cancel" },
                {
                    text: "Se déconnecter",
                    style: "destructive",
                    onPress: async () => {
                        await logout();
                        navigation.reset({ index: 0, routes: [{ name: "Main" }] });
                    }
                }
            ]
        );
    };

    const handleDeleteAccount = async () => {
        Alert.alert(
            "Supprimer le compte",
            "Cette action est irréversible. Toutes vos données seront effacées. Continuer ?",
            [
                { text: "Annuler", style: "cancel" },
                {
                    text: "Supprimer",
                    style: "destructive",
                    onPress: async () => {
                        try {
                            await api.delete("/users/account");
                            await logout();
                            navigation.reset({ index: 0, routes: [{ name: "Main" }] });
                            Alert.alert("Succès", "Votre compte a été supprimé.");
                        } catch (error) {
                            Alert.alert("Erreur", "Impossible de supprimer le compte pour le moment.");
                        }
                    }
                }
            ]
        );
    };

    const settingsItems = [
        {
            title: "Outils pour les créateurs",
            icon: "dollar-sign",
            color: "#10b981",
            route: "Monetization",
        },
        {
            title: "Vérification du compte",
            icon: "shield",
            color: "#3b82f6",
            route: "Verification",
        },
        {
            title: "Politique et Confidentialité",
            icon: "lock",
            color: "#8b5cf6",
            route: "PrivacyPolicy",
        },
    ];

    const SettingItem = ({ icon, title, onPress }: { icon: string; title: string; onPress?: () => void }) => (
        <TouchableOpacity style={styles.menuItem} onPress={onPress}>
            <View style={styles.menuLeft}>
                <View style={[styles.iconContainer, { backgroundColor: `${colors.primary}20` }]}>
                    <Feather name={icon as any} size={20} color={colors.primary} />
                </View>
                <Text style={styles.menuText}>{title}</Text>
            </View>
            <Feather name="chevron-right" size={20} color={colors.muted} />
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                    <Feather name="arrow-left" size={24} color={colors.foreground} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Paramètres</Text>
                <View style={{ width: 40 }} />
            </View>

            <ScrollView style={styles.content}>
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Compte</Text>
                    <SettingItem icon="user" title="Gérer le compte" />
                    <SettingItem icon="lock" title="Confidentialité" onPress={() => navigation.navigate("PrivacyPolicy")} />
                    <SettingItem icon="shield" title="Sécurité et connexion" />
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Contenu et activité</Text>
                    <SettingItem icon="bell" title="Notifications push" />
                    <SettingItem icon="globe" title="Langue de l'application" />
                    <SettingItem icon="eye" title="Temps d'écran" />
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Assistance et à propos</Text>
                    <SettingItem icon="help-circle" title="Signaler un problème" />
                    <SettingItem icon="info" title="Conditions et politiques" />
                </View>

                <View style={styles.section}>
                    <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
                        <Feather name="log-out" size={20} color={colors.foreground} />
                        <Text style={styles.logoutText}>Se déconnecter</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={[styles.logoutButton, { marginTop: 16 }]} onPress={handleDeleteAccount}>
                        <Feather name="trash-2" size={20} color="#ef4444" />
                        <Text style={[styles.logoutText, { color: "#ef4444" }]}>Supprimer le compte</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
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
        paddingHorizontal: 16,
    },
    section: {
        marginBottom: 24,
    },
    sectionTitle: {
        fontSize: 14,
        fontWeight: "bold",
        color: colors.muted,
        marginBottom: 12,
        textTransform: "uppercase",
        letterSpacing: 1,
    },
    menuItem: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingVertical: 14,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    menuLeft: {
        flexDirection: "row",
        alignItems: "center",
    },
    iconContainer: {
        width: 36,
        height: 36,
        borderRadius: 18,
        alignItems: "center",
        justifyContent: "center",
        marginRight: 16,
    },
    menuText: {
        fontSize: 16,
        color: colors.foreground,
    },
    logoutButton: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        paddingVertical: 16,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: 12,
        gap: 8,
    },
    logoutText: {
        fontSize: 16,
        fontWeight: "bold",
        color: colors.foreground,
    },
});

export default SettingsScreen;
