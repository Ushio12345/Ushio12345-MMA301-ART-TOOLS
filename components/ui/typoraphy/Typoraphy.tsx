import React from "react";
import { StyleSheet, Text, View } from "react-native";

type TypographyVariant = "title" | "subtitle" | "body" | "caption";

type TypographyProps = {
  children: React.ReactNode;
  variant?: TypographyVariant;
  className?: string;
};

const Typoraphy = ({
  children,
  variant = "body",
  className = "",
}: TypographyProps) => {
  const baseStyle = "font-medium";
  const variantStyle = {
    title: "text-3xl font-bold",
    subtitle: "text-xl font-semibold",
    body: "text-base text-typography-500",
    caption: "text-sm text-typography-500",
  }[variant];
  return (
    <Text className={`${baseStyle} ${variantStyle} ${className}`}>
      {children}
    </Text>
  );
};

const styles = StyleSheet.create({});

export default Typoraphy;
