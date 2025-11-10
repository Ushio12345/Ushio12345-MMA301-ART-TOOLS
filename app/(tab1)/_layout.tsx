import FontAwesome from "@expo/vector-icons/FontAwesome";
import { Tabs } from "expo-router";
import { Animated, View } from "react-native";
import { useRef, useEffect } from "react";
import { BrushCleaning } from "lucide-react-native";
import Entypo from "@expo/vector-icons/Entypo";
function AnimatedIcon({ name, colorActive, colorInactive, focused }: any) {
  const scale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.spring(scale, {
      toValue: focused ? 1.3 : 1,
      useNativeDriver: true,
      friction: 4,
      tension: 150,
    }).start();
  }, [focused]);

  return (
    <Animated.View style={{ transform: [{ scale }] }}>
      <FontAwesome
        name={name}
        size={24}
        color={focused ? colorActive : colorInactive}
      />
    </Animated.View>
  );
}

export default function MainLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarShowLabel: false,
        tabBarStyle: {
          position: "absolute",
          bottom: 20,
          left: 0,
          right: 0,
          height: 60,
          marginHorizontal: 20,
          borderRadius: 20,
          backgroundColor: "#fff",
          flexDirection: "row",
          justifyContent: "space-around",
          alignItems: "center",
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.1,
          shadowRadius: 8,
          elevation: 5,
        },
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: "Trang chủ",
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <AnimatedIcon
              name="home"
              focused={focused}
              colorActive="blue"
              colorInactive="black"
            />
          ),
        }}
      />
      <Tabs.Screen
        name="favorite-list"
        options={{
          // title: "Yêu thích",
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <AnimatedIcon
              name="heart"
              focused={focused}
              colorActive="red"
              colorInactive="black"
            />
          ),
        }}
      />
      <Tabs.Screen
        name="tools"
        options={{
          // title: "Yêu thích",
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <AnimatedIcon
              name="paint-brush"
              focused={focused}
              colorActive="blue"
              colorInactive="black"
            />
          ),
        }}
      />
    </Tabs>
  );
}
