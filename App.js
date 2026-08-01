import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';

import Home from './src/pages/Home';
import Details from './src/pages/Details';
import colors from './src/theme/colors';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="light" />

      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: {
            backgroundColor: colors.primary,
          },
          headerTintColor: colors.white,
          headerTitleStyle: {
            fontWeight: '800',
          },
          headerShadowVisible: false,
          contentStyle: {
            backgroundColor: colors.background,
          },
        }}
      >
        <Stack.Screen
          name="Home"
          component={Home}
          options={{
            title: 'Encantos de Garanhuns',
          }}
        />

        <Stack.Screen
          name="Details"
          component={Details}
          options={({ route }) => ({
            title: route.params?.place?.name ?? 'Detalhes do local',
            headerBackTitle: 'Voltar',
          })}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
