import { Link } from "expo-router";
import React, { useState } from "react";
import { Alert, Text, TextInput, TouchableOpacity, View } from "react-native";

type RegisterFormProps = {
  onSubmit: (data: { name: string; email: string; password: string }) => void;
};

export default function RegisterForm({ onSubmit }: RegisterFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = () => {
    if (!name || !email || !password) {
      Alert.alert("Error", "All fields are required!");
      return;
    }
    onSubmit({ name, email, password });
  };

  return (
    <View className="justify-center items-center bg-gray-100 p-10">
      <Text className="text-3xl font-bold mb-8">Create Account</Text>

      <TextInput
        className="w-full p-3 mb-4 border border-gray-300 rounded-md bg-white text-lg"
        placeholder="Full Name"
        value={name}
        onChangeText={setName}
      />

      <TextInput
        className="w-full p-3 mb-4 border border-gray-300 rounded-md bg-white text-lg"
        placeholder="Email"
        keyboardType="email-address"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        className="w-full p-3 mb-4 border border-gray-300 rounded-md bg-white text-lg"
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity
        onPress={handleRegister}
        className="w-full bg-purple-700 p-3 rounded-md items-center"
      >
        <Text className="text-white text-lg font-semibold">Register</Text>
      </TouchableOpacity>
      <Link href="/auth/login" asChild>
        <TouchableOpacity>
          <Text className="text-blue-500 mt-4">
            login?
          </Text>
        </TouchableOpacity>
      </Link>
    </View>
  );
}
