import { useState } from 'react'
import TaskItem from './component/TaskItem'
import TickTickForm from './component/TikTackForm'
import { TaskProvider } from './context/TaskContext'
import './App.css'

function App() {
  const [tasks, setTask] = useState([])
  const addTask =(newTask) =>{
    setTask((prevTasks)=>[...prevTasks,newTask])
  }
   const editTask =(updatesTask) =>{
    setTask((prevTasks) => prevTasks.map((prevTask) =>prevTask.id === updatesTask.id?updatesTask:prevTask))
   }
   const deleteTask=(id) =>{
    console.log("delete")
    setTask((prevTasks)=>prevTasks.filter((task)=>task.id !==id))
   }
    
   const toggleComplete=(id,isCompleted) =>{
     setTask((prevTasks)=> prevTasks.map((prevTask) => 
      prevTask.id ===id 
     ? {...prevTask,isCompleted :isCompleted}
      :prevTask)

     )
   }
  return (
    <TaskProvider value={{tasks,addTask,editTask,deleteTask,toggleComplete}}>
      <div className="bg-[#000] min-h-screen w-full flex">
      <div className="left w-[500px] bg-red-400 h-screen">
        <img
          src="https://images.pexels.com/photos/6687773/pexels-photo-6687773.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
          alt=""
          className="h-full w-full object-cover"
        />
      </div>
      <div className="w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-3 text-white">
        <h1 className="text-2xl font-bold text-center mb-8 mt-2">My Tasker</h1>
        <div className="mb-4">
          <TickTickForm/>
        </div>
        <div className="flex flex-wrap gap-y-3">
          {tasks && tasks.length &&tasks.map((task) =>(<TaskItem  key ={task.id} task={task}/>)
          )}
        </div>
      </div>
    </div>
    </TaskProvider>
  )
}

export default App
