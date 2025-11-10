import { toolService } from "@/api/tool-services";
import { useFocusEffect } from "expo-router";
import React, { useCallback, useState } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import CategoryItem from "./category-item";
type ListCategoryProps = {
  onBrandSelect: (value: string) => void;
  selectedBrand: string;
  brands: string[];
};
const ListCategory = ({
  onBrandSelect,
  selectedBrand,
  brands,
}: ListCategoryProps) => {
  const categoryData = ["All", ...brands];
  return (
    <FlatList
      data={categoryData}
      keyExtractor={(item) => item}
      showsHorizontalScrollIndicator={false}
      decelerationRate="fast"
      horizontal={true}
      contentContainerStyle={styles.listContainer} // Padding cho list
      renderItem={({ item }) => (
        <CategoryItem
          brand={item}
          onPress={onBrandSelect}
          selected={selectedBrand}
        />
      )}
    />
  );
};

const styles = StyleSheet.create({
  listContainer: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
});

export default ListCategory;
