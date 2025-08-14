import { View, Text, Alert, Button } from 'react-native'
import React, { useState } from 'react'
import { useContextTarea } from '../../Provider/ProviderTarea'
import { Tarea } from '../../Modelos/Tarea'
import { TextInput } from 'react-native-gesture-handler'

export default function AddTodo() {

    const {agregarTareas,tarea} = useContextTarea()
    const [valueText,setValueText] = useState("");

    function agregarListaTarea(texto:string){
        let tarea : Tarea={
            id:Date.now(),
            nombreTarea:texto
        }
        agregarTareas(tarea);
        Alert.alert('Tarea agregada')
    }
  return (
    <View>
      <Text>Agregar Tareas</Text>
      <TextInput placeholder='Agregar nueva tarea'
           value={valueText} // ✅ Valor actual
           onChangeText={setValueText} // ✅ Actualiza el estado 
           style={{
          height: 40,
          borderColor: "gray",
          borderWidth: 1,
          paddingHorizontal: 8,
        }}   />
      <Button title='Agregar Tarea' onPress={()=>agregarListaTarea(valueText)}></Button>
    </View>
  )
}