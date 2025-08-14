import { View, Text } from 'react-native'
import React, { ReactNode, useContext, useState } from 'react'
import { Tarea } from '../Modelos/Tarea';
import { contexTarea } from '../Contex/ContextTarea';

interface Plantilla { children : ReactNode}

export default function ProviderTarea({children}:Plantilla) {
    const [tarea, setTarea]=useState<Tarea[]>([]);

    function agregarTareas(tarea:Tarea){
        setTarea(item=>[...item,tarea])
    }
  return (
<contexTarea.Provider value={{tarea,agregarTareas}}>
    {children}
</contexTarea.Provider>
  )
}

export function useContextTarea(){
    return useContext(contexTarea)
}