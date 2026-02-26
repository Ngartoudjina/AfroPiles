import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  ScrollView,
  TouchableOpacity,
  Image,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import { colors } from "../theme/colors";
import { trendingCreators, trendingHashtags, categories, videos } from "../data/mockData";

const ExploreScreen: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState(0);

  return (
    <View style={styles.container}>
      {/* Search & categories */}
      <View style={styles.searchArea}>
        <View style={styles.searchWrapper}>
          <Feather name="search" size={16} color={colors.muted} style={styles.searchIcon} />
          <TextInput
            placeholder="Rechercher créateurs, sons, hashtags..."
            placeholderTextColor={colors.muted}
            style={styles.searchInput}
          />
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoriesRow}>
          {categories.map((cat, index) => (
            <TouchableOpacity
              key={cat.name}
              activeOpacity={0.8}
              style={[
                styles.categoryPill,
                index === activeCategory && styles.categoryPillActive,
              ]}
              onPress={() => setActiveCategory(index)}
            >
              <Text style={index === activeCategory ? styles.categoryTextActive : styles.categoryText}>
                {cat.icon} {cat.name}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Trending hashtags */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Feather name="trending-up" size={16} color={colors.primary} />
            <Text style={styles.sectionTitle}>Tendances africaines</Text>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {trendingHashtags.map((item) => (
              <TouchableOpacity key={item.tag} activeOpacity={0.8} style={styles.hashtagCard}>
                <Text style={styles.hashtagText}>{item.tag}</Text>
                <Text style={styles.hashtagCount}>{item.posts} vidéos</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Trending creators */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Créateurs populaires</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {trendingCreators.map((creator) => (
              <TouchableOpacity key={creator.id} activeOpacity={0.8} style={styles.creatorCard}>
                <View style={styles.creatorAvatarWrapper}>
                  <Image source={{ uri: creator.avatar }} style={styles.creatorAvatar} />
                  {creator.verified && (
                    <Feather
                      name="check-circle"
                      size={16}
                      color={colors.primary}
                      style={styles.creatorBadge}
                    />
                  )}
                </View>
                <Text style={styles.creatorName} numberOfLines={1}>
                  {creator.name}
                </Text>
                <Text style={styles.creatorFollowers}>{creator.followers}</Text>
                {creator.category && (
                  <View style={styles.creatorTag}>
                    <Text style={styles.creatorTagText}>{creator.category}</Text>
                  </View>
                )}
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Discover grid */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>À découvrir</Text>
          <View style={styles.grid}>
            {videos.map((video) => (
              <TouchableOpacity key={video.id} activeOpacity={0.9} style={styles.gridItem}>
                <Image source={{ uri: video.thumbnail }} style={styles.gridImage} />
                <View style={styles.gridGradient} />
                <View style={styles.gridBottom}>
                  <Text style={styles.gridDescription} numberOfLines={2}>
                    {video.description}
                  </Text>
                  <Text style={styles.gridLikes}>♥ {video.likes}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingBottom: 8,
  },
  searchArea: {
    paddingTop: 16,
    paddingHorizontal: 16,
    paddingBottom: 10,
    backgroundColor: "rgba(15,23,42,0.95)",
  },
  searchWrapper: {
    position: "relative",
  },
  searchIcon: {
    position: "absolute",
    left: 12,
    top: 12,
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
  categoriesRow: {
    marginTop: 8,
  },
  categoryPill: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: colors.secondary,
    marginRight: 8,
  },
  categoryPillActive: {
    backgroundColor: colors.primary,
  },
  categoryText: {
    fontSize: 11,
    color: colors.secondaryForeground,
    fontWeight: "500",
  },
  categoryTextActive: {
    fontSize: 11,
    color: colors.primaryForeground,
    fontWeight: "600",
  },
  section: {
    paddingHorizontal: 16,
    marginTop: 16,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: colors.foreground,
  },
  hashtagCard: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 14,
    backgroundColor: "rgba(250, 204, 21, 0.08)",
    borderWidth: 1,
    borderColor: "rgba(250, 204, 21, 0.3)",
    marginRight: 8,
  },
  hashtagText: {
    fontSize: 13,
    fontWeight: "600",
    color: colors.primary,
  },
  hashtagCount: {
    fontSize: 10,
    color: colors.muted,
    marginTop: 2,
  },
  creatorCard: {
    width: 110,
    padding: 10,
    borderRadius: 18,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    marginRight: 8,
    alignItems: "center",
  },
  creatorAvatarWrapper: {
    position: "relative",
  },
  creatorAvatar: {
    width: 56,
    height: 56,
    borderRadius: 999,
    borderWidth: 2,
    borderColor: colors.primary,
  },
  creatorBadge: {
    position: "absolute",
    bottom: -2,
    right: -2,
  },
  creatorName: {
    fontSize: 12,
    fontWeight: "600",
    color: colors.foreground,
    marginTop: 6,
  },
  creatorFollowers: {
    fontSize: 10,
    color: colors.muted,
  },
  creatorTag: {
    marginTop: 4,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 999,
    backgroundColor: "rgba(250, 204, 21, 0.08)",
  },
  creatorTagText: {
    fontSize: 9,
    color: colors.primary,
    fontWeight: "600",
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  gridItem: {
    width: "48%",
    aspectRatio: 9 / 14,
    borderRadius: 14,
    overflow: "hidden",
    marginBottom: 4,
  },
  gridImage: {
    width: "100%",
    height: "100%",
  },
  gridGradient: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(5,5,8,0.5)",
  },
  gridBottom: {
    position: "absolute",
    left: 8,
    right: 8,
    bottom: 6,
  },
  gridDescription: {
    fontSize: 11,
    color: colors.foreground,
    fontWeight: "500",
  },
  gridLikes: {
    marginTop: 2,
    fontSize: 10,
    color: colors.primary,
  },
});

export default ExploreScreen;

