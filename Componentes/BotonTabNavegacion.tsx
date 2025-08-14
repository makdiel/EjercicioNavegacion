import { View, Text } from 'react-native'
import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { NavigationContainer } from '@react-navigation/native'
import Home from '../Pages/Home/Home'
import AddTodo from '../Pages/AddTodo/AddTodo'

export default function BotonTabNavegacion() {
    
    const tab = createBottomTabNavigator()

  return (
     
        <NavigationContainer>
        <tab.Navigator>
            <tab.Screen name='Home' component={Home}></tab.Screen>
            <tab.Screen name='AddTodo' component={AddTodo}></tab.Screen>
        </tab.Navigator>
    </NavigationContainer>
    
    
  )
}