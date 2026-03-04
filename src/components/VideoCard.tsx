import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  Animated,
  Easing,
  LayoutChangeEvent,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import { colors } from "../theme/colors";
import type { VideoItem } from "../data/mockData";
import ReactionMenu, { REACTIONS } from "./ReactionMenu";
import CreatorSupportModal from "./CreatorSupportModal";

const { height } = Dimensions.get("window");

interface Props {
  video: VideoItem;
}

const VideoCard: React.FC<Props> = ({ video }) => {
  const rotateAnim = useRef(new Animated.Value(0)).current;

  // Reaction State
  const [showReactionMenu, setShowReactionMenu] = useState(false);
  const [selectedReaction, setSelectedReaction] = useState<string | null>(null);
  const [reactionMenuPos, setReactionMenuPos] = useState({ x: 0, y: 0 });

  // Creator Support State
  const [showSupportModal, setShowSupportModal] = useState(false);

  // Derived state for the "Like" button display
  const currentReaction = selectedReaction
    ? REACTIONS.find(r => r.id === selectedReaction)
    : null;

  // Add 1 like if a reaction is selected (mock logic)
  const displayLikes = selectedReaction
    ? (parseInt(video.likes) + 1).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")
    : video.likes;

  useEffect(() => {
    Animated.loop(
      Animated.timing(rotateAnim, {
        toValue: 1,
        duration: 4000,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    ).start();
  }, [rotateAnim]);

  const discRotation = {
    transform: [
      {
        rotate: rotateAnim.interpolate({
          inputRange: [0, 1],
          outputRange: ["0deg", "360deg"],
        }),
      },
    ],
  };

  return (
    <View style={styles.container}>
      <Image source={{ uri: video.thumbnail }} style={styles.thumbnail} />
      <View style={styles.overlayBottom} />
      <View style={styles.overlayTop} />

      {/* Right actions */}
      <View style={styles.actions}>
        {/* Avatar + follow */}
        <View style={styles.avatarWrapper}>
          <Image source={{ uri: video.creator.avatar }} style={styles.avatar} />
          <View style={styles.followBadge}>
            <Text style={styles.followText}>+</Text>
          </View>
        </View>

        {/* Like / Reaction */}
        <View
          onLayout={(e: LayoutChangeEvent) => {
            // Very basic approximation for the menu position
            e.target.measure((x, y, width, height, pageX, pageY) => {
              setReactionMenuPos({ x: pageX, y: pageY });
            });
          }}
        >
          <ActionButton
            icon={currentReaction ? undefined : "heart"}
            node={currentReaction ? <Text style={{ fontSize: 20 }}>{currentReaction.emoji}</Text> : undefined}
            label={displayLikes}
            color={currentReaction ? undefined : (selectedReaction ? colors.primary : colors.foreground)}
            onPress={() => {
              if (selectedReaction) {
                setSelectedReaction(null);
              } else {
                setSelectedReaction("like");
              }
            }}
            onLongPress={() => setShowReactionMenu(true)}
          />
        </View>

        {/* Comment */}
        <ActionButton icon="message-circle" label={video.comments} />
        {/* Bookmark */}
        <ActionButton icon="bookmark" label="Enregistrer" hideLabel hideBackground />
        {/* Share */}
        <ActionButton icon="share-2" label={video.shares} />

        {/* Creator Support */}
        <ActionButton
          icon="gift"
          label="Soutenir"
          color={colors.primary}
          onPress={() => setShowSupportModal(true)}
        />

        {/* Music disc (rotating) */}
        <Animated.View style={[styles.musicDisc, discRotation]}>
          <Image source={{ uri: video.creator.avatar }} style={styles.musicDiscImage} />
        </Animated.View>
      </View>

      {/* Bottom info */}
      <View style={styles.bottomInfo}>
        <View>
          <View style={styles.creatorRow}>
            <Text style={styles.creatorName}>{video.creator.name}</Text>
            {video.creator.verified && (
              <Feather name="check-circle" size={16} color={colors.primary} />
            )}
          </View>
          <Text style={styles.description}>{video.description}</Text>
          <View style={styles.tagsRow}>
            {video.hashtags.map((tag) => (
              <Text key={tag} style={styles.tagText}>
                #{tag}
              </Text>
            ))}
          </View>
          <View style={styles.musicRow}>
            <Feather name="music" size={14} color="rgba(249,250,251,0.7)" />
            <Text style={styles.musicText}>{video.music}</Text>
          </View>
        </View>
      </View>

      {/* Modals */}
      <ReactionMenu
        visible={showReactionMenu}
        onClose={() => setShowReactionMenu(false)}
        onSelect={(id) => setSelectedReaction(id)}
        layoutPosition={reactionMenuPos.y > 0 ? reactionMenuPos : undefined}
      />
      <CreatorSupportModal
        visible={showSupportModal}
        creatorName={video.creator.name}
        onClose={() => setShowSupportModal(false)}
        onSendSupport={async (amount) => {
          // This would be handled via an API in a real app
          console.log(`Sending ${amount} points to ${video.creator.name}`);
        }}
      />
    </View>
  );
};

interface ActionProps {
  icon?: string;
  node?: React.ReactNode;
  label?: string;
  color?: string;
  hideLabel?: boolean;
  hideBackground?: boolean;
  onPress?: () => void;
  onLongPress?: () => void;
}

const CircleButton: React.FC<ActionProps> = ({ icon, node, color, hideBackground, onPress, onLongPress }) => (
  <TouchableOpacity
    activeOpacity={0.8}
    style={[styles.circleButton, hideBackground && { backgroundColor: 'transparent' }]}
    onPress={onPress}
    onLongPress={onLongPress}
  >
    {node ? node : <Feather name={icon as any} size={22} color={color || colors.foreground} />}
  </TouchableOpacity>
);

const ActionButton: React.FC<ActionProps> = (props) => (
  <View style={styles.actionItem}>
    <CircleButton {...props} />
    {!props.hideLabel && props.label && <Text style={styles.actionLabel}>{props.label}</Text>}
  </View>
);

const styles = StyleSheet.create({
  container: {
    height,
    width: "100%",
    position: "relative",
    justifyContent: "center",
  },
  thumbnail: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  overlayBottom: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: height * 0.4,
    backgroundColor: "rgba(5,5,8,0.85)",
  },
  overlayTop: {
    position: "absolute",
    left: 0,
    right: 0,
    top: 0,
    height: height * 0.25,
    backgroundColor: "rgba(5,5,8,0.55)",
  },
  actions: {
    position: "absolute",
    right: 16,
    bottom: 100,
    alignItems: "center",
    gap: 18,
  },
  avatarWrapper: {
    alignItems: "center",
    justifyContent: "center",
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 999,
    borderWidth: 2,
    borderColor: colors.primary,
  },
  followBadge: {
    position: "absolute",
    bottom: -8,
    left: "50%",
    transform: [{ translateX: -10 }],
    width: 20,
    height: 20,
    borderRadius: 999,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  followText: {
    fontSize: 10,
    fontWeight: "700",
    color: colors.primaryForeground,
  },
  circleButton: {
    width: 40,
    height: 40,
    borderRadius: 999,
    backgroundColor: "rgba(15,23,42,0.8)",
    alignItems: "center",
    justifyContent: "center",
  },
  actionItem: {
    alignItems: "center",
    gap: 4,
  },
  actionLabel: {
    fontSize: 11,
    color: colors.foreground,
    fontWeight: "500",
  },
  musicDisc: {
    width: 40,
    height: 40,
    borderRadius: 999,
    borderWidth: 2,
    borderColor: colors.border,
    overflow: "hidden",
  },
  musicDiscImage: {
    width: "100%",
    height: "100%",
  },
  bottomInfo: {
    position: "absolute",
    left: 16,
    right: 96,
    bottom: 80,
  },
  creatorRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 4,
  },
  creatorName: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.foreground,
  },
  description: {
    fontSize: 13,
    color: "rgba(249,250,251,0.9)",
    marginBottom: 6,
  },
  tagsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
    marginBottom: 6,
  },
  tagText: {
    fontSize: 12,
    color: colors.primary,
    fontWeight: "500",
  },
  musicRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  musicText: {
    fontSize: 12,
    color: "rgba(249,250,251,0.7)",
  },
});

export default VideoCard;

