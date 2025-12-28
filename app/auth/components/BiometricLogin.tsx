import * as LocalAuthentication from "expo-local-authentication";
import React, { useState } from "react";
import { Alert, Text, TouchableOpacity, View } from "react-native";

export default function BiometricLogin() {
  const [isAuthenticating, setIsAuthenticating] = useState(false);

  const handleBiometricLogin = async () => {
    try {
      const hasHardware = await LocalAuthentication.hasHardwareAsync();
      if (!hasHardware) {
        Alert.alert("Error", "Biometric hardware not available.");
        return;
      }

      const isEnrolled = await LocalAuthentication.isEnrolledAsync();
      if (!isEnrolled) {
        Alert.alert("Error", "No biometrics enrolled. Please set up Face ID or Fingerprint.");
        return;
      }

      setIsAuthenticating(true);

      const result = await LocalAuthentication.authenticateAsync({
        promptMessage: "Login with Biometrics",
        fallbackLabel: "Use Passcode",
      });

      setIsAuthenticating(false);

      if (result.success) {
        Alert.alert("Success", "You are logged in!");
        // Navigate to your app dashboard
        // router.replace("/app/home");
      } else {
        Alert.alert("Failed", "Biometric authentication failed.");
      }
    } catch (error) {
      setIsAuthenticating(false);
      Alert.alert("Error", "Something went wrong.");
      console.error(error);
    }
  };

  return (
    <View className="mt-6">
      <TouchableOpacity
        onPress={handleBiometricLogin}
        disabled={isAuthenticating}
        className="bg-blue-500 px-6 py-3 rounded-lg"
      >
        <Text className="text-white text-lg font-semibold">
          {isAuthenticating ? "Authenticating..." : "Login with Biometrics"}
        </Text>
      </TouchableOpacity>
    </View>
  );
}
