import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import LoginScreen from './screens/LoginScreen';
import RequestScreen from './screens/RequestScreen';
import LocationScreen from './screens/LocationScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">

        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Request" component={RequestScreen} />
        <Stack.Screen name="Location" component={LocationScreen} />

      </Stack.Navigator>
    </NavigationContainer>
  );
}