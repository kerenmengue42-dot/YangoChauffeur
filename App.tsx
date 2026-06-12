// App.tsx
import React from 'react';
import { StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { LoginScreen } from ;'./src/screens/LoginScreen'

// Définition des écrans disponibles dans notre navigation
export type RootStackParamList = {
  Login: undefined;
  Home: undefined; // Nous créerons cet écran à l'étape suivante
};

const Stack = createStackNavigator<RootStackParamList>();

function App(): React.JSX.Element {
  return (
    <NavigationContainer>
      {/* Barre d'état supérieure assortie au fond sombre de l'application */}
      <StatusBar barStyle="light-content" backgroundColor="#111827" />
      
      <Stack.Navigator
        initialRouteName="Login"
        screenOptions={{
          headerShown: false, // Cache la barre supérieure de navigation par défaut
          cardStyle: { backgroundColor: '#111827' },
        }}
      >
        <Stack.Screen name="Login" component={LoginScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default App;
