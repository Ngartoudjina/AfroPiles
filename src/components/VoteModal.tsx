import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, Modal, ActivityIndicator } from "react-native";
import { Feather } from "@expo/vector-icons";
import { colors } from "../theme/colors";

interface Props {
    visible: boolean;
    participantName: string;
    onClose: () => void;
    onVote: (amount: number) => Promise<void>;
}

const POINTS_OPTIONS = [100, 200, 500, 1000];

const VoteModal: React.FC<Props> = ({ visible, participantName, onClose, onVote }) => {
    const [selectedAmount, setSelectedAmount] = useState<number | null>(null);
    const [isSending, setIsSending] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);

    const handleSend = async () => {
        if (!selectedAmount) return;

        setIsSending(true);
        // Simulation API call
        setTimeout(() => {
            setIsSending(false);
            setShowSuccess(true);

            // Auto close after success
            setTimeout(() => {
                setShowSuccess(false);
                setSelectedAmount(null);
                onClose();
                // Invoke callback to update local state if needed
                onVote(selectedAmount);
            }, 2000);
        }, 1000);
    };

    const resetAndClose = () => {
        setSelectedAmount(null);
        setShowSuccess(false);
        onClose();
    };

    return (
        <Modal visible={visible} transparent={true} animationType="fade" onRequestClose={resetAndClose}>
            <View style={styles.overlay}>
                <View style={styles.modalContent}>
                    <TouchableOpacity style={styles.closeButton} onPress={resetAndClose}>
                        <Feather name="x" size={24} color={colors.foreground} />
                    </TouchableOpacity>

                    {showSuccess ? (
                        <View style={styles.successContainer}>
                            <Feather name="check-circle" size={64} color={colors.primary} />
                            <Text style={styles.successText}>Vote enregistré avec succès !</Text>
                            <Text style={styles.successSubtext}>
                                Vous avez soutenu {participantName} avec {selectedAmount} points.
                            </Text>
                        </View>
                    ) : (
                        <>
                            <View style={styles.header}>
                                <Feather name="award" size={32} color={colors.primary} />
                                <Text style={styles.title}>Voter pour {participantName}</Text>
                                <Text style={styles.subtitle}>Sélectionnez les points pour soutenir ce participant</Text>
                            </View>

                            <View style={styles.pointsGrid}>
                                {POINTS_OPTIONS.map((amount) => (
                                    <TouchableOpacity
                                        key={amount}
                                        style={[
                                            styles.pointOption,
                                            selectedAmount === amount && styles.pointOptionSelected,
                                        ]}
                                        onPress={() => setSelectedAmount(amount)}
                                    >
                                        <Feather
                                            name="star"
                                            size={20}
                                            color={selectedAmount === amount ? colors.primaryForeground : colors.primary}
                                        />
                                        <Text
                                            style={[
                                                styles.pointText,
                                                selectedAmount === amount && styles.pointTextSelected
                                            ]}
                                        >
                                            {amount}
                                        </Text>
                                    </TouchableOpacity>
                                ))}
                            </View>

                            <TouchableOpacity
                                style={[
                                    styles.sendButton,
                                    !selectedAmount && styles.sendButtonDisabled
                                ]}
                                disabled={!selectedAmount || isSending}
                                onPress={handleSend}
                            >
                                {isSending ? (
                                    <ActivityIndicator color={colors.primaryForeground} />
                                ) : (
                                    <Text style={styles.sendButtonText}>
                                        Voter avec {selectedAmount ? `${selectedAmount} points` : ""}
                                    </Text>
                                )}
                            </TouchableOpacity>
                        </>
                    )}
                </View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.6)",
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
    title: {
        fontSize: 22,
        fontWeight: "bold",
        color: colors.foreground,
        marginTop: 12,
        marginBottom: 4,
    },
    subtitle: {
        fontSize: 14,
        color: "rgba(249,250,251,0.7)",
    },
    pointsGrid: {
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "space-between",
        gap: 12,
        marginBottom: 24,
    },
    pointOption: {
        width: "48%",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        paddingVertical: 16,
        borderRadius: 12,
        borderWidth: 1.5,
        borderColor: colors.border,
        backgroundColor: "rgba(15,23,42,0.5)",
    },
    pointOptionSelected: {
        borderColor: colors.primary,
        backgroundColor: colors.primary,
    },
    pointText: {
        fontSize: 18,
        fontWeight: "bold",
        color: colors.foreground,
    },
    pointTextSelected: {
        color: colors.primaryForeground,
    },
    sendButton: {
        backgroundColor: colors.primary,
        borderRadius: 12,
        paddingVertical: 16,
        alignItems: "center",
    },
    sendButtonDisabled: {
        opacity: 0.5,
    },
    sendButtonText: {
        fontSize: 16,
        fontWeight: "bold",
        color: colors.primaryForeground,
    },
    successContainer: {
        alignItems: "center",
        paddingVertical: 40,
    },
    successText: {
        fontSize: 20,
        fontWeight: "bold",
        color: colors.foreground,
        marginTop: 16,
        marginBottom: 8,
    },
    successSubtext: {
        fontSize: 14,
        color: "rgba(249,250,251,0.7)",
        textAlign: "center",
    },
});

export default VoteModal;
