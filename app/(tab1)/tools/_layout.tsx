import HeaderLeft from "@/components/detail-tool/header-left";
import HeaderRight from "@/components/detail-tool/header-right";
import { Stack } from "expo-router";
import React from "react";
import { StyleSheet, View } from "react-native";

const ToolsLayout = () => {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          headerShown: false,
        }}
      />
    </Stack>
  );
};

const styles = StyleSheet.create({});

export default ToolsLayout;
