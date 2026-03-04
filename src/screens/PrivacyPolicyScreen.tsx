import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import { Feather } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { colors } from "../theme/colors";

const PrivacyPolicyScreen: React.FC = () => {
    const navigation = useNavigation<any>();

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                    <Feather name="arrow-left" size={24} color={colors.foreground} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Confidentialité</Text>
                <View style={{ width: 40 }} />
            </View>

            <ScrollView contentContainerStyle={styles.content}>
                <Text style={styles.mainTitle}>Politique de Confidentialité et CGU</Text>
                <Text style={styles.lastUpdate}>Dernière mise à jour : 3 Mars 2026</Text>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>1. Collecte des données et Localisation</Text>
                    <Text style={styles.paragraph}>
                        Nous recueillons les informations que vous nous fournissez directement.
                        Afin de garantir l'éligibilité à la monétisation (réservée à l'Afrique) et personnaliser votre expérience,
                        nous avons également accès à votre position géographique exacte (GPS) lorsque vous l'autorisez, ainsi qu'à votre
                        localisation estimée via votre adresse IP, les données de votre carte SIM ou de votre réseau mobile,
                        même sans autorisation explicite du GPS.
                    </Text>
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>2. Monétisation et Éligibilité</Text>
                    <Text style={styles.paragraph}>
                        L'accès aux outils de monétisation est strictement réservé aux créateurs résidant en Afrique, conformément
                        à nos conditions de promotion locale. Tout compte utilisant un VPN ou falsifiant sa localisation pour accéder
                        à ces fonds sera suspendu.
                    </Text>
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>3. Règles de la Communauté en Live</Text>
                    <Text style={styles.paragraph}>
                        Pour lancer un direct (Live), un créateur doit avoir plus de 18 ans et au moins 1 000 abonnés.
                        Aucun contenu haineux, dangereux ou à caractère sexuel n'est toléré sur la plateforme. Le manquement à ces règles entraînera une désactivation immédiate du compte.
                    </Text>
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>4. Sécurité des Périphériques</Text>
                    <Text style={styles.paragraph}>
                        Nous utilisons vos pièces d'identité uniquement pour vérifier l'authenticité de votre compte.
                        Ces données sont chiffrées de bout en bout et ne sont jamais partagées à des fins publicitaires.
                    </Text>
                </View>

                <TouchableOpacity style={styles.acceptButton} onPress={() => navigation.goBack()}>
                    <Text style={styles.acceptButtonText}>J'ai lu et je comprends</Text>
                </TouchableOpacity>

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
        padding: 20,
        paddingBottom: 40,
    },
    mainTitle: {
        fontSize: 24,
        fontWeight: "800",
        color: colors.foreground,
        marginBottom: 8,
    },
    lastUpdate: {
        fontSize: 13,
        color: colors.muted,
        marginBottom: 32,
    },
    section: {
        marginBottom: 24,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: "bold",
        color: colors.foreground,
        marginBottom: 8,
    },
    paragraph: {
        fontSize: 14,
        color: "rgba(249,250,251,0.8)",
        lineHeight: 22,
    },
    acceptButton: {
        backgroundColor: "#1e293b",
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: "center",
        marginTop: 20,
        borderWidth: 1,
        borderColor: "#334155",
    },
    acceptButtonText: {
        fontSize: 16,
        fontWeight: "600",
        color: colors.foreground,
    },
});

export default PrivacyPolicyScreen;
