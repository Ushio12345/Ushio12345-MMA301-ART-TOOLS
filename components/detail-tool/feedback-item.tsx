import { Feedback } from "@/constants/types/tool-type";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import AntDesign from "@expo/vector-icons/AntDesign";
import formatDate from "@/utils/utils";
type FeedbackItem = {
  data: Feedback;
};
const FeedbackItem = ({ data }: FeedbackItem) => {
  return (
    <View className="p-4 border-b-2 border-secondary-200">
      <View style={styles.feedbackHeader}>
        <Text style={styles.feedbackAuthor}>{data.author}</Text>
        <View style={styles.ratingContainer}>
          {[...Array(5)].map((_, index) => (
            <AntDesign
              key={index}
              name="star"
              size={16}
              color={index < data.rating ? "#f59e0b" : "#d1d5db"}
            />
          ))}
        </View>
      </View>
      <Text style={styles.feedbackComment}>{data.comment}</Text>
      <Text style={styles.feedbackDate}>{formatDate(data.date)}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  feedbackContent: {
    padding: 16,
  },
  noComments: {
    textAlign: "center",
    color: "#4b5563",
    fontSize: 16,
  },

  feedbackHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  feedbackAuthor: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
  },
  ratingContainer: {
    flexDirection: "row",
  },
  feedbackComment: {
    fontSize: 14,
    color: "#4b5563",
    lineHeight: 20,
    marginBottom: 8,
  },
  feedbackDate: {
    fontSize: 12,
    color: "#6b7280",
  },
});

export default FeedbackItem;
