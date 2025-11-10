import React from "react";
import { Image, StyleSheet, View } from "react-native";

const Banner = () => {
  return (
    <View className="h-[200px]">
      <Image
        source={require("@/assets/images/banner.jpg")}
        style={styles.banner}
      ></Image>
    </View>
  );
};

const styles = StyleSheet.create({
  banner: {
    width: "auto",
    height: 200,
  },
});

export default Banner;
