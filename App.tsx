import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import ProviderTarea from './Provider/ProviderTarea';
import BotonTabNavegacion from './Componentes/BotonTabNavegacion';
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import Home from './Pages/Home/Home';

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>    
    <ProviderTarea>
      
      <BotonTabNavegacion></BotonTabNavegacion> 
    </ProviderTarea>
</GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
