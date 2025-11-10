"use client";

import { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { Button, ButtonText } from "@/components/ui/button";
import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { HStack } from "@/components/ui/hstack";
import { Divider } from "@/components/ui/divider";
import { Pressable, TextInput } from "react-native";
import {
  Slider,
  SliderFilledTrack,
  SliderThumb,
  SliderTrack,
} from "@/components/ui/slider";
import {
  Drawer,
  DrawerBackdrop,
  DrawerBody,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
} from "../ui/drawer";

export type FilterState = {
  rating: number | null;
  priceRange: [number, number];
  brand: string | null;
  hasDiscount: boolean | null;
  glass: boolean | null;
};

type FilterDrawerProps = {
  showDrawer: boolean;
  setShowDrawer: (value: boolean) => void;
  onApplyFilters?: (filters: FilterState) => void;
  availableBrands: string[];
  minPrice: number;
  maxPrice: number;
};

function FilterDrawer({
  showDrawer,
  setShowDrawer,
  onApplyFilters,
  availableBrands,
  minPrice,
  maxPrice,
}: FilterDrawerProps) {
  const [rating, setRating] = useState<number | null>(null);
  const [priceRange, setPriceRange] = useState<[number, number]>([
    minPrice,
    maxPrice,
  ]);
  const [minInput, setMinInput] = useState(minPrice.toString());
  const [maxInput, setMaxInput] = useState(maxPrice.toString());
  const [brand, setBrand] = useState<string | null>(null);
  const [hasDiscount, setHasDiscount] = useState<boolean | null>(null);
  const [glass, setGlass] = useState<boolean | null>(null);

  const handleApply = () => {
    onApplyFilters?.({ rating, priceRange, brand, hasDiscount, glass });
    setShowDrawer(false);
  };
  const handleMinPriceChange = (value: string) => {
    setMinInput(value);
    const numValue = Number.parseInt(value) || minPrice;
    const validValue = Math.max(minPrice, Math.min(numValue, priceRange[1]));
    setPriceRange([validValue, priceRange[1]]);
  };

  const handleMaxPriceChange = (value: string) => {
    setMaxInput(value);
    const numValue = Number.parseInt(value) || maxPrice;
    const validValue = Math.min(maxPrice, Math.max(numValue, priceRange[0]));
    setPriceRange([priceRange[0], validValue]);
  };

  const handleReset = () => {
    setRating(null);
    setPriceRange([minPrice, maxPrice]);
    setMinInput(minPrice.toString());
    setMaxInput(maxPrice.toString());
    setBrand(null);
    setHasDiscount(null);
    setGlass(null);
  };

  const renderPressable = (
    label: string,
    isSelected: boolean,
    onPress: () => void
  ) => (
    <Pressable
      onPress={onPress}
      style={{
        paddingVertical: 6,
        paddingHorizontal: 12,
        borderRadius: 8,
        backgroundColor: isSelected ? "#3B82F6" : "#E5E7EB",
      }}
    >
      <Text key={label} style={{ color: isSelected ? "#FFFFFF" : "#111827" }}>
        {label}
      </Text>
    </Pressable>
  );

  return (
    <SafeAreaView style={{ flex: 1, paddingVertical: 40 }}>
      <Drawer isOpen={showDrawer} onClose={() => setShowDrawer(false)}>
        <DrawerBackdrop />
        <DrawerContent className="px-4 w-[70%] md:w-[400px] py-[80px]">
          <DrawerHeader className="flex-row justify-between items-center">
            <Heading size="md">FILTERS</Heading>
            <Button variant="link" size="xs" onPress={handleReset}>
              <ButtonText>Clear All</ButtonText>
            </Button>
          </DrawerHeader>

          <DrawerBody className="gap-4 mt-0 mb-0">
            {/* Rating Filter */}
            <VStack className="pl-2 py-3">
              <Text className="font-semibold" size="sm">
                Rating
              </Text>
              <Divider className="my-1" />
              <HStack className="flex-wrap gap-2 mt-3">
                {[5, 4, 3, 2, 1].map((r) =>
                  renderPressable(
                    r === 5 ? "=5 ⭐" : `≥${r} ⭐`,
                    rating === r,
                    () => setRating(r === rating ? null : r)
                  )
                )}
              </HStack>
            </VStack>

            {/* Price Range Filter */}
            <VStack className="pl-2 py-3">
              <Text className="font-semibold" size="sm">
                Price Range
              </Text>
              <Divider className="my-1" />

              <HStack className="gap-3 mt-3 ml-1">
                <VStack className="flex-1">
                  <Text size="xs" className="mb-1">
                    Min Price
                  </Text>
                  <TextInput
                    value={minInput}
                    onChangeText={handleMinPriceChange}
                    placeholder={minPrice.toString()}
                    keyboardType="numeric"
                    style={{
                      borderWidth: 1,
                      borderColor: "#E5E7EB",
                      borderRadius: 6,
                      paddingHorizontal: 8,
                      paddingVertical: 6,
                      fontSize: 14,
                    }}
                  />
                </VStack>
                <VStack className="flex-1">
                  <Text size="xs" className="mb-1">
                    Max Price
                  </Text>
                  <TextInput
                    value={maxInput}
                    onChangeText={handleMaxPriceChange}
                    placeholder={maxPrice.toString()}
                    keyboardType="numeric"
                    style={{
                      borderWidth: 1,
                      borderColor: "#E5E7EB",
                      borderRadius: 6,
                      paddingHorizontal: 8,
                      paddingVertical: 6,
                      fontSize: 14,
                    }}
                  />
                </VStack>
              </HStack>

              <VStack className="pt-6 pr-4 ml-1">
                <Slider
                  value={priceRange[1]}
                  onChange={(value) => {
                    setPriceRange([priceRange[0], value]);
                    setMaxInput(value.toString());
                  }}
                  size="sm"
                  orientation="horizontal"
                  minValue={minPrice}
                  maxValue={maxPrice}
                >
                  <SliderTrack>
                    <SliderFilledTrack />
                  </SliderTrack>
                  <SliderThumb />
                </Slider>
              </VStack>
              <HStack className="justify-between pt-2">
                <Text size="sm">${priceRange[0]}</Text>
                <Text size="sm">${priceRange[1]}</Text>
              </HStack>
            </VStack>
            {/* Brand Filter */}
            <VStack className="pl-2 py-3">
              <Text className="font-semibold" size="sm">
                Brand
              </Text>
              <Divider className="my-1" />
              <HStack className="flex-wrap gap-2 mt-3">
                {["All brand", ...availableBrands].map((b) =>
                  renderPressable(
                    b,
                    brand === (b === "All brand" ? null : b),
                    () => setBrand(b === "All brand" ? null : b)
                  )
                )}
              </HStack>
            </VStack>

            {/* Discount Filter */}
            <VStack className="pl-2 py-3">
              <Text className="font-semibold" size="sm">
                Discount
              </Text>
              <Divider className="my-1" />
              <HStack className="flex-wrap gap-2 mt-3">
                {renderPressable("No Discount", hasDiscount === false, () =>
                  setHasDiscount(hasDiscount === false ? null : false)
                )}
                {renderPressable("Has Discount", hasDiscount === true, () =>
                  setHasDiscount(hasDiscount === true ? null : true)
                )}
              </HStack>
            </VStack>

            {/* Glass Filter */}
            <VStack className="pl-2 py-3">
              <Text className="font-semibold" size="sm">
                Glass Type
              </Text>
              <Divider className="my-1" />
              <HStack className="flex-wrap gap-2 mt-3">
                {renderPressable("No glass surface", glass === false, () =>
                  setGlass(glass === false ? null : false)
                )}
                {renderPressable("Glass surface", glass === true, () =>
                  setGlass(glass === true ? null : true)
                )}
              </HStack>
            </VStack>
          </DrawerBody>

          <DrawerFooter className="gap-2">
            <Button
              variant="outline"
              onPress={() => {
                handleReset();
                setShowDrawer(false);
              }}
            >
              <ButtonText>Reset and Close</ButtonText>
            </Button>
            <Button onPress={handleApply}>
              <ButtonText>Apply Filters</ButtonText>
            </Button>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    </SafeAreaView>
  );
}

export default FilterDrawer;
