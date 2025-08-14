import { View, Text, Button } from 'react-native'
import React, { useState } from 'react'
import { useNavigation } from '@react-navigation/native'
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useContextTarea } from '../../Provider/ProviderTarea';


// 1️⃣ Define las rutas de tu Stack
type RootStackParamList = {
  Home: undefined;
  ListaTareas:{ screen?: 'ListaTareas'; params?: { id: number; nombre: string } };
};

// 2️⃣ Usa el tipo correcto en useNavigation
type HomeScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Home'
>;

export default function Home({route} :any) {
    const navegacion = useNavigation<HomeScreenNavigationProp>();

    function navegarTareas() {
    navegacion.navigate('ListaTareas',{screen:'ListaTareas',
      params: { id: 2, nombre: 'tarea' },
    });
    
    const {id,nombreTarea} = route.params;
    const {tarea} = useContextTarea()
  }

  return (
   <View>
      <Text>Home</Text>
    {/*  <Text>ListaTareas</Text>
             <Text>id: {id}</Text>
             <Text>Descripcion: {nombreTarea}</Text>
              {
                  tarea.map((item)=>(
                      <View key={item.id}>
                          <Text>ID {item.id}</Text>
                          <Text>Descripcion {item.nombreTarea}</Text>
                      </View>
                  ))
              }
     {/* <Button title= 'Ir a ListaTareas' onPress={navegarTareas}></Button>*/}
    </View>

  )
}