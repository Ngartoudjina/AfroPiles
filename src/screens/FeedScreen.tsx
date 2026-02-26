import React, { useRef } from "react";
import { View, StyleSheet, FlatList, NativeScrollEvent, NativeSyntheticEvent } from "react-native";
import { colors } from "../theme/colors";
import FeedHeader from "../components/FeedHeader";
import VideoCard from "../components/VideoCard";
import { videos } from "../data/mockData";

const FeedScreen: React.FC = () => {
  const listRef = useRef<FlatList>(null);

  const handleScrollEnd = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetY = event.nativeEvent.contentOffset.y;
    const screenHeight = event.nativeEvent.layoutMeasurement.height;
    const index = Math.round(offsetY / screenHeight);
    listRef.current?.scrollToIndex({ index, animated: true });
  };

  return (
    <View style={styles.container}>
      <FeedHeader />
      <FlatList
        ref={listRef}
        data={videos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <VideoCard video={item} />}
        pagingEnabled
        showsVerticalScrollIndicator={false}
        onMomentumScrollEnd={handleScrollEnd}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
});

export default FeedScreen;

