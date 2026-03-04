import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image } from "react-native";
import { Feather } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { colors } from "../theme/colors";
import { mockUsers, Creator } from "../data/mockData";

const REQUIREMENTS = {
    minViews: 1000,
    minLikes: 1000,
    minFollowers: 2000,
};

const MonetizationScreen: React.FC = () => {
    const navigation = useNavigation<any>();
    // For testing purposes, we use a selector
    const [selectedUser, setSelectedUser] = useState<Creator>(mockUsers[0]);

    const hasEnoughViews = (selectedUser.totalViews || 0) >= REQUIREMENTS.minViews;
    const hasEnoughLikes = (selectedUser.totalLikes || 0) >= REQUIREMENTS.minLikes;
    const hasEnoughFollowers = (selectedUser.rawFollowers || 0) >= REQUIREMENTS.minFollowers;
    const isResidentAfrica = selectedUser.isAfrica === true;

    const isEligible = hasEnoughViews && hasEnoughLikes && hasEnoughFollowers && isResidentAfrica;

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                    <Feather name="arrow-left" size={24} color={colors.foreground} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Fonds pour les Créateurs</Text>
                <View style={{ width: 40 }} />
            </View>

            <ScrollView contentContainerStyle={styles.content}>
                <View style={styles.heroSection}>
                    <View style={styles.iconCircle}>
                        <Feather name="dollar-sign" size={32} color="#10b981" />
                    </View>
                    <Text style={styles.heroTitle}>Gagnez de l'argent avec vos vidéos</Text>
                    <Text style={styles.heroSubtitle}>
                        Rejoignez le programme de monétisation exclusif aux créateurs africains et commencez à générer des revenus sur chaque vue !
                    </Text>
                </View>

                {/* Debug Profile Selector */}
                <View style={styles.profileSelector}>
                    <Text style={styles.sectionTitle}>Sélecteur de Profil (Debug)</Text>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginHorizontal: -16, paddingHorizontal: 16 }}>
                        {mockUsers.map((user) => (
                            <TouchableOpacity
                                key={user.id}
                                style={[
                                    styles.profileOption,
                                    selectedUser.id === user.id && styles.profileOptionSelected,
                                ]}
                                onPress={() => setSelectedUser(user)}
                            >
                                <Image source={{ uri: user.avatar }} style={styles.avatar} />
                                <Text style={styles.profileName} numberOfLines={1}>{user.name}</Text>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                </View>

                <View style={styles.requirementsBox}>
                    <Text style={styles.sectionTitle}>Critères d'éligibilité</Text>

                    <RequirementItem
                        isMet={isResidentAfrica}
                        title="Résider en Afrique"
                        subtitle={`Lieu actuel : ${selectedUser.location || "Inconnu"}`}
                    />
                    <RequirementItem
                        isMet={hasEnoughFollowers}
                        title={`Avoir ${REQUIREMENTS.minFollowers.toLocaleString()} abonnés`}
                        subtitle={`Actuel : ${selectedUser.followers}`}
                    />
                    <RequirementItem
                        isMet={hasEnoughViews}
                        title={`Avoir ${REQUIREMENTS.minViews.toLocaleString()} vues récentes`}
                        subtitle={`Actuel : ${(selectedUser.totalViews || 0).toLocaleString()}`}
                    />
                    <RequirementItem
                        isMet={hasEnoughLikes}
                        title={`Avoir ${REQUIREMENTS.minLikes.toLocaleString()} cœurs récents`}
                        subtitle={`Actuel : ${(selectedUser.totalLikes || 0).toLocaleString()}`}
                    />
                </View>

                <TouchableOpacity
                    style={[styles.applyButton, !isEligible && styles.applyButtonDisabled]}
                    disabled={!isEligible}
                    onPress={() => alert("Candidature envoyée avec succès ! Notre équipe vous répondra sous 48h.")}
                >
                    <Text style={[styles.applyButtonText, !isEligible && styles.applyButtonTextDisabled]}>
                        {isEligible ? "Postuler maintenant" : "Vous n'êtes pas encore éligible"}
                    </Text>
                </TouchableOpacity>

            </ScrollView>
        </View>
    );
};

const RequirementItem = ({ isMet, title, subtitle }: { isMet: boolean, title: string, subtitle: string }) => (
    <View style={styles.reqItem}>
        <View style={[styles.checkCircle, isMet ? styles.checkCircleMet : styles.checkCircleNotMet]}>
            <Feather name={isMet ? "check" : "x"} size={14} color={isMet ? "#10b981" : "#ef4444"} />
        </View>
        <View style={styles.reqTextContainer}>
            <Text style={[styles.reqTitle, !isMet && styles.reqTitleNotMet]}>{title}</Text>
            <Text style={styles.reqSubtitle}>{subtitle}</Text>
        </View>
    </View>
);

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
    heroSection: {
        alignItems: "center",
        marginBottom: 24,
        marginTop: 10,
    },
    iconCircle: {
        width: 64,
        height: 64,
        borderRadius: 32,
        backgroundColor: "rgba(16, 185, 129, 0.15)",
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 16,
    },
    heroTitle: {
        fontSize: 22,
        fontWeight: "bold",
        color: colors.foreground,
        textAlign: "center",
        marginBottom: 8,
    },
    heroSubtitle: {
        fontSize: 14,
        color: "rgba(249,250,251,0.7)",
        textAlign: "center",
        lineHeight: 20,
        paddingHorizontal: 16,
    },
    profileSelector: {
        marginBottom: 24,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: "bold",
        color: colors.foreground,
        marginBottom: 16,
    },
    profileOption: {
        alignItems: "center",
        marginRight: 16,
        opacity: 0.5,
        width: 80,
    },
    profileOptionSelected: {
        opacity: 1,
    },
    avatar: {
        width: 48,
        height: 48,
        borderRadius: 24,
        marginBottom: 8,
        borderWidth: 2,
        borderColor: "transparent",
    },
    profileName: {
        fontSize: 12,
        color: colors.foreground,
        textAlign: "center",
    },
    requirementsBox: {
        backgroundColor: "#1e293b",
        padding: 20,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: "#334155",
        marginBottom: 24,
    },
    reqItem: {
        flexDirection: "row",
        alignItems: "flex-start",
        marginBottom: 20,
    },
    checkCircle: {
        width: 24,
        height: 24,
        borderRadius: 12,
        alignItems: "center",
        justifyContent: "center",
        marginRight: 12,
        marginTop: 2,
    },
    checkCircleMet: {
        backgroundColor: "rgba(16, 185, 129, 0.15)",
    },
    checkCircleNotMet: {
        backgroundColor: "rgba(239, 68, 68, 0.15)",
    },
    reqTextContainer: {
        flex: 1,
    },
    reqTitle: {
        fontSize: 15,
        fontWeight: "bold",
        color: colors.foreground,
        marginBottom: 4,
    },
    reqTitleNotMet: {
        color: "rgba(249,250,251,0.6)",
    },
    reqSubtitle: {
        fontSize: 13,
        color: "rgba(249,250,251,0.5)",
    },
    applyButton: {
        backgroundColor: colors.primary,
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: "center",
    },
    applyButtonDisabled: {
        backgroundColor: "rgba(239, 68, 68, 0.2)",
    },
    applyButtonText: {
        fontSize: 16,
        fontWeight: "bold",
        color: colors.primaryForeground,
    },
    applyButtonTextDisabled: {
        color: "rgba(249,250,251,0.4)",
    },
});

export default MonetizationScreen;
