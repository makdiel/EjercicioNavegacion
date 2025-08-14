import { createContext } from "react";
import { Tarea } from "../Modelos/Tarea";


export const contexTarea = createContext({
    tarea: [] as Tarea [],
    agregarTareas : (tarea:Tarea) =>{}
})