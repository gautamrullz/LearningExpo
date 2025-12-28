import React from "react";
import { View } from "react-native";
import BiometricLogin from "../components/BiometricLogin";
import LoginForm from "../components/LoginForm";
import TailwindTest from "./codetest";

const index = () => {
  const handleSubmit = (email: string, password: string) => {
    console.log(email, password);
  };

  return (
    <View className="p-10">
      <LoginForm onSubmit={handleSubmit}></LoginForm>
      <View className="">
        <BiometricLogin />
        <TailwindTest />
      </View>
    </View>
  );
};

export default index;
