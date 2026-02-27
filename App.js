import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import AppNgavigator from "./navigation/AppNavigatior";

export default function App(){
  return (
    <NavigationContainer>
      <AppNgavigator />
    </NavigationContainer>
  )
}