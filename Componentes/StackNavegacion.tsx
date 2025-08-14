import { View, Text } from 'react-native'
import React from 'react'
import { createStackNavigator } from '@react-navigation/stack'
import { NavigationContainer } from '@react-navigation/native'
import AddTodo from '../Pages/AddTodo/AddTodo'
import ListaTareas from '../Pages/ListaTareas/ListaTareas'

export default function StackNavegacion() {
    const stak = createStackNavigator()
   

  return (
    <NavigationContainer>
        <stak.Navigator>
            <stak.Screen name='AgregarTareas' component={AddTodo}></stak.Screen>
             <stak.Screen name='ListaTareas' component={ListaTareas}></stak.Screen>
        </stak.Navigator>
    </NavigationContainer>
  )
}