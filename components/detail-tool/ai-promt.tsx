import { useTool } from "@/context/tool-context";
import { Ionicons } from "@expo/vector-icons";
import React, { useMemo, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import Animated, { FadeIn } from "react-native-reanimated";
import Typoraphy from "../ui/typoraphy/Typoraphy";
import { ArtTool } from "@/constants/types/tool-type";

interface RelatedProduct {
  id: string;
  name: string;
  reason: string;
  image?: string;
  shortDescription?: string;
  useCase?: string;
  features?: string[];
  bestFor?: string;
}

type AiPromtProps = {
  data: ArtTool;
  handleNavigateToDetail: (id: string) => void;
};
const AiPromt = ({ data, handleNavigateToDetail }: AiPromtProps) => {
  const { tools } = useTool();
  const otherTools = useMemo(
    () => tools.filter((p) => p.id !== data.id),
    [tools, data.id]
  );

  const [relatedProducts, setRelatedProducts] = useState<RelatedProduct[]>([]);
  const [showRelated, setShowRelated] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleShowRelatedAI = async () => {
    setIsLoading(true);
    setError(null);

    if (otherTools.length === 0) {
      setError("No other products available to suggest. Browse our catalog!");
      setIsLoading(false);
      return;
    }

    try {
      const prompt = `
You are an expert art product recommendation assistant.
The user is currently viewing an art tool:
- Name: "${data.artName}"
- Brand: ${data.brand}
- Price: $${data.price}
- Surface type: ${data.glassSurface ? "glass" : "fabric/paper"}
- Description: "${data.description.slice(0, 250)}"

Other available products:
${otherTools
  .map(
    (p) =>
      `- ${p.artName} (id: ${p.id}, brand: ${p.brand}, price: $${
        p.price
      }, surface: ${p.glassSurface ? "glass" : "fabric/paper"}, image: ${
        p.image
      }, desc: ${p.description.slice(0, 100)})`
  )
  .join("\n")}

Task:
Recommend up to **3 related products** from the list above based on:
- same or similar brand,
- price range within ±30% of $${data.price},
- or compatible surface type.

For each recommended product, return:
- **id** (must match one from the list)
- **name**
- **brand**
- **image** (URL of product)
- **reason** (1–2 sentences on why it is related)
- **useCase** (how or when the product is used)
- **shortDescription** (a concise, engaging summary under 40 words)

Return the response in **valid JSON format**, like:
[
  {
    "id": "2",
    "name": "Worldwide Neon Dimensional Fabric Paint Assortment",
    "brand": "Color Splash",
    "image": "https://example.com/image.jpg",
    "reason": "Same brand and suitable for fabric art, making it a good companion product.",
    "useCase": "Ideal for decorating t-shirts, tote bags, and canvas projects.",
    "shortDescription": "Bright fabric paint set offering smooth texture and strong adhesion."
  }
]
If no product meets these criteria, return an empty JSON array [].
`;

      console.log("API prompt:", prompt);

      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${process.env.EXPO_PUBLIC_GEMINI_KEY}
`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
          }),
        }
      );

      const result = await response.json();

      const text = result.candidates?.[0]?.content?.parts?.[0]?.text || "[]";
      if (!text) {
        setError(
          "No suggestions received from the API. Please try again later."
        );
        setIsLoading(false);
        return;
      }

      const cleanText = text.replace(/```json|```/g, "").trim();
      console.log("API response text:", cleanText);

      let suggestions: RelatedProduct[] = [];
      try {
        suggestions = JSON.parse(cleanText);
        if (
          !Array.isArray(suggestions) ||
          suggestions.some((item) => !item.id || !item.name || !item.reason)
        ) {
          throw new Error("Invalid suggestion format");
        }
      } catch (parseError) {
        console.error("JSON parse error:", parseError);
        setError("Failed to process product suggestions. Please try again.");
        setIsLoading(false);
        return;
      }

      if (suggestions.length > 3) {
        suggestions = suggestions.slice(0, 3);
      }

      if (suggestions.length === 0) {
        const fallbackSuggestions = otherTools
          .filter(
            (p) =>
              p.brand === data.brand ||
              Math.abs(p.price - data.price) <= data.price * 0.3
          )
          .slice(0, 3)
          .map((p) => ({
            id: p.id,
            name: p.artName,
            reason:
              p.brand === data.brand
                ? `Shares the same brand (${p.brand}) as the viewed product.`
                : `Similar price ($${p.price}) fits your budget.`,
          }));

        if (fallbackSuggestions.length === 0) {
          setError(
            "No related products found. Explore other items in our catalog!"
          );
          setIsLoading(false);
          return;
        }

        suggestions = fallbackSuggestions;
      }

      setRelatedProducts(suggestions);
      setShowRelated(true);
    } catch (err) {
      console.error("AI suggestion error:", err);
      setError("Failed to load related products. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View>
      {/* Suggest Button */}
      <Pressable
        onPress={handleShowRelatedAI}
        disabled={isLoading}
        className={`bg-primary-500 py-3 px-4 rounded-lg mt-4 ${
          isLoading ? "opacity-50" : ""
        }`}
      >
        <Typoraphy
          variant="body"
          className="text-white text-center font-semibold"
        >
          {isLoading ? "Loading..." : "Suggest Related Products"}
        </Typoraphy>
      </Pressable>

      {/* Loading Indicator */}
      {/* {isLoading && (
        <View className="mt-4 flex-row justify-center items-center w-full h-28">
          <ActivityIndicator
            size="large"
            color="#3B82F6
"
          />
        </View>
      )} */}

      {/* Error Message */}
      {error && !isLoading && (
        <Animated.View
          entering={FadeIn}
          className="mt-4 bg-red-50 p-4 rounded-lg flex-row items-center"
        >
          <Ionicons name="alert-circle-outline" size={20} color="#ef4444" />
          <Typoraphy variant="body" className="text-red-500 ml-2 flex-1">
            {error}
          </Typoraphy>
        </Animated.View>
      )}

      {/* Related Products */}

      {showRelated && (
        <View className="mt-6 bg-background-100 p-4 rounded-lg">
          <Typoraphy
            variant="title"
            className="mb-3 text-lg font-semibold text-primary-900"
          >
            Related Products
          </Typoraphy>

          {isLoading ? (
            <View className="py-20 flex-col justify-center items-center bg-white">
              <ActivityIndicator
                size="large"
                color="#3B82F6
"
              />
              <Text className="text-center text-primary-500">
                Loading suggestions...
              </Text>
            </View>
          ) : error ? (
            <Text className="text-center text-red-500">{error}</Text>
          ) : relatedProducts.length > 0 ? (
            <FlatList
              data={relatedProducts}
              keyExtractor={(item, index) =>
                item.id?.toString() || index.toString()
              }
              renderItem={({ item }) => (
                <View className="flex-row bg-background-0 mb-3 rounded-xl shadow-sm p-3">
                  <Image
                    source={{ uri: item.image }}
                    style={{
                      width: 90,
                      height: 90,
                      borderRadius: 12,
                      backgroundColor: "#e5e5e5",
                    }}
                    resizeMode="cover"
                  />
                  <View className="flex-1 ml-3 justify-center">
                    <Text className="text-lg font-semibold text-primary-900 mb-1">
                      {item.name}
                    </Text>
                    <Text className="text-sm text-gray-600 mb-1 italic">
                      {item.shortDescription}
                    </Text>
                    <Text className="text-sm text-gray-700 mb-1">
                      💡 {item.reason}
                    </Text>
                    <Text className="text-sm text-secondary-700">
                      🎨 Use: {item.useCase}
                    </Text>
                  </View>
                </View>
              )}
            />
          ) : (
            <Text className="text-center text-gray-500">
              No related products found.
            </Text>
          )}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({});

export default AiPromt;
