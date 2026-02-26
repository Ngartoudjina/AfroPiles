import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Feather } from "@expo/vector-icons";
import { colors } from "../theme/colors";

const tabs = ["Abonnements", "Pour toi"];

const FeedHeader: React.FC = () => {
  const [activeTab, setActiveTab] = useState(1);

  return (
    <View style={styles.container}>
      {/* Data saver pill */}
      <TouchableOpacity style={styles.ecoPill} activeOpacity={0.7}>
        <Feather name="wifi" size={14} color={colors.primary} />
        <Text style={styles.ecoText}>Éco</Text>
      </TouchableOpacity>

      {/* Tabs */}
      <View style={styles.tabs}>
        {tabs.map((tab, index) => (
          <TouchableOpacity
            key={tab}
            onPress={() => setActiveTab(index)}
            activeOpacity={0.8}
            style={styles.tabButton}
          >
            <Text style={[styles.tabText, activeTab === index && styles.tabTextActive]}>
              {tab}
            </Text>
            {activeTab === index && <View style={styles.tabIndicator} />}
          </TouchableOpacity>
        ))}
      </View>

      {/* Notifications */}
      <TouchableOpacity activeOpacity={0.7} style={styles.bellButton}>
        <Feather name="bell" size={18} color={colors.foreground} />
        <View style={styles.badge}>
          <Text style={styles.badgeText}>5</Text>
        </View>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 8,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "rgba(15,23,42,0.85)",
  },
  ecoPill: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: "rgba(250, 204, 21, 0.08)",
    borderWidth: 1,
    borderColor: "rgba(250, 204, 21, 0.3)",
  },
  ecoText: {
    fontSize: 10,
    marginLeft: 4,
    color: colors.primary,
    fontWeight: "600",
  },
  tabs: {
    flexDirection: "row",
    gap: 24,
  },
  tabButton: {
    alignItems: "center",
  },
  tabText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#6B7280",
  },
  tabTextActive: {
    color: colors.foreground,
  },
  tabIndicator: {
    marginTop: 3,
    width: 24,
    height: 2,
    borderRadius: 999,
    backgroundColor: colors.primary,
  },
  bellButton: {
    position: "relative",
  },
  badge: {
    position: "absolute",
    top: -4,
    right: -4,
    width: 14,
    height: 14,
    borderRadius: 999,
    backgroundColor: colors.destructive,
    alignItems: "center",
    justifyContent: "center",
  },
  badgeText: {
    fontSize: 8,
    color: "#FFF",
    fontWeight: "700",
  },
});

export default FeedHeader;

