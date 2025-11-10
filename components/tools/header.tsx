import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Pressable,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { Ionicons, Feather } from "@expo/vector-icons";

type ToolScreenHeaderProps = {
  onOpenFilter: () => void;
  setSearchText: (value: string) => void;
  setPriceAsc: (value: boolean) => void;
  searchText: string;
  priceAsc: boolean;
};
const ToolScreenHeader = ({
  onOpenFilter,
  setPriceAsc,
  setSearchText,
  priceAsc,
  searchText,
}: ToolScreenHeaderProps) => {
  const navigation = useNavigation();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const togglePrice = () => {
    setPriceAsc(!priceAsc);
  };

  return (
    <View style={styles.headerContainer} className="bg-background-100">
      {/* Back button */}
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Ionicons name="arrow-back" size={24} color="#000" />
      </TouchableOpacity>

      {/* Search input */}
      <View style={styles.searchContainer} className="bg-background-0">
        <Feather name="search" size={20} color="#666" />
        <TextInput
          style={styles.searchInput}
          placeholder="Search tools..."
          value={searchText}
          onChangeText={setSearchText}
        />
        <Pressable>
          <Ionicons name="camera-outline" size={20} color="black" />
        </Pressable>
      </View>

      {/* Filter button */}
      <TouchableOpacity
        style={styles.filterButton}
        className="bg-background-0"
        onPress={onOpenFilter}
      >
        <Feather name="filter" size={20} color="#000" />
        <Text style={styles.filterText}>Filter</Text>
      </TouchableOpacity>

      {/* Price button */}
      <TouchableOpacity
        style={styles.filterButton}
        onPress={togglePrice}
        className="bg-background-0"
      >
        <Text style={styles.filterText}>Price</Text>
        <Ionicons
          name={priceAsc ? "caret-up" : "caret-down"}
          size={20}
          color="#000"
        />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 8,
    justifyContent: "space-between",
  },
  searchContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 10,

    borderRadius: 10,
    paddingHorizontal: 10,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 5,
    paddingHorizontal: 5,
    fontSize: 16,
  },
  filterButton: {
    flexDirection: "row",
    alignItems: "center",
    marginLeft: 10,
    paddingHorizontal: 8,
    paddingVertical: 5,

    borderRadius: 8,
  },
  filterText: {
    marginLeft: 5,
    fontSize: 14,
    fontWeight: "500",
  },
});

export default ToolScreenHeader;
