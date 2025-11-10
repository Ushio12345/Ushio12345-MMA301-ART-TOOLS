import { favoriteService } from "@/api/favorite-services";

import { ArtTool } from "@/constants/types/tool-type";
import { useFocusEffect } from "expo-router";
import React, { useCallback, useEffect, useState } from "react";
import {
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import {
  Select,
  SelectTrigger,
  SelectInput,
  SelectIcon,
  SelectPortal,
  SelectBackdrop,
  SelectContent,
  SelectDragIndicator,
  SelectDragIndicatorWrapper,
  SelectItem,
} from "@/components/ui/select";
import { ChevronDownIcon, ScanHeart, Trash, X } from "lucide-react-native";
import { useTool } from "@/context/tool-context";
import { useFavoriteTool } from "@/context/favorite-context";

import {
  Actionsheet,
  ActionsheetContent,
  ActionsheetDragIndicator,
  ActionsheetDragIndicatorWrapper,
} from "@/components/ui/actionsheet";
import { Swipeable } from "react-native-gesture-handler";
import ToolItem from "@/components/home/tool-item";
import Typoraphy from "@/components/ui/typoraphy/Typoraphy";

const FavoriteScreen = () => {
  const [selected, setSelected] = useState("all");
  const { brands } = useTool();
  const [selectBrands, setSelectedBrand] = useState("");
  const [filterTools, setFilterTools] = useState<ArtTool[]>(() => []);
  const { deleteFavorite, deleteManyFavorite } = useFavoriteTool();
  const {
    favoriteTools,
    isEditMode,
    setSelectedItems,
    selectedItems,
    setIsEditMode,
  } = useFavoriteTool();

  useFocusEffect(
    useCallback(() => {
      setIsEditMode(false);
      setSelectedItems([]);
    }, [])
  );
  useEffect(() => {
    if (!isEditMode) {
      setSelectedItems([]);
    }
  }, [isEditMode]);

  // console.log("select", selected);
  const handleSelect = (value: string) => {
    setSelected(value);
  };
  const handleToggleSelect = (item: ArtTool) => {
    if (selectedItems.find((i) => i.id === item.id)) {
      setSelectedItems((prev: ArtTool[]) =>
        prev.filter((t) => t.id !== item.id)
      );
    } else {
      setSelectedItems((prev) => [...prev, item]);
    }
  };

  console.log("favorite tool", favoriteTools);

  const handleFilter = () => {
    let filter: ArtTool[] = favoriteTools;

    if (selected === "all") {
      filter = favoriteTools;
    } else if (selected === "surface") {
      filter = favoriteTools.filter((t) => t.glassSurface);
    } else if (selected === "sale") {
      filter = favoriteTools.filter((t) => t.limitedTimeDeal > 0);
    }

    if (selectBrands) {
      filter = filter.filter((t) => t.brand === selectBrands);
    }
    return filter;
  };
  useFocusEffect(
    useCallback(() => {
      const filtered = handleFilter();
      setFilterTools(filtered);
    }, [selected, selectBrands, favoriteTools])
  );

  console.log(selectedItems);

  return (
    <View style={{ flex: 1 }}>
      <FlatList
        numColumns={2}
        data={filterTools}
        keyExtractor={(item, index) => `${item.id}-${index}`}
        ListEmptyComponent={() => (
          <View
            style={{
              flex: 1,
              justifyContent: "center",
              alignItems: "center",
              padding: 50,
              gap: 20,
            }}
          >
            <ScanHeart size={50} />
            <Typoraphy>Nothing's here</Typoraphy>
          </View>
        )}
        renderItem={({ item }) => (
          <View
            style={{
              width: "47%",
              margin: 5,
            }}
          >
            <ToolItem
              tool={item}
              isFavo={isEditMode}
              onSelected={handleToggleSelect}
            />
          </View>
        )}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View>
            <View
              style={{
                flexDirection: "row",
                backgroundColor: "#fff",
                padding: 8,
                alignItems: "center",
                justifyContent: "space-evenly",
              }}
            >
              <Pressable
                style={[
                  styles.cateBtn,
                  selected === "all" ? styles.cateActive : {},
                  { flex: 1, marginHorizontal: 4 },
                ]}
                className="bg-background-100 rounded-md"
                onPress={() => handleSelect("all")}
              >
                <Text style={{ textAlign: "center" }}>All</Text>
              </Pressable>

              <Pressable
                style={[
                  styles.cateBtn,
                  selected === "surface" ? styles.cateActive : {},
                  { flex: 1, marginHorizontal: 4 },
                ]}
                className="bg-background-100 rounded-md "
                onPress={() => handleSelect("surface")}
              >
                <Text style={{ textAlign: "center" }}>Glass</Text>
              </Pressable>

              <Pressable
                style={[
                  styles.cateBtn,
                  selected === "sale" ? styles.cateActive : {},
                  { flex: 1, marginHorizontal: 4 },
                ]}
                className="bg-background-100 rounded-md"
                onPress={() => handleSelect("sale")}
              >
                <Text style={{ textAlign: "center" }}>Sale</Text>
              </Pressable>

              <Select
                onValueChange={(value) => setSelectedBrand(value)}
                value={selectBrands}
              >
                <SelectTrigger
                  variant="outline"
                  size="md"
                  style={[styles.cateBtn, { flex: 1, marginHorizontal: 4 }]}
                  className="bg-background-100"
                >
                  <SelectInput placeholder="Brand" />
                  <SelectIcon className="mr-3" as={ChevronDownIcon} />
                </SelectTrigger>
                <SelectPortal>
                  <SelectBackdrop />
                  <SelectContent style={styles.selectItem}>
                    <SelectDragIndicatorWrapper>
                      <SelectDragIndicator />
                    </SelectDragIndicatorWrapper>

                    {brands.length > 0 &&
                      ["All brand", ...brands].map((b) => (
                        <SelectItem
                          label={b}
                          value={b === "All brand" ? null : b}
                          key={b}
                        />
                      ))}

                    {/* <SelectItem label="Glass surface" value="1" />
                  <SelectItem label="Non glass surface" value="web" /> */}
                  </SelectContent>
                </SelectPortal>
              </Select>
            </View>
          </View>
        }
      />

      {/* bottom sheet */}
      <Actionsheet
        isOpen={isEditMode}
        onClose={() => {
          setIsEditMode(false);
          setSelectedItems([]);
        }}
      >
        {/* <ActionsheetBackdrop /> */}
        <ActionsheetContent>
          <ActionsheetDragIndicatorWrapper>
            <ActionsheetDragIndicator />
          </ActionsheetDragIndicatorWrapper>
          <View className="w-full justify-between flex-row">
            <View className="flex-row items-center justify-between w-full mb-2 px-1">
              <Pressable
                onPress={() => {
                  // Nếu chưa chọn hết -> chọn tất cả
                  if (selectedItems.length < favoriteTools.length) {
                    setSelectedItems(favoriteTools);
                  } else {
                    // Nếu đã chọn hết -> bỏ chọn tất cả
                    setSelectedItems([]);
                  }
                }}
                className="flex-row items-center gap-2"
              >
                <View className="flex-row items-center gap-2 justify-between ">
                  <View
                    style={{
                      width: 20,
                      height: 20,
                      borderRadius: 4,
                      borderWidth: 2,
                      borderColor: "#3B82F6",
                      backgroundColor:
                        selectedItems.length === favoriteTools.length
                          ? "#3B82F6"
                          : "transparent",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {selectedItems.length === favoriteTools.length && (
                      <Text style={{ color: "white", fontSize: 14 }}>✓</Text>
                    )}
                  </View>
                  <Text style={{ fontSize: 14, color: "#666" }}>
                    {selectedItems.length}/{favoriteTools.length} selected
                  </Text>
                </View>
              </Pressable>
              <Pressable
                className="py-2 px-1 border-2 border-error-500 rounded-lg"
                onPress={() =>
                  deleteManyFavorite(selectedItems.map((item) => item.id))
                }
              >
                <Text className="text-error-500"> Delete Favorite</Text>
              </Pressable>
            </View>
          </View>
          {selectedItems.length > 0 &&
            isEditMode &&
            selectedItems.map((item) => (
              <View className="w-full h-20">
                <Swipeable
                  key={item.id}
                  overshootRight={false}
                  renderRightActions={() => (
                    <View className="h-20 flex items-center justify-center">
                      <Pressable
                        onPress={() => {
                          setSelectedItems((prev) =>
                            prev.filter((i) => i.id !== item.id)
                          );
                          deleteFavorite(item.id);
                        }}
                      >
                        <Trash color="red" size={28} />
                      </Pressable>
                    </View>
                  )}
                >
                  <View
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      backgroundColor: "#f8f8f8",
                      padding: 12,
                      borderRadius: 8,
                      marginHorizontal: 10,
                      marginVertical: 4,
                    }}
                  >
                    <Image
                      source={{ uri: item.image }}
                      style={{
                        width: 40,
                        height: 40,
                        borderRadius: 8,
                        marginRight: 12,
                      }}
                    />
                    <Text style={{ fontSize: 12 }}>
                      {item.artName.length > 30
                        ? item.artName.slice(0, 30) + "..."
                        : item.artName}
                    </Text>
                  </View>
                </Swipeable>
              </View>
            ))}
        </ActionsheetContent>
      </Actionsheet>
    </View>
  );
};

const styles = StyleSheet.create({
  cateBtn: {
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  cateActive: {
    borderWidth: 2,
    borderColor: "#3B82F6",
  },
  selectItem: {
    backgroundColor: "#e0e2e5",
  },
});

export default FavoriteScreen;
