import { ArtTool } from "@/constants/types/tool-type";
import React, { useState, useMemo, useEffect } from "react";
import {
  Image,
  Pressable,
  Text,
  View,
  ActivityIndicator,
  FlatList,
} from "react-native";
import Typoraphy from "../ui/typoraphy/Typoraphy";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useTool } from "@/context/tool-context";
import Animated, { FadeIn, FadeOut } from "react-native-reanimated";
import { useRouter } from "expo-router";
import AiPromt from "./ai-promt";

const DetailToolItem = ({
  data,
  onLike,
  favo,
}: {
  data: ArtTool;
  onLike: (tool: ArtTool) => void;
  favo: ArtTool[];
}) => {
  const router = useRouter();
  const [isExpanded, setIsExpanded] = useState(false);

  const maxLength = 100;
  const isLongDescription =
    data.description && data.description.length > maxLength;
  const truncatedDescription = isLongDescription
    ? `${data.description.slice(0, maxLength)}...`
    : data.description;

  // useEffect(() => {
  //   fetch(
  //     `https://generativelanguage.googleapis.com/v1beta/models?key=${process.env.}`
  //   )
  //     .then((res) => res.json())
  //     .then((data) => console.log(data));
  // });

  const handleNavigateToDetail = (id: string) => {
    router.push(`/detail/${id}`);
  };

  return (
    <View className="bg-background-50  ">
      {/* Image and Price Section */}
      <View className="bg-white rounded-lg overflow-hidden ">
        <Image
          source={{ uri: data.image }}
          className="h-96 w-full bg-gray-200"
          resizeMode="cover"
          accessibilityLabel={`Image of ${data.artName}`}
        />
        <View className="p-4">
          <View className="flex-row justify-between items-center">
            <View className="flex-row gap-3 items-center">
              <Typoraphy
                variant="title"
                className="text-tertiary-600 text-3xl font-bold"
              >
                {data.limitedTimeDeal > 0
                  ? `$${(data.price * (1 - data.limitedTimeDeal)).toFixed(2)}`
                  : `$${data.price}`}
              </Typoraphy>

              {data.limitedTimeDeal > 0 && (
                <Typoraphy
                  variant="title"
                  className="text-gray-500 text-xl font-bold line-through"
                >
                  ${data.price.toFixed(2)}
                </Typoraphy>
              )}
            </View>
            <Pressable
              onPress={() => onLike(data)}
              accessibilityLabel={
                favo.some((tool) => tool.id === data.id)
                  ? "Unlike product"
                  : "Like product"
              }
            >
              {favo.some((tool) => tool.id === data.id) ? (
                <Ionicons name="heart-sharp" size={24} color="red" />
              ) : (
                <Ionicons name="heart-outline" size={24} color="black" />
              )}
            </Pressable>
          </View>

          <Typoraphy
            variant="caption"
            className="text-gray-500 text-sm uppercase tracking-wide mt-1"
          >
            {data.brand}
          </Typoraphy>
          <Typoraphy
            variant="subtitle"
            className="text-gray-900 text-xl font-semibold mt-1"
          >
            {data.artName}
          </Typoraphy>
        </View>
      </View>

      {/* Description Section */}
      <Animated.View
        entering={FadeIn.duration(300)}
        exiting={FadeOut.duration(300)}
        className="bg-white mt-4  rounded-lg"
      >
        <View className="border-b border-gray-200 p-4 ">
          <Typoraphy
            variant="body"
            className="text-gray-900 font-semibold text-lg"
          >
            Product Details
          </Typoraphy>
        </View>
        <View className="p-4">
          <Typoraphy variant="body" className="text-gray-900 font-medium mb-2">
            Description
          </Typoraphy>
          <Text className="text-gray-600 leading-6">
            {isExpanded ? data.description : truncatedDescription}
          </Text>
        </View>
        {isLongDescription && (
          <Pressable
            onPress={() => setIsExpanded(!isExpanded)}
            className="border-t border-gray-200 py-3"
            accessibilityLabel={
              isExpanded ? "Hide description" : "Show full description"
            }
          >
            <Typoraphy
              variant="body"
              className="text-primary-500 text-center font-medium"
            >
              {isExpanded ? "Hide" : "Show More"}
            </Typoraphy>
          </Pressable>
        )}
      </Animated.View>

      <AiPromt data={data} handleNavigateToDetail={handleNavigateToDetail} />
    </View>
  );
};

export default DetailToolItem;
