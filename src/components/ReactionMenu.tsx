import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, Modal, Dimensions } from "react-native";

export const REACTIONS = [
  { id: "like", emoji: "👍", label: "J'aime" },
  { id: "love", emoji: "❤️", label: "J'adore" },
  { id: "haha", emoji: "😂", label: "Haha" },
  { id: "wow", emoji: "😮", label: "Waouh" },
  { id: "sad", emoji: "😢", label: "Triste" },
  { id: "angry", emoji: "😡", label: "Grrr" },
];

interface Props {
  visible: boolean;
  onSelect: (reactionId: string) => void;
  onClose: () => void;
  layoutPosition?: { y: number; x: number };
}

const ReactionMenu: React.FC<Props> = ({ visible, onSelect, onClose, layoutPosition }) => {
  return (
    <Modal visible={visible} transparent={true} animationType="fade" onRequestClose={onClose}>
      <TouchableOpacity style={styles.overlay} activeOpacity={1} onPress={onClose}>
        <View 
          style={[
            styles.menuContainer, 
            layoutPosition ? { top: layoutPosition.y - 60, right: 16 } : { bottom: 150, right: 16 }
          ]}
        >
          {REACTIONS.map((reaction) => (
            <TouchableOpacity
              key={reaction.id}
              style={styles.reactionItem}
              onPress={() => {
                onSelect(reaction.id);
                onClose();
              }}
            >
              <Text style={styles.emojiText}>{reaction.emoji}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </TouchableOpacity>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.1)",
  },
  menuContainer: {
    position: "absolute",
    flexDirection: "row",
    backgroundColor: "#1e293b",
    borderRadius: 30,
    paddingHorizontal: 12,
    paddingVertical: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 8,
    borderWidth: 1,
    borderColor: "#334155",
  },
  reactionItem: {
    paddingHorizontal: 8,
  },
  emojiText: {
    fontSize: 28,
  },
});

export default ReactionMenu;
