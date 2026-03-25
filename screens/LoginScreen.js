// screens/LoginScreen.js
import { View, Text, Button } from 'react-native';

export default function LoginScreen({ navigation }) {
  return (
    <View>
      <Text>Login Screen</Text>
      <Text style={{fontSize: 30}}>LOGIN SCREEN</Text>
      <Button 
        title="Login" 
        onPress={() => navigation.navigate('Request')} 
      />
    </View>
  );
}