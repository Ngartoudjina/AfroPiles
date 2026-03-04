import React, { useState } from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView } from "react-native";
import { Feather } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { colors } from "../theme/colors";
import { videos } from "../data/mockData";

const tabs = [
  { icon: "grid", label: "Vidéos" },
  { icon: "heart", label: "Aimés" },
  { icon: "bookmark", label: "Sauvegardés" },
];

const ProfileScreen: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);
  const navigation = useNavigation<any>();

  const stats = [
    { value: "245K", label: "Abonnés" },
    { value: "128", label: "Abonnements" },
    { value: "2.1M", label: "Likes" },
  ];

  const profileAvatar = videos[0]?.creator.avatar;

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.handle}>@amina_dance</Text>
          <View style={styles.headerActions}>
            <TouchableOpacity activeOpacity={0.7}>
              <Feather name="share-2" size={18} color={colors.foreground} />
            </TouchableOpacity>
            <TouchableOpacity activeOpacity={0.7} onPress={() => navigation.navigate("Settings")}>
              <Feather name="settings" size={18} color={colors.foreground} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Profile info */}
        <View style={styles.profileInfo}>
          <View style={styles.avatarWrapper}>
            <Image source={{ uri: profileAvatar }} style={styles.avatar} />
            <Feather
              name="check-circle"
              size={22}
              color={colors.primary}
              style={styles.avatarBadge}
            />
          </View>
          <Text style={styles.profileName}>Amina Diallo</Text>
          <Text style={styles.profileBio}>Danseuse • Créatrice de contenu 💃</Text>

          <View style={styles.localBadge}>
            <Text style={styles.localBadgeText}>✨ Créateur Local Vérifié</Text>
          </View>

          {/* Stats */}
          <View style={styles.statsRow}>
            {stats.map((stat) => (
              <View key={stat.label} style={styles.statItem}>
                <Text style={styles.statValue}>{stat.value}</Text>
                <Text style={styles.statLabel}>{stat.label}</Text>
              </View>
            ))}
          </View>

          {/* Actions */}
          <View style={styles.actionsRow}>
            <TouchableOpacity activeOpacity={0.8} style={styles.primaryButton}>
              <Text style={styles.primaryButtonText}>Modifier le profil</Text>
            </TouchableOpacity>
            <TouchableOpacity activeOpacity={0.8} style={styles.secondaryButton}>
              <Text style={styles.secondaryButtonText}>Dashboard</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Tabs */}
        <View style={styles.tabsRow}>
          {tabs.map((tab, index) => (
            <TouchableOpacity
              key={tab.label}
              style={styles.tabItem}
              activeOpacity={0.8}
              onPress={() => setActiveTab(index)}
            >
              <Feather
                name={tab.icon as any}
                size={16}
                color={activeTab === index ? colors.foreground : colors.muted}
              />
              <Text
                style={[
                  styles.tabLabel,
                  activeTab === index && { color: colors.foreground },
                ]}
              >
                {tab.label}
              </Text>
              {activeTab === index && <View style={styles.tabIndicator} />}
            </TouchableOpacity>
          ))}
        </View>

        {/* Grid of videos */}
        <View style={styles.grid}>
          {[...videos, ...videos].map((video, idx) => (
            <TouchableOpacity key={`${video.id}-${idx}`} activeOpacity={0.8} style={styles.gridItem}>
              <Image source={{ uri: video.thumbnail }} style={styles.gridImage} />
              <View style={styles.gridOverlay} />
              <View style={styles.gridPlayRow}>
                <Text style={styles.gridPlayText}>▶ {video.likes}</Text>
              </View>
            </TouchableOpacity>
          ))}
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
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  handle: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.foreground,
  },
  headerActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  } as any,
  profileInfo: {
    alignItems: "center",
    marginTop: 8,
    paddingHorizontal: 16,
  },
  avatarWrapper: {
    position: "relative",
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 999,
    borderWidth: 3,
    borderColor: colors.primary,
  },
  avatarBadge: {
    position: "absolute",
    bottom: -2,
    right: -2,
  },
  profileName: {
    marginTop: 12,
    fontSize: 20,
    fontWeight: "700",
    color: colors.foreground,
  },
  profileBio: {
    marginTop: 4,
    fontSize: 13,
    color: colors.muted,
  },
  localBadge: {
    marginTop: 10,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: "rgba(250, 204, 21, 0.08)",
    borderWidth: 1,
    borderColor: "rgba(250, 204, 21, 0.3)",
  },
  localBadgeText: {
    fontSize: 10,
    color: colors.primary,
    fontWeight: "600",
  },
  statsRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 18,
    width: "70%",
  },
  statItem: {
    alignItems: "center",
  },
  statValue: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.foreground,
  },
  statLabel: {
    fontSize: 12,
    color: colors.muted,
  },
  actionsRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginTop: 18,
    width: "100%",
  } as any,
  primaryButton: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 14,
    backgroundColor: colors.primary,
    alignItems: "center",
  },
  primaryButtonText: {
    fontSize: 13,
    fontWeight: "600",
    color: colors.primaryForeground,
  },
  secondaryButton: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 14,
    backgroundColor: colors.secondary,
    alignItems: "center",
  },
  secondaryButtonText: {
    fontSize: 13,
    fontWeight: "600",
    color: colors.secondaryForeground,
  },
  tabsRow: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    marginTop: 24,
  },
  tabItem: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 10,
  },
  tabLabel: {
    fontSize: 12,
    marginTop: 2,
    color: colors.muted,
  },
  tabIndicator: {
    marginTop: 4,
    width: "100%",
    height: 2,
    backgroundColor: colors.primary,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 4,
  },
  gridItem: {
    width: "33.33%",
    aspectRatio: 9 / 14,
    padding: 1,
  },
  gridImage: {
    width: "100%",
    height: "100%",
  },
  gridOverlay: {
    ...StyleSheet.absoluteFillObject,
  },
  gridPlayRow: {
    position: "absolute",
    left: 4,
    bottom: 4,
  },
  gridPlayText: {
    fontSize: 10,
    fontWeight: "600",
    color: colors.foreground,
  },
});

export default ProfileScreen;

