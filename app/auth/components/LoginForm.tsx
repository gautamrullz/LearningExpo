// src/components/LoginForm.jsx
import { Link } from "expo-router";
import React, { useState } from "react";
import { Alert, Text, TextInput, TouchableOpacity, View } from "react-native";
import { z } from "zod";

type LoginFormProps = {
  onSubmit: (email: string, password: string) => void;
};

  const userSchema = z.object({
    name: z.string(),
    email: z.email(),
    age: z.number("Darling you are wrong").min(22).max(60),
    bannerUrl: z.url(),
    password: z.string(),
    language: z.array(z.string()),
    myObj: z.object({
      helpme: z.string(),
    }),
  });

  type User = z.infer<typeof userSchema>; 

  const user: User = {
    name: "Gautam",
    email: "haapy@asdas.sd",
    age: 30,
    bannerUrl: "http://plase.com",
    password: "A6asd2_123",
    language: ["dear", "darling"],
    myObj: {
      helpme: "Please help me",
    },
  };

  console.log(userSchema.parse(user));

const LoginForm = ({ onSubmit }: LoginFormProps) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (!email || !password) {
      Alert.alert("Error", "All fields are required!");
      return;
    }
    // Implement your login logic here
    console.log("Email:", email, "Password:", password);
    onSubmit(email, password);
  };

  return (
    <View className="justify-center items-center bg-gray-100">
      <Text className="text-3xl font-bold mb-8">Login</Text>

      <TextInput
        className="w-full p-3 mb-4 border border-gray-300 rounded-md bg-white text-lg"
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <TextInput
        className="w-full p-3 mb-6 border border-gray-300 rounded-md bg-white text-lg"
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <TouchableOpacity
        className="w-full bg-purple-700 p-3 rounded-md items-center"
        onPress={handleLogin}
      >
        <Text className="text-white text-lg font-semibold">Sign In</Text>
      </TouchableOpacity>
      <Link href="/auth/register" asChild>
        <TouchableOpacity>
          <Text className="text-blue-500 mt-4">
            Don’t have an account? Register
          </Text>
        </TouchableOpacity>
      </Link>
    </View>
  );
};

export default LoginForm;
