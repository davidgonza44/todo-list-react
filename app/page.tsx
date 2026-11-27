"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useReducer } from "react";
import AddTask from "./AddTask";
import TaskList from "./TaskList";


type Action = 
| { 
  id: number,
  type: "Add" ;
  texto: string,
  }
| {
  type: "Edit" | "Save",
  texto: string,
  id: number,
  done: boolean
  }
| {
    type: "Delete",
    id: number
  }


type Task = {
    id: number,
    texto: string
    done ?: boolean
}

export default function Home() {
  const [index, setIndex] = useState(0)


  const reducer = (state : Task[], action : Action): Task[] => {
    switch(action.type){
      case "Add":
        return [
          ...state,
          {
            id: action.id,
            texto: action.texto
          }
        ];

      case "Edit":
        return [
          ...state, 
          {
            id: action.id,
            texto: action.texto
          }
        ];

      case "Save": {
        const modifiedTasks = state.map((task, index) => {
          console.log(index)

          if (index === task.id) {
            return {id: task.id, texto: action.texto} 
          }
            return task
        })

        console.log(modifiedTasks)
        return modifiedTasks
        
      }

      case "Delete":
        const newList = state.filter((task, index) =>  index !== action.id)
        return newList

    }  
  }

  const [tasks, dispatch] = useReducer(reducer, [])

  const handleChangeTask = (id: number, texto: string) => {
    dispatch({
      id,
      type: "Save",
      texto,
      done: false
    })

  }


  const handleAddTask = (id : number, texto: string,) => {
    dispatch({
      id,
      type: "Add",
      texto
    });

  }

  const handleDeleteTask = (id: number) => {
    dispatch({
      type: "Delete",
      id
    })
  }

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <div>
        <h2>Prague Itinerary</h2>
      </div>
    
      <AddTask onAddTask={handleAddTask}/>
      <TaskList tasks={tasks} onChangeTask={handleChangeTask} onDeleteTask={handleDeleteTask} /> 

    </div>
  );
}
