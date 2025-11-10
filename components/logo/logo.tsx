import React from "react";
import { View, Image, StyleSheet } from "react-native";
import logoSrc from "../../assets/images/logo.png";

export default function Logo({ width = 70, height = 70 }) {
  return (
    <View
      style={[
        styles.container,
        {
          width,
          height,
          borderRadius: width / 2,
          overflow: "hidden",
          borderWidth: 1,
        },
      ]}
    >
      <Image
        source={logoSrc}
        style={{ width: "100%", height: "100%" }}
        resizeMode="cover"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: "center", justifyContent: "center" },
});
