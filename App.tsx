import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Provider as ReduxProvider } from 'react-redux';
import { Provider as PaperProvider } from 'react-native-paper';
import { store } from './src/redux/store';

//Screens
import MainScreen from './src/screen/MainScreen';
import PersonScreen from './src/features/Person/presentation/screens/PersonScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <ReduxProvider store={store}>
      <PaperProvider>
        <NavigationContainer>
          <Stack.Navigator initialRouteName="Main">
            <Stack.Screen 
              name="Main" 
              component={MainScreen} 
              options={{ title: 'Inicio / Dashboard' }} 
            />
            <Stack.Screen 
              name="PersonScreen" 
              component={PersonScreen} 
              options={{ title: 'Gestión de Personas' }} 
            />
          </Stack.Navigator>
        </NavigationContainer>
      </PaperProvider>
    </ReduxProvider>
  );
}