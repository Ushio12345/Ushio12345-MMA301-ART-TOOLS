import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useRouter } from "expo-router";
const HeaderLeft = () => {
  const router = useRouter();
  return (
    <TouchableOpacity style={styles.button} onPress={() => router.back()}>
      <Ionicons name="arrow-back-outline" size={24} color="black" />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({ button: {} });

export default HeaderLeft;
