"use client";

import { useState, useEffect } from "react";
import { View, Text, FlatList, ActivityIndicator } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Logo from "@/components/logo/logo";
import { Button } from "@/components/ui/button";
import EvilIcons from "@expo/vector-icons/EvilIcons";
import Banner from "@/components/home/banner";
import Typoraphy from "@/components/ui/typoraphy/Typoraphy";
import ListCategory from "@/components/home/list-category";
import type { ArtTool } from "@/constants/types/tool-type";
import Section from "@/components/common/section";
import { useTool } from "@/context/tool-context";
import ToolItem from "@/components/home/tool-item";
import { PaintbrushVertical } from "lucide-react-native";
import SearchDrawer, {
  type FilterState,
} from "@/components/home/search-drawer";

export default function HomeScreen() {
  const { tools, brands, loading } = useTool();

  const [filteredProducts, setFilteredProducts] = useState<ArtTool[]>([]);
  const [selectedBrand, setSelectedBrand] = useState("All");
  const [showSearchDrawer, setShowSearchDrawer] = useState(false);
  const [filters, setFilters] = useState<FilterState>({
    searchQuery: "",
    rating: null,
    priceSort: null,
    hasDiscount: null,
  });

  useEffect(() => {
    let filtered = tools;

    // Apply brand filter
    if (selectedBrand !== "All") {
      filtered = filtered.filter((p) => p.brand === selectedBrand);
    }

    if (filters.searchQuery.trim()) {
      filtered = filtered.filter(
        (p) =>
          p.artName
            ?.toLowerCase()
            .includes(filters.searchQuery.toLowerCase()) ||
          p.brand?.toLowerCase().includes(filters.searchQuery.toLowerCase())
      );
    }

    if (filters.rating !== null) {
      filtered = filtered.filter((p) => {
        if (!p.feedbacks || p.feedbacks.length === 0) return false;
        const avgRating =
          p.feedbacks.reduce((sum, r) => sum + r.rating, 0) /
          p.feedbacks.length;
        return avgRating >= filters.rating!;
      });
    }

    if (filters.priceSort === "low-to-high") {
      filtered = [...filtered].sort((a, b) => a.price - b.price);
    } else if (filters.priceSort === "high-to-low") {
      filtered = [...filtered].sort((a, b) => b.price - a.price);
    }

    if (filters.hasDiscount !== null) {
      filtered = filtered.filter(
        (p) => p.limitedTimeDeal > 0 === filters.hasDiscount
      );
    }

    setFilteredProducts(filtered);
  }, [selectedBrand, tools, filters]);

  const handleBrandSelect = (brand: string) => setSelectedBrand(brand);

  const handleApplyFilters = (newFilters: FilterState) => {
    setFilters(newFilters);
  };

  if (loading) {
    return (
      <SafeAreaView
        style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
      >
        <ActivityIndicator size="large" color="#2196f3" />
        <Text>Loading...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1 }}>
      {/* Header */}
      <View className="p-2 flex-row justify-between items-center border-b-2 border-background-100 ">
        <Logo width={40} height={40} />
        <View className="flex-row items-center">
          <Button action="default" onPress={() => setShowSearchDrawer(true)}>
            <EvilIcons name="search" size={20} color="black" />
          </Button>
        </View>
      </View>

      <FlatList
        data={filteredProducts}
        numColumns={2}
        keyExtractor={(item) => item.id.toString()}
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
            <PaintbrushVertical size={50} />
            <Typoraphy>
              {filters.searchQuery || selectedBrand !== "All"
                ? "No tools found"
                : "Nothing's here"}
            </Typoraphy>
          </View>
        )}
        renderItem={({ item }) => (
          <View
            style={{
              width: "47%",
              margin: 5,
            }}
          >
            <ToolItem tool={item} />
          </View>
        )}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <>
            {/* Banner */}
            <Banner />

            {/* Title */}
            <Section>
              <Typoraphy variant="title" className="text-center">
                Find Inspiration. Save Tools. Create Every Day.
              </Typoraphy>
            </Section>

            {/* Category list */}
            <Section>
              <ListCategory
                onBrandSelect={handleBrandSelect}
                selectedBrand={selectedBrand}
                brands={brands}
              />
            </Section>
          </>
        }
        contentContainerStyle={{ paddingBottom: 50 }}
      />

      <SearchDrawer
        visible={showSearchDrawer}
        onClose={() => setShowSearchDrawer(false)}
        onApplyFilters={handleApplyFilters}
      />
    </SafeAreaView>
  );
}
