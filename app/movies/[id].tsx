import { useLocalSearchParams } from "expo-router";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

const details = () => {
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const { id } = useLocalSearchParams();
  return (
    <View>
      <Text>Movies Detail - {id}</Text>
    </View>
  );
};

export default details;

const styles = StyleSheet.create({});
