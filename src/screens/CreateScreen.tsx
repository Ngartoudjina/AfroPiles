import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Feather } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { colors } from "../theme/colors";
import LiveGateModal from "../components/LiveGateModal";
import { Creator } from "../data/mockData";

const tools = [
  { icon: "sliders", label: "Filtres" },
  { icon: "music", label: "Musique" },
  { icon: "type", label: "Texte" },
  { icon: "clock", label: "Timer" },
  { icon: "refresh-ccw", label: "Retourner" },
  { icon: "zap", label: "Effets" },
];

const durations = ["15s", "30s", "60s", "90s"];

const CreateScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const [showLiveModal, setShowLiveModal] = useState(false);

  const handleGoLive = (user: Creator) => {
    setShowLiveModal(false);
    navigation.navigate("LiveStream", { creator: user });
  };

  return (
    <View style={styles.container}>
      {/* Camera placeholder */}
      <View style={styles.cameraArea}>
        <View style={styles.cameraCircle}>
          <Feather name="zap" size={32} color={colors.primary} />
        </View>
        <Text style={styles.cameraTitle}>Caméra</Text>
        <Text style={styles.cameraSubtitle}>Aperçu en temps réel</Text>
      </View>

      {/* Top bar */}
      <View style={styles.topBar}>
        <TouchableOpacity activeOpacity={0.7} onPress={() => navigation.goBack()}>
          <Feather name="x" size={24} color={colors.foreground} />
        </TouchableOpacity>

        <View style={styles.durationPill}>
          {durations.map((d, index) => (
            <View
              key={d}
              style={[
                styles.durationItem,
                index === 1 && { backgroundColor: colors.primary },
              ]}
            >
              <Text
                style={[
                  styles.durationText,
                  index === 1 && { color: colors.primaryForeground },
                ]}
              >
                {d}
              </Text>
            </View>
          ))}
        </View>

        <View style={{ width: 24 }} />
      </View>

      {/* Right tools */}
      <View style={styles.toolsColumn}>
        {tools.map((tool) => (
          <TouchableOpacity key={tool.label} activeOpacity={0.8} style={styles.toolItem}>
            <View style={styles.toolCircle}>
              <Feather name={tool.icon as any} size={18} color={colors.foreground} />
            </View>
            <Text style={styles.toolLabel}>{tool.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Bottom actions */}
      <View style={styles.bottomArea}>
        <View style={styles.modeSelector}>
          <Text style={[styles.modeText, styles.modeTextActive]}>Vidéo</Text>
          <TouchableOpacity onPress={() => setShowLiveModal(true)}>
            <Text style={styles.modeText}>LIVE</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.actionsRow}>
          <TouchableOpacity activeOpacity={0.8} style={styles.musicButton}>
            <Feather name="music" size={16} color={colors.primary} />
            <Text style={styles.musicText}>Son</Text>
          </TouchableOpacity>

          <TouchableOpacity activeOpacity={0.8} style={styles.recordOuter}>
            <View style={styles.recordInner} />
          </TouchableOpacity>

          <TouchableOpacity activeOpacity={0.8} style={styles.uploadButton}>
            <Feather name="image" size={20} color={colors.foreground} />
            <Text style={styles.uploadText}>Upload</Text>
          </TouchableOpacity>
        </View>
      </View>

      <LiveGateModal
        visible={showLiveModal}
        onClose={() => setShowLiveModal(false)}
        onGoLive={handleGoLive}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  cameraArea: {
    ...StyleSheet.absoluteFillObject,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "linear-gradient(180deg,#111827,#020617)",
  } as any,
  cameraCircle: {
    width: 80,
    height: 80,
    borderRadius: 999,
    backgroundColor: "rgba(250, 204, 21, 0.06)",
    borderWidth: 1,
    borderColor: "rgba(250, 204, 21, 0.2)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  cameraTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: colors.foreground,
  },
  cameraSubtitle: {
    marginTop: 4,
    fontSize: 13,
    color: colors.muted,
  },
  topBar: {
    position: "absolute",
    top: 16,
    left: 16,
    right: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  durationPill: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(15,23,42,0.7)",
    borderRadius: 999,
    paddingHorizontal: 4,
    paddingVertical: 3,
  },
  durationItem: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  durationText: {
    fontSize: 11,
    color: colors.muted,
    fontWeight: "500",
  },
  toolsColumn: {
    position: "absolute",
    right: 16,
    top: "40%",
    alignItems: "center",
    gap: 16,
  } as any,
  toolItem: {
    alignItems: "center",
  },
  toolCircle: {
    width: 40,
    height: 40,
    borderRadius: 999,
    backgroundColor: "rgba(15,23,42,0.8)",
    alignItems: "center",
    justifyContent: "center",
  },
  toolLabel: {
    marginTop: 4,
    fontSize: 9,
    color: "rgba(249,250,251,0.7)",
  },
  bottomArea: {
    position: "absolute",
    bottom: 30,
    left: 0,
    right: 0,
    alignItems: "center",
  },
  modeSelector: {
    flexDirection: "row",
    gap: 32,
    marginBottom: 24,
  },
  modeText: {
    color: "rgba(255,255,255,0.6)",
    fontSize: 16,
    fontWeight: "600",
  },
  modeTextActive: {
    color: colors.foreground,
  },
  actionsRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: "100%",
    paddingHorizontal: 40,
  },
  musicButton: {
    alignItems: "center",
    justifyContent: "center",
  },
  musicText: {
    marginTop: 8,
    fontSize: 12,
    color: colors.foreground,
  },
  uploadButton: {
    alignItems: "center",
    justifyContent: "center",
  },
  uploadText: {
    marginTop: 8,
    fontSize: 12,
    color: colors.foreground,
  },
  recordOuter: {
    width: 80,
    height: 80,
    borderRadius: 999,
    borderWidth: 4,
    borderColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  recordInner: {
    width: 60,
    height: 60,
    borderRadius: 999,
    backgroundColor: colors.destructive,
  },
});

export default CreateScreen;

