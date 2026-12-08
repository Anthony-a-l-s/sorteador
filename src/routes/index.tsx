import {
  DarkTheme,
  DefaultTheme,
  NavigationContainer,
} from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useColorScheme } from "react-native";

import Home from "@/pages/home";
import SortearNomes from "@/pages/sortearNomes";
import SortearNumeros from "@/pages/sortearNumeros";

export type RootStackParamList = {
  Home: undefined;
  SortearNumeros: undefined;
  SortearNomes: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function Routes() {
  const colorScheme = useColorScheme();

  return (
    <NavigationContainer
      theme={colorScheme === "dark" ? DarkTheme : DefaultTheme}
    >
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen
          name="Home"
          component={Home}
          options={{ title: "Início" }}
        />
        <Stack.Screen
          name="SortearNumeros"
          component={SortearNumeros}
          options={{ title: "Sortear número" }}
        />
        <Stack.Screen
          name="SortearNomes"
          component={SortearNomes}
          options={{ title: "Sortear nome" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
