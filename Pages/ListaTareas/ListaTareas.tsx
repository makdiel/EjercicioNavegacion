import { View, Text } from 'react-native'
import React, { useContext } from 'react'
import { useContextTarea } from '../../../Provider/ProviderTarea';


export default function ListaTareas({route} :any) {

    const {id,nombreTarea} = route.params;
    const {tarea} = useContextTarea()

  return (
    <View>
      <Text>ListaTareas</Text>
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

    </View>
  )
}