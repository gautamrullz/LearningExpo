import React from "react";
import { View } from "react-native";
import RegisterForm from "../components/RegistrationForm";

export default function RegisterScreen() {
  const handleSubmit = (data: { name: string; email: string; password: string }) => {
    console.log("User registered:", data);
    // You could navigate to login or dashboard here
  };

  return (
    <View>
      <RegisterForm onSubmit={handleSubmit} />
    </View>
  );
}