import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, Dimensions, TouchableOpacity, Image, ScrollView, TextInput, KeyboardAvoidingView, Platform } from "react-native";
import { Feather } from "@expo/vector-icons";
import { colors } from "../theme/colors";
import CreatorSupportModal from "../components/CreatorSupportModal";
import { Creator } from "../data/mockData";

const { height, width } = Dimensions.get("window");

interface Props {
    route: any;
    navigation: any;
}

const MOCK_MESSAGES = [
    { id: "1", user: "sarah_dance", text: "Trop cool ! On adore 🔥" },
    { id: "2", user: "omar_225", text: "Salut, tu es d'où ?" },
    { id: "3", user: "fatou_style", text: "La qualité est incroyable" },
];

const LiveScreen: React.FC<Props> = ({ route, navigation }) => {
    // Normally provided by route.params or context
    const creator: Creator = route.params?.creator || {
        id: "me_eligible",
        name: "Moi",
        handle: "@moi",
        avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200",
        followers: "2.5K",
        verified: false,
    };

    const [messages, setMessages] = useState(MOCK_MESSAGES);
    const [inputText, setInputText] = useState("");
    const [viewers, setViewers] = useState(140);
    const [showGiftModal, setShowGiftModal] = useState(false);
    const [giftAlert, setGiftAlert] = useState<{ amount: number; user: string } | null>(null);

    // Simulate viewer count fluctuating
    useEffect(() => {
        const interval = setInterval(() => {
            setViewers(prev => prev + Math.floor(Math.random() * 5) - 2);
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    const handleSendMessage = () => {
        if (inputText.trim()) {
            setMessages([...messages, { id: Date.now().toString(), user: "vous", text: inputText }]);
            setInputText("");
        }
    };

    const handleSendGift = async (amount: number) => {
        setShowGiftModal(false);
        // Show an alert overlay
        setGiftAlert({ amount, user: "vous" });

        // Auto hide alert
        setTimeout(() => {
            setGiftAlert(null);
        }, 4000);
    };

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
            {/* Fake Camera Feed Background */}
            <Image
                source={{ uri: "https://images.unsplash.com/photo-1516280440503-45f8cc3222ed?auto=format&fit=crop&w=800&q=80" }}
                style={styles.cameraBackground}
            />
            <View style={styles.overlay} />

            {/* Header */}
            <View style={styles.header}>
                <View style={styles.creatorInfo}>
                    <Image source={{ uri: creator.avatar }} style={styles.avatar} />
                    <View>
                        <Text style={styles.creatorName}>{creator.name}</Text>
                        <View style={styles.liveBadgeRow}>
                            <View style={styles.liveBadge}>
                                <Text style={styles.liveBadgeText}>EN DIRECT</Text>
                            </View>
                            <Text style={styles.viewersText}>
                                <Feather name="eye" size={12} /> {viewers}
                            </Text>
                        </View>
                    </View>
                </View>

                <TouchableOpacity style={styles.closeButton} onPress={() => navigation.goBack()}>
                    <Feather name="x" size={24} color={colors.foreground} />
                </TouchableOpacity>
            </View>

            {/* Gift Alert Overlay */}
            {giftAlert && (
                <View style={styles.giftAlertContainer}>
                    <Feather name="gift" size={32} color={colors.primary} style={styles.giftIcon} />
                    <Text style={styles.giftAlertText}>
                        <Text style={{ fontWeight: 'bold' }}>{giftAlert.user}</Text> a envoyé {giftAlert.amount} points !
                    </Text>
                </View>
            )}

            {/* Bottom Section: Chat + Input */}
            <View style={styles.bottomSection}>
                {/* Chat Area */}
                <ScrollView
                    style={styles.chatContainer}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{ flexGrow: 1, justifyContent: 'flex-end' }}
                >
                    {messages.map((msg) => (
                        <View key={msg.id} style={styles.messageRow}>
                            <Text style={styles.messageUser}>{msg.user}:</Text>
                            <Text style={styles.messageText}>{msg.text}</Text>
                        </View>
                    ))}
                </ScrollView>

                <View style={styles.inputRow}>
                    <TextInput
                        style={styles.input}
                        placeholder="Ajouter un commentaire..."
                        placeholderTextColor="rgba(255,255,255,0.6)"
                        value={inputText}
                        onChangeText={setInputText}
                        onSubmitEditing={handleSendMessage}
                    />
                    <TouchableOpacity style={styles.giftButton} onPress={() => setShowGiftModal(true)}>
                        <Feather name="gift" size={24} color={colors.primaryForeground} />
                    </TouchableOpacity>
                </View>
            </View>

            <CreatorSupportModal
                visible={showGiftModal}
                creatorName={creator.name}
                onClose={() => setShowGiftModal(false)}
                onSendSupport={handleSendGift}
            />
        </KeyboardAvoidingView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000',
    },
    cameraBackground: {
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        resizeMode: 'cover',
    },
    overlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        backgroundColor: 'rgba(0,0,0,0.3)', // Slight tint to make text readable
    },
    header: {
        paddingTop: 50,
        paddingHorizontal: 16,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
    },
    creatorInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.4)',
        paddingRight: 12,
        borderRadius: 24,
    },
    avatar: {
        width: 44,
        height: 44,
        borderRadius: 22,
        marginRight: 8,
        borderWidth: 2,
        borderColor: colors.primary,
    },
    creatorName: {
        color: colors.foreground,
        fontWeight: 'bold',
        fontSize: 14,
    },
    liveBadgeRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginTop: 2,
    },
    liveBadge: {
        backgroundColor: colors.primary,
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 4,
    },
    liveBadgeText: {
        color: colors.primaryForeground,
        fontSize: 10,
        fontWeight: 'bold',
    },
    viewersText: {
        color: colors.foreground,
        fontSize: 12,
    },
    closeButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: 'rgba(0,0,0,0.4)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    bottomSection: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: 16,
        paddingBottom: 30, // Safe area roughly
        height: height * 0.4,
        justifyContent: 'flex-end',
    },
    chatContainer: {
        flex: 1,
        marginBottom: 16,
    },
    messageRow: {
        flexDirection: 'row',
        marginBottom: 8,
        backgroundColor: 'rgba(0,0,0,0.3)',
        alignSelf: 'flex-start',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 12,
        maxWidth: '80%',
    },
    messageUser: {
        color: colors.foreground,
        fontWeight: 'bold',
        marginRight: 6,
        fontSize: 14,
    },
    messageText: {
        color: 'rgba(255,255,255,0.9)',
        fontSize: 14,
    },
    inputRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    input: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        borderRadius: 24,
        paddingHorizontal: 16,
        paddingVertical: 12,
        color: colors.foreground,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.2)',
    },
    giftButton: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: colors.primary,
        alignItems: 'center',
        justifyContent: 'center',
    },
    giftAlertContainer: {
        position: 'absolute',
        top: height / 2 - 50,
        alignSelf: 'center',
        backgroundColor: 'rgba(15,23,42,0.85)',
        padding: 24,
        borderRadius: 20,
        alignItems: 'center',
        borderWidth: 2,
        borderColor: colors.primary,
        zIndex: 100,
    },
    giftIcon: {
        marginBottom: 12,
    },
    giftAlertText: {
        color: colors.foreground,
        fontSize: 18,
        textAlign: 'center',
    },
});

export default LiveScreen;
