import FeedbackItem from "@/components/detail-tool/feedback-item";
import { useLocalSearchParams } from "expo-router";
import { View, Text, FlatList } from "react-native";

export default function FeedbackScreen() {
  const params = useLocalSearchParams();
  const feedbacks = JSON.parse(params.feedbacks);
  const artName = params.artName || "Unknown Product";

  return (
    <View className="p-4">
      <Text className="text-2xl font-bold mb-4">{artName} - Feedbacks</Text>

      <FlatList
        data={feedbacks}
        keyExtractor={(_, index) => index.toString()}
        renderItem={({ item }) => (
          <View className="bg-white mb-3">
            <FeedbackItem data={item} />
          </View>
        )}
      />
    </View>
  );
}
