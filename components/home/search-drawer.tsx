import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  Modal,
} from "react-native";
import EvilIcons from "@expo/vector-icons/EvilIcons";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import FontAwesome from "@expo/vector-icons/FontAwesome";

interface SearchDrawerProps {
  visible: boolean;
  onClose: () => void;
  onApplyFilters: (filters: FilterState) => void;
}

export interface FilterState {
  searchQuery: string;
  rating: number | null;
  priceSort: "low-to-high" | "high-to-low" | null;
  hasDiscount: boolean | null;
}

export default function SearchDrawer({
  visible,
  onClose,
  onApplyFilters,
}: SearchDrawerProps) {
  const [filters, setFilters] = useState<FilterState>({
    searchQuery: "",
    rating: null,
    priceSort: null,
    hasDiscount: null,
  });

  const handleApply = () => {
    onApplyFilters(filters);
    onClose();
  };

  const handleReset = () => {
    setFilters({
      searchQuery: "",
      rating: null,
      priceSort: null,
      hasDiscount: null,
    });
  };

  const ratingOptions = [
    { label: "5", value: 5 },
    { label: "≥4", value: 4 },
    { label: "≥3", value: 3 },
    { label: "≥2", value: 2 },
  ];

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      <View className="flex-1">
        <View
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            backgroundColor: "white",
            borderTopLeftRadius: 20,
            borderTopRightRadius: 20,
            maxHeight: "90%",
            paddingTop: 16,
          }}
        >
          {/* Header title*/}
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              paddingHorizontal: 16,
              paddingBottom: 16,
              borderBottomWidth: 1,
              borderBottomColor: "#f0f0f0",
            }}
          >
            <Text className="font-bold">Search & Filter</Text>
            <TouchableOpacity onPress={onClose}>
              <EvilIcons name="close" size={24} color="black" />
            </TouchableOpacity>
          </View>

          <ScrollView
            className="flex-1 py-5 px-4"
            showsVerticalScrollIndicator={false}
          >
            {/* Search Input */}
            <View style={{ marginBottom: 24 }}>
              <Text
                style={{ fontSize: 14, fontWeight: "600", marginBottom: 8 }}
              >
                Search by Name
              </Text>
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  backgroundColor: "#f5f5f5",
                  borderRadius: 8,
                  paddingHorizontal: 12,
                  paddingVertical: 8,
                }}
              >
                <EvilIcons name="search" size={18} color="#999" />
                <TextInput
                  placeholder="Search tools..."
                  placeholderTextColor="#999"
                  value={filters.searchQuery}
                  onChangeText={(text) =>
                    setFilters({ ...filters, searchQuery: text })
                  }
                  style={{ flex: 1, marginLeft: 8, fontSize: 14 }}
                />
              </View>
            </View>

            {/* Rating Filter */}
            <View style={{ marginBottom: 24 }}>
              <Text
                style={{ fontSize: 14, fontWeight: "600", marginBottom: 12 }}
              >
                Rating
              </Text>
              <View className="flex-row justify-between ">
                {ratingOptions.map((option) => (
                  <TouchableOpacity
                    key={option.value}
                    onPress={() =>
                      setFilters({
                        ...filters,
                        rating:
                          filters.rating === option.value ? null : option.value,
                      })
                    }
                    className="flex-row items-center px-3 py-2 gap-2"
                    style={{
                      backgroundColor:
                        filters.rating === option.value ? "#e3f2fd" : "#f5f5f5",
                      borderRadius: 8,
                      borderWidth: filters.rating === option.value ? 2 : 0,
                      borderColor:
                        filters.rating === option.value
                          ? "#2196f3"
                          : "transparent",
                    }}
                  >
                    <Text
                      style={{
                        marginLeft: 12,
                        fontSize: 14,
                        fontWeight:
                          filters.rating === option.value ? "600" : "400",
                      }}
                    >
                      {option.label}
                    </Text>
                    <FontAwesome
                      name="star"
                      size={20}
                      color={
                        filters.rating === option.value ? "#2196f3" : "#d9be26"
                      }
                    />
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Price ---------- */}
            <View style={{ marginBottom: 24 }}>
              <Text
                style={{ fontSize: 14, fontWeight: "600", marginBottom: 12 }}
              >
                Price
              </Text>
              <View className="flex-row gap-2">
                {[
                  { label: "Low to High", value: "low-to-high" },
                  { label: "High to Low", value: "high-to-low" },
                ].map((option) => (
                  <TouchableOpacity
                    key={option.value}
                    onPress={() =>
                      setFilters({
                        ...filters,
                        priceSort:
                          filters.priceSort === option.value
                            ? null
                            : (option.value as "low-to-high" | "high-to-low"),
                      })
                    }
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      paddingVertical: 10,
                      paddingHorizontal: 12,
                      backgroundColor:
                        filters.priceSort === option.value
                          ? "#e3f2fd"
                          : "#f5f5f5",
                      borderRadius: 8,
                      borderWidth: filters.priceSort === option.value ? 2 : 0,
                      borderColor:
                        filters.priceSort === option.value
                          ? "#2196f3"
                          : "transparent",
                    }}
                  >
                    <MaterialIcons
                      name={
                        filters.priceSort === option.value
                          ? "radio-button-checked"
                          : "radio-button-unchecked"
                      }
                      size={20}
                      color={
                        filters.priceSort === option.value ? "#2196f3" : "#999"
                      }
                    />
                    <Text
                      style={{
                        marginLeft: 12,
                        fontSize: 14,
                        fontWeight:
                          filters.priceSort === option.value ? "600" : "400",
                      }}
                    >
                      {option.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Discount Filter */}
            <View className="mb-8">
              <Text
                style={{ fontSize: 14, fontWeight: "600", marginBottom: 12 }}
              >
                Discount
              </Text>
              <View className="flex-row gap-3">
                {[
                  { label: "Has Discount", value: true },
                  { label: "No Discount", value: false },
                ].map((option) => (
                  <TouchableOpacity
                    key={String(option.value)}
                    onPress={() =>
                      setFilters({
                        ...filters,
                        hasDiscount:
                          filters.hasDiscount === option.value
                            ? null
                            : option.value,
                      })
                    }
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      paddingVertical: 10,
                      paddingHorizontal: 12,
                      backgroundColor:
                        filters.hasDiscount === option.value
                          ? "#e3f2fd"
                          : "#f5f5f5",
                      borderRadius: 8,
                      borderWidth: filters.hasDiscount === option.value ? 2 : 0,
                      borderColor:
                        filters.hasDiscount === option.value
                          ? "#2196f3"
                          : "transparent",
                    }}
                  >
                    <MaterialIcons
                      name={
                        filters.hasDiscount === option.value
                          ? "radio-button-checked"
                          : "radio-button-unchecked"
                      }
                      size={20}
                      color={
                        filters.hasDiscount === option.value
                          ? "#2196f3"
                          : "#999"
                      }
                    />
                    <Text
                      style={{
                        marginLeft: 12,
                        fontSize: 14,
                        fontWeight:
                          filters.hasDiscount === option.value ? "600" : "400",
                      }}
                    >
                      {option.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </ScrollView>

          {/* Footer Buttons */}
          <View
            style={{
              flexDirection: "row",
              gap: 12,
              paddingHorizontal: 16,
              paddingVertical: 16,
              borderTopWidth: 1,
              borderTopColor: "#f0f0f0",
            }}
          >
            <TouchableOpacity
              onPress={handleReset}
              style={{
                flex: 1,
                paddingVertical: 12,
                borderRadius: 8,
                borderWidth: 1,
                borderColor: "#2196f3",
                alignItems: "center",
              }}
            >
              <Text style={{ color: "#2196f3", fontWeight: "600" }}>Reset</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={handleApply}
              style={{
                flex: 1,
                paddingVertical: 12,
                borderRadius: 8,
                backgroundColor: "#2196f3",
                alignItems: "center",
              }}
            >
              <Text style={{ color: "white", fontWeight: "600" }}>Apply</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}
