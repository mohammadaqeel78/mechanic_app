// screens/RequestScreen.js
import { View, Text, Button } from 'react-native';

export default function RequestScreen({ navigation }) {
  return (
    <View>
      <Text>Request Screen</Text>
      <Button 
        title="Go to Location" 
        onPress={() => navigation.navigate('Location')} 
      />
    </View>
  );
}