import React from "react";
import { Pressable, StyleSheet, Text } from "react-native";

type CategoryItemProps = {
  brand: string;
  onPress: (value: string) => void;
  selected: string;
};

const CategoryItem = ({ brand, onPress, selected = "" }: CategoryItemProps) => {
  const isSelect = selected === brand;
  return (
    <Pressable
      style={[styles.button, isSelect && styles.selectedButton]}
      onPress={() => onPress(brand)}
    >
      <Text style={[styles.brandText, isSelect && styles.selectedButtonText]}>
        {brand}
      </Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: "#f0f0f0",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 12,
    borderWidth: 1,
    borderColor: "#ddd",
    minWidth: 80,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  brandText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#333",
  },
  selectedButtonText: {
    color: "white",
  },
  selectedButton: {
    backgroundColor: "#2196f3",
    borderColor: "#2196f3",
  },
});

export default CategoryItem;
