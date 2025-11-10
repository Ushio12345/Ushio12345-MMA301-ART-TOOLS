import React, { useEffect } from "react";
import { View } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  FadeInUp,
} from "react-native-reanimated";
import { useRouter } from "expo-router";

const WelcomeScreen = () => {
  const router = useRouter();
  const rotation = useSharedValue(0);

  useEffect(() => {
    rotation.value = withRepeat(withTiming(360, { duration: 1000 }), -1, false);

    const timer = setTimeout(() => {
      router.push("/(tab1)/home");
    }, 2000);

    return () => clearTimeout(timer);
  }, [rotation, router]);

  const spinStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.value}deg` }],
  }));

  return (
    <View className="flex-1 bg-background-0 justify-center items-center px-5">
      <View className="justify-center items-center">
        <View
          style={{
            width: 180,
            height: 180,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          {/* Vòng tròn xoay */}
          <Animated.View
            style={[
              {
                width: 180,
                height: 180,
                borderWidth: 4,
                borderColor: "#3B82F6",
                borderTopColor: "transparent",
                borderRadius: 90,
                position: "absolute",
              },
              spinStyle,
            ]}
          />

          {/* Logo */}
          <Animated.Image
            source={require("@/assets/images/logo.png")}
            style={{
              width: 150,
              height: 150,
              borderRadius: 75,
            }}
            resizeMode="cover"
            entering={FadeInUp.delay(500).duration(1000)}
          />
        </View>
      </View>
    </View>
  );
};

export default WelcomeScreen;
