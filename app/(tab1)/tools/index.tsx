import ToolItem from "@/components/home/tool-item";
import FilterDrawer, { FilterState } from "@/components/tools/filter-drawer";

import ToolScreenHeader from "@/components/tools/header";
import { useTool } from "@/context/tool-context";
import { PaintbrushVertical } from "lucide-react-native";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { FlatList } from "react-native-gesture-handler";
import { SafeAreaView } from "react-native-safe-area-context";
import { ArtTool } from "@/constants/types/tool-type";
import Typoraphy from "@/components/ui/typoraphy/Typoraphy";

const ToolScreen = () => {
  const { tools, brands, loading } = useTool();
  const [showDrawer, setShowDrawer] = useState(false);

  const { minPrice, maxPrice } = useMemo(() => {
    if (tools.length === 0) {
      return { minPrice: 0, maxPrice: 10000 };
    }
    const prices = tools.map((t) => t.price);
    return {
      minPrice: Math.min(...prices),
      maxPrice: Math.max(...prices),
    };
  }, [tools]);

  // search and price
  const [priceAsc, setPriceAsc] = useState(true);
  const [searchText, setSearchText] = useState("");
  const [filterTools, setFilterTools] = useState<ArtTool[]>([]);

  const [filters, setFilters] = useState({
    rating: null as number | null,
    priceRange: [minPrice, maxPrice],
    brand: null,
    hasDiscount: null as boolean | null,
    glass: null,
  });

  console.log("ft", filters);
  if (loading) {
    return <View className="flex-1 "></View>;
  }

  const handleFilter = useCallback(() => {
    let filtered = [...tools];

    // name
    if (searchText.trim()) {
      filtered = filtered.filter((t) =>
        t.artName.toLowerCase().includes(searchText.toLowerCase())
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

    //brand
    if (filters.brand !== null) {
      filtered = filtered.filter((p) => p.brand === filters.brand);
    }

    // dis
    if (filters.hasDiscount !== null) {
      filtered = filtered.filter(
        (p) => p.limitedTimeDeal > 0 === filters.hasDiscount
      );
    }

    if (filters.glass !== null) {
      filtered = filtered.filter((p) => p.glassSurface === filters.glass);
    }

    //price
    if (filters.priceRange) {
      filtered = filtered.filter(
        (tool) =>
          tool.price >= filters.priceRange[0] &&
          tool.price <= filters.priceRange[1]
      );
    }

    //price sort
    filtered.sort((a, b) => (priceAsc ? a.price - b.price : b.price - a.price));

    setFilterTools(filtered);
  }, [
    tools,
    searchText,
    priceAsc,
    filters.rating,
    filters.brand,
    filters.hasDiscount,
    filters.glass,
  ]);

  useEffect(() => {
    handleFilter();
  }, [
    tools,
    searchText,
    priceAsc,
    filters.rating,
    filters.brand,
    filters.hasDiscount,
    filters.glass,
  ]);
  return (
    <SafeAreaView className="flex-1 pb-[70px]">
      <ToolScreenHeader
        onOpenFilter={() => setShowDrawer(true)}
        setSearchText={setSearchText}
        setPriceAsc={setPriceAsc}
        priceAsc={priceAsc}
        searchText={searchText}
      />

      <View className="py-4 ">
        <Text className="border-b-2 border-b-typography-100 pb-4 mx-3">
          {filterTools.length} tools
        </Text>

        <FlatList
          data={filterTools}
          numColumns={2}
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
              <PaintbrushVertical size={50} />
              <Typoraphy>
                {searchText ? "No tools found" : "Nothing's here"}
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
          //   ListHeaderComponent={
          //     <>

          //       {/* Category list */}
          //       <Section>
          //         <ListCategory
          //           onBrandSelect={handleBrandSelect}
          //           selectedBrand={selectedBrand}
          //           brands={brands}
          //         />
          //       </Section>
          //     </>
          //   }
          contentContainerStyle={{ paddingBottom: 50 }}
        />
      </View>

      <FilterDrawer
        showDrawer={showDrawer}
        setShowDrawer={setShowDrawer}
        availableBrands={brands}
        minPrice={minPrice}
        maxPrice={maxPrice}
        onApplyFilters={(newFilters: any) => setFilters(newFilters)}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({});

export default ToolScreen;
