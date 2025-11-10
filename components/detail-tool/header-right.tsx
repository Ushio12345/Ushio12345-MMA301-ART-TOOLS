import React from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { Input, InputField, InputIcon, InputSlot } from "../ui/input";
import { SearchIcon } from "lucide-react-native";
import { useRouter } from "expo-router";

const HeaderRight = () => {
  const route = useRouter();
  return (
    <Pressable className="w-52" onPress={() => route.push("/search")}>
      <Input>
        <InputSlot className="pl-3">
          <InputIcon as={SearchIcon} />
        </InputSlot>
        <InputField placeholder="Search tool..." />
      </Input>
    </Pressable>
  );
};

const styles = StyleSheet.create({});

export default HeaderRight;
