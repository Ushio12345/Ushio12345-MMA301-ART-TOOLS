import React, { ReactNode } from "react";
import { StyleSheet, View } from "react-native";

type SectionProps = {
  children: ReactNode;
};

const Section = ({ children }: SectionProps) => {
  return <View style={styles.container}>{children}</View>;
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    marginVertical: 30,
  },
});

export default Section;
