import React from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { Card } from "../ui/card";
import { VStack } from "../ui/vstack";
import { Heading } from "../ui/heading";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { ArtTool } from "@/constants/types/tool-type";
import { useRouter } from "expo-router";
import { Checkbox, CheckboxIndicator, CheckboxIcon } from "../ui/checkbox";
import { CheckIcon } from "lucide-react-native";
import { useFavoriteTool } from "@/context/favorite-context";

type ToolItemProps = {
  tool: ArtTool;
  isFavo?: boolean;
  onSelected?: (tool: ArtTool) => void;
};

const ToolItem = ({ tool, isFavo, onSelected }: ToolItemProps) => {
  const isDiscount = tool.limitedTimeDeal > 0;
  const discountPrice = tool.price * (1 - tool.limitedTimeDeal);
  const router = useRouter();
  const { selectedItems } = useFavoriteTool();
  const isSelected = selectedItems.some((item) => item.id === tool.id);

  return (
    <Pressable
      onPress={() => {
        if (isFavo) onSelected?.(tool);
        else router.push(`/detail/${tool.id}`);
      }}
    >
      <Card className="rounded-lg h-[320px] overflow-hidden relative ">
        <Image
          source={{ uri: tool.image }}
          style={{
            height: "50%",
            width: "100%",
            borderRadius: 8,
            marginBottom: 24,
          }}
          resizeMode="contain"
          alt={tool.artName}
        />

        {isDiscount && (
          <View style={styles.discountBadge}>
            <Text style={styles.discountText}>
              -{tool.limitedTimeDeal * 100}%
            </Text>
          </View>
        )}
        {tool.glassSurface && (
          <View style={styles.glassBadge} className="bg-tertiary-500/20 ">
            <MaterialCommunityIcons
              name="shield-star-outline"
              size={14}
              color="#d9a326"
            />
            <Text style={styles.glassText} className="">
              Glass
            </Text>
          </View>
        )}

        <VStack className="mb-6">
          <Text className="text-sm font-normal mb-2 text-typography-700">
            {tool.brand}
          </Text>
          <Heading
            size="sm"
            className="mb-4"
            numberOfLines={2}
            ellipsizeMode="tail"
          >
            {tool.artName}
          </Heading>

          <View className="flex-row justify-between items-center">
            <View style={styles.priceRow} className="flex-row justify-start">
              <Text className="text-tertiary-500 font-semibold text-2xl text-start flex-row justify-start">
                {tool.limitedTimeDeal > 0
                  ? `$${discountPrice.toFixed(2)}`
                  : `$${tool.price}`}
              </Text>
              {tool.limitedTimeDeal > 0 && (
                <Text className="text-typography-500 font-semibold text-sm line-through">
                  ${tool.price.toFixed(2)}
                </Text>
              )}
            </View>

            {isFavo && (
              <Checkbox
                isChecked={isSelected}
                onChange={() => onSelected?.(tool)}
                size="md"
              >
                <CheckboxIndicator>
                  <CheckboxIcon as={CheckIcon} />
                </CheckboxIndicator>
              </Checkbox>
            )}
          </View>
        </VStack>
      </Card>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  priceRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 8,
  },
  discountBadge: {
    position: "absolute",
    top: 10,
    right: 10,
    backgroundColor: "#AD343E",
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 8,
    zIndex: 10,
  },
  discountText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 12,
  },
  glassBadge: {
    position: "absolute",
    top: 10,
    left: 10,

    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 8,
    zIndex: 10,
  },
  glassText: {
    fontSize: 12,
    color: "#d9a326",
    fontWeight: "600",
    marginLeft: 4,
  },
});

export default ToolItem;
