import { useFavoriteTool } from "@/context/favorite-context";
import { Stack } from "expo-router";
import { Pressable, Text } from "react-native";

export default function FavoriteLayout() {
  const { setIsEditMode, isEditMode } = useFavoriteTool();

  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          title: "My favorite tool",
          headerRight: () => (
            <Pressable onPress={() => setIsEditMode((pre) => !pre)}>
              {!isEditMode ? (
                <Text className="text-primary-500 ">Edit</Text>
              ) : (
                <Text className="text-error-500 ">Close</Text>
              )}
            </Pressable>
          ),
        }}
      />
    </Stack>
  );
}
