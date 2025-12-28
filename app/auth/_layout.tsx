import { Stack } from "expo-router";
import React from 'react';

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerTitleAlign: "center",
        headerBackTitle: "", // hide "Back" text (only arrow shows)
      }}
    >
      <Stack.Screen name="index" options={{  headerShown: false }} />
      <Stack.Screen
        name="login/index"
        options={{ title: "Login" }} // show header title
      />
      <Stack.Screen name="register/index" options={{ title: "Register" }} />
    </Stack>
  );
}

// const styles = StyleSheet.create({})
