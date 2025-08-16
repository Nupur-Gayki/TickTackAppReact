import React, {useContext } from "react"

export const Taskcontext = React.createContext(
{
    task:[],
    addTask:(task) =>{}
})
 
export const TaskProvider = Taskcontext.Provider
export const useTask =() =>{
    return useContext(Taskcontext)
 }

