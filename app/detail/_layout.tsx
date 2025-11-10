import HeaderLeft from "@/components/detail-tool/header-left";
import HeaderRight from "@/components/detail-tool/header-right";
import { Stack } from "expo-router";
import React from "react";
import { StyleSheet, View } from "react-native";

const DetailLayout = () => {
  return (
    <Stack>
      <Stack.Screen
        name="[id]"
        options={{
          title: "",
          headerLeft: () => <HeaderLeft />,
          // headerRight: () => <HeaderRight />,
        }}
      />
      <Stack.Screen
        name="feedback"
        options={{
          title: "Feedback",
          headerLeft: () => <HeaderLeft />,
          // headerRight: () => <HeaderRight />,
        }}
      />
    </Stack>
  );
};

const styles = StyleSheet.create({});

export default DetailLayout;
