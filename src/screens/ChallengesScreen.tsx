import React, { useState } from "react";
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity, ScrollView, Alert } from "react-native";
import { Feather } from "@expo/vector-icons";
import { colors } from "../theme/colors";
import { mockChallenges, Challenge, Participant } from "../data/challengeData";
import VoteModal from "../components/VoteModal";

const ChallengesScreen: React.FC = () => {
    const [challenges, setChallenges] = useState<Challenge[]>(mockChallenges);

    const [showVoteModal, setShowVoteModal] = useState(false);
    const [selectedParticipant, setSelectedParticipant] = useState<Participant | null>(null);
    const [selectedChallengeId, setSelectedChallengeId] = useState<string | null>(null);

    const activeChallenges = challenges.filter((c) => c.status === "active");
    const expiredChallenges = challenges.filter((c) => c.status === "expired");

    const handleVotePress = (challengeId: string, participant: Participant) => {
        setSelectedChallengeId(challengeId);
        setSelectedParticipant(participant);
        setShowVoteModal(true);
    };

    const handleProcessVote = async (amount: number) => {
        if (!selectedParticipant || !selectedChallengeId) return;

        // Update local state to reflect the new votes (mock logic)
        setChallenges(prevChallenges =>
            prevChallenges.map(challenge => {
                if (challenge.id === selectedChallengeId) {
                    return {
                        ...challenge,
                        participants: challenge.participants.map(p => {
                            if (p.id === selectedParticipant.id) {
                                return { ...p, votes: p.votes + amount };
                            }
                            return p;
                        })
                    };
                }
                return challenge;
            })
        );
    };

    const renderActiveChallenge = ({ item }: { item: Challenge }) => (
        <View style={styles.card}>
            <View style={styles.cardHeader}>
                <View>
                    <Text style={styles.title}>{item.title}</Text>
                    <View style={styles.badgeRow}>
                        <View style={styles.activeBadge}>
                            <Text style={styles.activeBadgeText}>En cours</Text>
                        </View>
                        <Text style={styles.dateText}>{item.endDate}</Text>
                    </View>
                </View>
                <Feather name="award" size={24} color={colors.primary} />
            </View>

            <Text style={styles.description}>{item.description}</Text>

            <View style={styles.rewardContainer}>
                <Feather name="gift" size={16} color={colors.primaryForeground} />
                <Text style={styles.rewardText}>Récompense : {item.reward}</Text>
            </View>

            <TouchableOpacity
                style={styles.participateButton}
                onPress={() => Alert.alert("Participer", "La fonctionnalité d'upload vidéo pour les défis sera bientôt disponible !")}
            >
                <Feather name="video" size={18} color={colors.foreground} />
                <Text style={styles.participateButtonText}>Participer à ce défi</Text>
            </TouchableOpacity>

            <Text style={styles.sectionTitle}>Participants ({item.participants.length})</Text>

            {/* Sort active participants by votes descending just for display */}
            {[...item.participants].sort((a, b) => b.votes - a.votes).map((participant, index) => (
                <View key={participant.id} style={styles.participantRow}>
                    <View style={styles.participantInfo}>
                        <Text style={styles.rank}>#{index + 1}</Text>
                        <Image source={{ uri: participant.avatar }} style={styles.avatar} />
                        <View>
                            <Text style={styles.participantName}>@{participant.name}</Text>
                            <Text style={styles.votesText}>{participant.votes.toLocaleString()} votes</Text>
                        </View>
                    </View>
                    <TouchableOpacity
                        style={styles.voteButton}
                        onPress={() => handleVotePress(item.id, participant)}
                    >
                        <Text style={styles.voteButtonText}>Voter</Text>
                    </TouchableOpacity>
                </View>
            ))}
        </View>
    );

    const renderExpiredChallenge = ({ item }: { item: Challenge }) => {
        // Get top 3 participants
        const top3 = [...item.participants].sort((a, b) => b.votes - a.votes).slice(0, 3);

        return (
            <View style={[styles.card, styles.expiredCard]}>
                <View style={styles.cardHeader}>
                    <View>
                        <Text style={styles.title}>{item.title}</Text>
                        <View style={styles.badgeRow}>
                            <View style={styles.expiredBadge}>
                                <Text style={styles.expiredBadgeText}>Terminé</Text>
                            </View>
                        </View>
                    </View>
                    <Feather name="lock" size={20} color="gray" />
                </View>

                <Text style={styles.description}>{item.description}</Text>

                <Text style={[styles.sectionTitle, { color: colors.primary }]}>Top 3 Gagnants 🏆</Text>

                {top3.map((participant, index) => (
                    <View key={participant.id} style={styles.participantRow}>
                        <View style={styles.participantInfo}>
                            <Text style={[
                                styles.rank,
                                index === 0 ? { color: 'gold', fontSize: 18 } :
                                    index === 1 ? { color: 'silver' } :
                                        { color: '#cd7f32' }
                            ]}>
                                #{index + 1}
                            </Text>
                            <Image source={{ uri: participant.avatar }} style={[
                                styles.avatar,
                                index === 0 && { borderWidth: 2, borderColor: 'gold' }
                            ]} />
                            <View>
                                <Text style={styles.participantName}>@{participant.name}</Text>
                                <Text style={styles.votesText}>{participant.votes.toLocaleString()} votes</Text>
                            </View>
                        </View>
                        {index === 0 && <Feather name="award" size={24} color="gold" />}
                    </View>
                ))}
            </View>
        );
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Défis & Concours</Text>
                <Text style={styles.headerSubtitle}>Participez et votez pour vos créateurs favoris</Text>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>

                {activeChallenges.length > 0 && (
                    <>
                        <Text style={styles.mainSectionTitle}>Défis en cours</Text>
                        {activeChallenges.map(challenge => (
                            <View key={challenge.id}>
                                {renderActiveChallenge({ item: challenge })}
                            </View>
                        ))}
                    </>
                )}

                {expiredChallenges.length > 0 && (
                    <>
                        <Text style={[styles.mainSectionTitle, { marginTop: 24 }]}>Historique des défis</Text>
                        {expiredChallenges.map(challenge => (
                            <View key={challenge.id}>
                                {renderExpiredChallenge({ item: challenge })}
                            </View>
                        ))}
                    </>
                )}

                <View style={{ height: 40 }} />
            </ScrollView>

            {/* Voting Modal */}
            {selectedParticipant && (
                <VoteModal
                    visible={showVoteModal}
                    participantName={selectedParticipant.name}
                    onClose={() => {
                        setShowVoteModal(false);
                        setTimeout(() => {
                            setSelectedParticipant(null);
                            setSelectedChallengeId(null);
                        }, 300); // Wait for modal animation
                    }}
                    onVote={handleProcessVote}
                />
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    header: {
        paddingTop: 60,
        paddingHorizontal: 20,
        paddingBottom: 20,
        backgroundColor: "rgba(15,23,42,0.8)",
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    headerTitle: {
        fontSize: 28,
        fontWeight: "bold",
        color: colors.foreground,
    },
    headerSubtitle: {
        fontSize: 14,
        color: "rgba(249,250,251,0.7)",
        marginTop: 4,
    },
    scrollContent: {
        padding: 16,
    },
    mainSectionTitle: {
        fontSize: 20,
        fontWeight: "bold",
        color: colors.foreground,
        marginBottom: 16,
    },
    card: {
        backgroundColor: "#1e293b",
        borderRadius: 16,
        padding: 16,
        marginBottom: 20,
        borderWidth: 1,
        borderColor: "#334155",
    },
    expiredCard: {
        opacity: 0.9,
        backgroundColor: "#0f172a",
    },
    cardHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "flex-start",
        marginBottom: 12,
    },
    title: {
        fontSize: 18,
        fontWeight: "bold",
        color: colors.foreground,
        marginBottom: 6,
        maxWidth: "90%",
    },
    badgeRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
    },
    activeBadge: {
        backgroundColor: colors.primary,
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 12,
    },
    activeBadgeText: {
        fontSize: 12,
        fontWeight: "bold",
        color: colors.primaryForeground,
    },
    expiredBadge: {
        backgroundColor: "#475569",
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 12,
    },
    expiredBadgeText: {
        fontSize: 12,
        fontWeight: "bold",
        color: colors.foreground,
    },
    dateText: {
        fontSize: 12,
        color: colors.primary,
    },
    description: {
        fontSize: 14,
        color: "rgba(249,250,251,0.8)",
        marginBottom: 16,
        lineHeight: 20,
    },
    rewardContainer: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
        backgroundColor: "rgba(239,68,68,0.1)",
        padding: 12,
        borderRadius: 8,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: "rgba(239,68,68,0.2)",
    },
    rewardText: {
        fontSize: 14,
        fontWeight: "bold",
        color: colors.foreground,
    },
    participateButton: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        backgroundColor: "#334155",
        paddingVertical: 12,
        borderRadius: 8,
        marginBottom: 20,
    },
    participateButtonText: {
        fontSize: 14,
        fontWeight: "bold",
        color: colors.foreground,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: "bold",
        color: colors.foreground,
        marginBottom: 12,
    },
    participantRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingVertical: 8,
        borderBottomWidth: 1,
        borderBottomColor: "rgba(255,255,255,0.05)",
    },
    participantInfo: {
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
    },
    rank: {
        fontSize: 14,
        fontWeight: "bold",
        color: "rgba(249,250,251,0.5)",
        width: 24,
    },
    avatar: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: "#334155",
    },
    participantName: {
        fontSize: 14,
        fontWeight: "bold",
        color: colors.foreground,
        marginBottom: 2,
    },
    votesText: {
        fontSize: 12,
        color: "rgba(249,250,251,0.6)",
    },
    voteButton: {
        backgroundColor: colors.primary,
        paddingHorizontal: 16,
        paddingVertical: 6,
        borderRadius: 16,
    },
    voteButtonText: {
        fontSize: 12,
        fontWeight: "bold",
        color: colors.primaryForeground,
    },
});

export default ChallengesScreen;
