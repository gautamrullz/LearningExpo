import React from 'react';
import { Pressable, Text, View } from 'react-native';

export default function TailwindTest() {
  return (
    <View className="flex-1 bg-gradient-to-b from-blue-500 to-purple-600">
      {/* Red box at top */}
      <View className="bg-red-500 p-4 m-4 rounded-lg">
        <Text className="text-white text-2xl font-bold text-center">
          RED BOX - If you see red, Tailwind works!
        </Text>
      </View>

      {/* Green box */}
      <View className="bg-green-500 p-6 mx-8 rounded-xl shadow-lg">
        <Text className="text-white text-xl font-semibold">
          GREEN BOX with padding and rounded corners
        </Text>
      </View>

      {/* Yellow box with border */}
      <View className="bg-yellow-300 p-4 m-4 border-4 border-black rounded-lg">
        <Text className="text-black text-lg font-bold">
          YELLOW BOX with black border
        </Text>
      </View>

      {/* Button-like element */}
      <Pressable className="bg-blue-600 p-4 mx-8 mt-4 rounded-full">
        <Text className="text-white text-center text-lg font-bold">
          BLUE BUTTON - Rounded full
        </Text>
      </Pressable>

      {/* Flex test */}
      <View className="flex-row justify-between items-center bg-gray-800 p-4 m-4">
        <View className="w-16 h-16 bg-pink-500 rounded-full" />
        <View className="w-16 h-16 bg-orange-500 rounded-lg" />
        <View className="w-16 h-16 bg-teal-500" />
      </View>
    </View>
  );
}