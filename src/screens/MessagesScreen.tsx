import React from "react";
import { View, Text, StyleSheet, TextInput, ScrollView, Image, TouchableOpacity } from "react-native";
import { Feather } from "@expo/vector-icons";
import { colors } from "../theme/colors";
import { trendingCreators } from "../data/mockData";

const conversations = trendingCreators.slice(0, 4).map((c, index) => ({
  ...c,
  lastMessage:
    index === 0
      ? "Super ta dernière vidéo ! 🔥"
      : index === 1
      ? "On fait un collab ?"
      : index === 2
      ? "Merci pour la recette 🍲"
      : "J'adore le wax !",
  time: index === 0 ? "2min" : index === 1 ? "1h" : index === 2 ? "3h" : "hier",
  unread: index === 0 ? 3 : index === 2 ? 1 : 0,
}));

const MessagesScreen: React.FC = () => {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Messages</Text>
        <TouchableOpacity activeOpacity={0.7}>
          <Feather name="more-horizontal" size={18} color={colors.foreground} />
        </TouchableOpacity>
      </View>

      {/* Search */}
      <View style={styles.searchWrapper}>
        <Feather name="search" size={16} color={colors.muted} style={styles.searchIcon} />
        <TextInput
          placeholder="Rechercher..."
          placeholderTextColor={colors.muted}
          style={styles.searchInput}
        />
      </View>

      {/* Conversations */}
      <ScrollView showsVerticalScrollIndicator={false}>
        {conversations.map((conv, index) => (
          <TouchableOpacity key={conv.id} activeOpacity={0.8} style={styles.conversationRow}>
            <View style={styles.avatarWrapper}>
              <Image source={{ uri: conv.avatar }} style={styles.avatar} />
              {conv.verified && (
                <Feather
                  name="check-circle"
                  size={16}
                  color={colors.primary}
                  style={styles.verifiedBadge}
                />
              )}
            </View>
            <View style={styles.conversationContent}>
              <View style={styles.conversationHeader}>
                <Text style={styles.conversationName}>{conv.name}</Text>
                <Text style={styles.conversationTime}>{conv.time}</Text>
              </View>
              <Text style={styles.conversationMessage} numberOfLines={1}>
                {conv.lastMessage}
              </Text>
            </View>
            {conv.unread > 0 && (
              <View style={styles.unreadBadge}>
                <Text style={styles.unreadText}>{conv.unread}</Text>
              </View>
            )}
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingTop: 16,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingBottom: 4,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: colors.foreground,
  },
  searchWrapper: {
    marginTop: 6,
    paddingHorizontal: 16,
  },
  searchIcon: {
    position: "absolute",
    left: 12,
    top: 11,
  },
  searchInput: {
    height: 40,
    borderRadius: 12,
    paddingLeft: 34,
    paddingRight: 12,
    backgroundColor: colors.secondary,
    color: colors.foreground,
    fontSize: 13,
  },
  conversationRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  avatarWrapper: {
    position: "relative",
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 999,
  },
  verifiedBadge: {
    position: "absolute",
    bottom: -2,
    right: -2,
  },
  conversationContent: {
    flex: 1,
    marginLeft: 10,
  },
  conversationHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  conversationName: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.foreground,
  },
  conversationTime: {
    fontSize: 10,
    color: colors.muted,
  },
  conversationMessage: {
    marginTop: 2,
    fontSize: 12,
    color: colors.muted,
  },
  unreadBadge: {
    width: 20,
    height: 20,
    borderRadius: 999,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  unreadText: {
    fontSize: 10,
    fontWeight: "700",
    color: colors.primaryForeground,
  },
});

export default MessagesScreen;

