import DetailToolItem from "@/components/detail-tool/detail-tool-item";
import Typoraphy from "@/components/ui/typoraphy/Typoraphy";
import { ArtTool } from "@/constants/types/tool-type";
import { useTool } from "@/context/tool-context";
import { useFocusEffect, useLocalSearchParams, useRouter } from "expo-router";
import React, { useCallback, useEffect, useState } from "react";
import AntDesign from "@expo/vector-icons/AntDesign";
import Entypo from "@expo/vector-icons/Entypo";
import {
  StyleSheet,
  View,
  Text,
  ActivityIndicator,
  ScrollView,
  Pressable,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import FeedbackItem from "@/components/detail-tool/feedback-item";
import { useFavoriteTool } from "@/context/favorite-context";
import { FontAwesome5 } from "@expo/vector-icons";
import { useRoute } from "@react-navigation/native";
const DetailTool = () => {
  const { id } = useLocalSearchParams();
  const toolId = Array.isArray(id) ? id[0] : id;
  const router = useRouter();
  const { getToolById, loading } = useTool();
  const [toolDetail, setToolDetail] = useState<ArtTool | undefined>();

  const { handleAddFavorite, favoriteTools } = useFavoriteTool();
  const ratingPoint = toolDetail?.feedbacks?.length
    ? (
        toolDetail.feedbacks.reduce((sum, p) => sum + p.rating, 0) /
        toolDetail.feedbacks.length
      ).toFixed(1)
    : "0.0";

  useEffect(() => {
    if (id) {
      const found = getToolById(toolId);
      setToolDetail(found);
    }
  }, [id]);

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <ActivityIndicator size="large" color="#3B82F6" />
        <Text>Loading data...</Text>
      </SafeAreaView>
    );
  }

  const renderToolDetail = () => {
    if (!toolDetail) {
      return (
        <View style={styles.container}>
          <Typoraphy variant="title">Not found!</Typoraphy>
          <Typoraphy variant="subtitle">
            Something wrong when loading data...
          </Typoraphy>
        </View>
      );
    }
    return (
      <DetailToolItem
        data={toolDetail}
        onLike={handleAddFavorite}
        favo={favoriteTools}
      />
    );
  };

  const renderFeedback = () => {
    if (!toolDetail?.feedbacks || toolDetail?.feedbacks.length === 0) {
      return (
        <View className="flex items-center gap-2">
          <FontAwesome5 name="comments" size={24} color="black" />
          <Text className="pb-5 text-center ">No comments</Text>
        </View>
      );
    }
    return (
      <View>
        {(toolDetail.feedbacks.length > 2
          ? toolDetail.feedbacks.slice(0, 2)
          : toolDetail.feedbacks
        )?.map((fb, index) => (
          <FeedbackItem data={fb} key={index} />
        ))}
      </View>
    );
  };

  return (
    <ScrollView style={{ flex: 1 }}>
      <SafeAreaView edges={["bottom", "left", "right"]}>
        {renderToolDetail()}

        <View className="px-4 pt-4 bg-background-0 mt-4">
          {toolDetail?.feedbacks && (
            <Pressable
              className="flex-row justify-between items-center"
              onPress={() =>
                router.push({
                  pathname: "/detail/feedback",
                  params: {
                    feedbacks: JSON.stringify(toolDetail.feedbacks || []),
                    artName: toolDetail.artName,
                  },
                })
              }
            >
              <View className="px-4 flex-row items-center gap-1">
                <Text className="text-3xl font-bold ">{ratingPoint} </Text>
                <AntDesign name="star" size={20} color="#f59e0b" />
              </View>

              <Entypo name="chevron-thin-right" size={15} color="black" />
            </Pressable>
          )}
          {renderFeedback()}

          {toolDetail?.feedbacks && (
            <Pressable
              className="flex-row justify-center items-center"
              onPress={() =>
                router.push({
                  pathname: "/detail/feedback",
                  params: {
                    feedbacks: JSON.stringify(toolDetail.feedbacks || []),
                    artName: toolDetail.artName,
                  },
                })
              }
            >
              <Text className="py-4  text-center">View All</Text>
              <Typoraphy variant="body">
                {" "}
                <Entypo name="chevron-thin-right" size={15} color="black" />
              </Typoraphy>
            </Pressable>
          )}
        </View>
      </SafeAreaView>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  showMoreButton: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 12,
  },
  showMoreText: {
    color: "#3B82F6",
    fontWeight: "600",
    marginRight: 8,
  },
  showMoreIcon: {
    color: "#3B82F6",
    fontWeight: "600",
    fontSize: 16,
  },
});
export default DetailTool;
