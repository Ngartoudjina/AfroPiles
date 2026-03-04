import React, { useState } from "react";
import { View, Text, StyleSheet, Modal, TouchableOpacity, Image } from "react-native";
import { Feather } from "@expo/vector-icons";
import { colors } from "../theme/colors";
import { mockUsers, Creator } from "../data/mockData";

interface Props {
    visible: boolean;
    onClose: () => void;
    onGoLive: (user: Creator) => void;
}

const LIVE_REQUIREMENTS = {
    minAge: 18,
    minFollowers: 1000,
};

const LiveGateModal: React.FC<Props> = ({ visible, onClose, onGoLive }) => {
    const [selectedUser, setSelectedUser] = useState<Creator>(mockUsers[0]);

    const hasEnoughFollowers = (selectedUser.rawFollowers || 0) >= LIVE_REQUIREMENTS.minFollowers;
    const isOldEnough = (selectedUser.age || 0) >= LIVE_REQUIREMENTS.minAge;
    const isEligible = hasEnoughFollowers && isOldEnough;

    const handleGoLive = () => {
        if (isEligible) {
            onGoLive(selectedUser);
        }
    };

    return (
        <Modal visible={visible} transparent={true} animationType="slide" onRequestClose={onClose}>
            <View style={styles.overlay}>
                <View style={styles.modalContent}>
                    <TouchableOpacity style={styles.closeButton} onPress={onClose}>
                        <Feather name="x" size={24} color={colors.foreground} />
                    </TouchableOpacity>

                    <View style={styles.header}>
                        <View style={styles.liveIconContainer}>
                            <Feather name="video" size={28} color={colors.background} />
                        </View>
                        <Text style={styles.title}>Lancer un Live</Text>
                        <Text style={styles.subtitle}>Vérifiez votre éligibilité</Text>
                    </View>

                    <View style={styles.profileSelector}>
                        <Text style={styles.sectionTitle}>Sélecteur de Profil (Debug)</Text>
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
                                <View style={{ flex: 1 }}>
                                    <Text style={styles.profileName}>{user.name}</Text>
                                    <Text style={styles.profileStats}>
                                        {user.age} ans • {user.followers} abonnés
                                    </Text>
                                </View>
                                {selectedUser.id === user.id && (
                                    <Feather name="check-circle" size={20} color={colors.primary} />
                                )}
                            </TouchableOpacity>
                        ))}
                    </View>

                    <View style={styles.requirementsContainer}>
                        <Text style={styles.sectionTitle}>Critères requis (Type TikTok)</Text>

                        <View style={styles.requirementItem}>
                            <Feather
                                name={isOldEnough ? "check" : "x"}
                                size={20}
                                color={isOldEnough ? "#10b981" : "#ef4444"}
                            />
                            <Text style={styles.requirementText}>Avoir au moins {LIVE_REQUIREMENTS.minAge} ans</Text>
                        </View>

                        <View style={styles.requirementItem}>
                            <Feather
                                name={hasEnoughFollowers ? "check" : "x"}
                                size={20}
                                color={hasEnoughFollowers ? "#10b981" : "#ef4444"}
                            />
                            <Text style={styles.requirementText}>Avoir au moins {LIVE_REQUIREMENTS.minFollowers} abonnés</Text>
                        </View>
                    </View>

                    {isEligible ? (
                        <TouchableOpacity style={styles.goLiveButton} onPress={handleGoLive}>
                            <Feather name="radio" size={20} color={colors.foreground} />
                            <Text style={styles.goLiveButtonText}>Commencer le Live</Text>
                        </TouchableOpacity>
                    ) : (
                        <View style={styles.ineligibleContainer}>
                            <Text style={styles.ineligibleText}>
                                Vous ne remplissez pas les conditions pour lancer un Live.
                            </Text>
                        </View>
                    )}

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
    modalContent: {
        backgroundColor: colors.background,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        padding: 24,
        paddingBottom: 40,
        borderWidth: 1,
        borderColor: colors.border,
    },
    closeButton: {
        position: "absolute",
        right: 16,
        top: 16,
        zIndex: 10,
        padding: 8,
    },
    header: {
        alignItems: "center",
        marginBottom: 24,
        marginTop: 10,
    },
    liveIconContainer: {
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: colors.primary,
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 12,
    },
    title: {
        fontSize: 22,
        fontWeight: "bold",
        color: colors.foreground,
    },
    subtitle: {
        fontSize: 14,
        color: "rgba(249,250,251,0.6)",
        marginTop: 4,
    },
    profileSelector: {
        marginBottom: 24,
    },
    sectionTitle: {
        fontSize: 15,
        fontWeight: "bold",
        color: colors.foreground,
        marginBottom: 12,
    },
    profileOption: {
        flexDirection: "row",
        alignItems: "center",
        padding: 12,
        backgroundColor: "rgba(15,23,42,0.5)",
        borderRadius: 12,
        marginBottom: 8,
        borderWidth: 1,
        borderColor: "transparent",
    },
    profileOptionSelected: {
        borderColor: colors.primary,
        backgroundColor: "rgba(239,68,68,0.1)",
    },
    avatar: {
        width: 40,
        height: 40,
        borderRadius: 20,
        marginRight: 12,
    },
    profileName: {
        fontSize: 16,
        fontWeight: "bold",
        color: colors.foreground,
    },
    profileStats: {
        fontSize: 13,
        color: "rgba(249,250,251,0.6)",
        marginTop: 2,
    },
    requirementsContainer: {
        backgroundColor: "rgba(15,23,42,0.8)",
        padding: 16,
        borderRadius: 12,
        marginBottom: 24,
        borderWidth: 1,
        borderColor: colors.border,
    },
    requirementItem: {
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
        marginBottom: 8,
    },
    requirementText: {
        fontSize: 14,
        color: colors.foreground,
    },
    goLiveButton: {
        backgroundColor: colors.primary,
        borderRadius: 12,
        paddingVertical: 16,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
    },
    goLiveButtonText: {
        fontSize: 16,
        fontWeight: "bold",
        color: colors.foreground,
    },
    ineligibleContainer: {
        backgroundColor: "rgba(239,68,68,0.1)",
        padding: 16,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: "rgba(239,68,68,0.3)",
        alignItems: "center",
    },
    ineligibleText: {
        color: "#f87171",
        fontSize: 14,
        fontWeight: "500",
        textAlign: "center",
    },
});

export default LiveGateModal;
