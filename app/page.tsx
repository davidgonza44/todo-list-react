"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useReducer } from "react";


type Action = { 
  type: "Add" | "Edit" | "Save";
  texto: string
} | {
  type: "Delete"
}


export default function Home() {
  const [addText, setText] = useState("")
  const [input, setInput] = useState("")
  const [editando, setEditando] = useState(false)
  const [taskId, setTaskId] = useState<number>()

  const reducer = (state : string[], action : Action): string[] | []=> {
    switch(action.type){
      case "Add":
        return [
          ...state,
          action.texto
        ];

      case "Edit":
        return [
          ...state, 
          action.texto
        ];

      case "Save": {
        const modifiedTasks = state.map((task, index) => {
          if (index === taskId) {
            return input
          }
            return task
        })

        return modifiedTasks
      }

      case "Delete":
        const newList = state.filter((task, index) =>  taskId !== index)
        return newList

    }  
  }

  const [tasks, dispatch] = useReducer(reducer, [])

  useEffect(() => {
    
  }, [tasks])

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <div>
        <h2>Prague Itinerary</h2>
      </div>

      <div className="flex flex-col items-start m-2 gap-2">
        <div className="flex-row">
          <input onChange={(e) => setText(e.target.value)} name="tarea" className="outline-2 m-4 p-2" type="text" placeholder="Add Task" />
          <button className="p-3 bg-gray-600" onClick={() => dispatch({
            type: "Add",
            texto: addText
          })}> Add </button>
        </div>

      {
        tasks.map((task, index) => {
          return (
          <div key={index} className="flex-row">
            { (editando && index === taskId) ? (
              <>
                <input className="mr-3" type="checkbox" />
                <input value={input} onChange={(e) => setInput(e.target.value)} className=" text-black bg-gray-300 outline-amber-300 border-amber-500 p-1"/>
                <button onClick={(e) => {
                  (dispatch({type: "Save", texto: input})),
                  setTaskId(index),
                  setEditando(false)
                }} 
                  className="bg-gray-600 p-2 mr-3 ml-3"> 
                    Save 
                </button>
                <button onClick={(e) => { setTaskId(index) ; dispatch({type: "Delete"})}} 
                className="bg-gray-600 p-2">Delete</button>
              </>
            ) : (
              <>
                <label className="mr-3">
                <input className="mr-3" type="checkbox" />
                  {tasks[index]}
                </label>
              <button onClick={() => {
                setEditando(true);
                setTaskId(index)
                setInput(task)
              }} className="bg-gray-600 p-2 mr-3"> Edit </button>
              <button onClick={(e) => { setTaskId(index); dispatch({
                  type: "Delete"
                })}} className="bg-gray-600 p-2"> Delete </button>    
              </>   
            )}

          </div>
          )
        })
      }

    
      {/* <div className="flex-row">
        <label className="mr-3">
          <input className="mr-3" type="checkbox" />
          Visit Kafka Museum
        </label>
        <button className="bg-gray-600 p-2 mr-3">Edit</button>
        <button className="bg-gray-600 p-2">Delete</button>    
      </div>

      
      <div className="flex-row">
        <label className="mr-3">
          <input className="mr-3" type="checkbox" />
          Watch a puppet show
        </label>
        <button className="bg-gray-600 p-2 mr-3">Edit</button>
        <button className="bg-gray-600 p-2">Delete</button>
      </div>
      

      <div className="flex-row">
        <label className="mr-3" >
          <input className="mr-3" type="checkbox" />
          Lemon wall epic
        </label>
        <button className="p-2 mr-3 bg-gray-600 ">Edit</button>
        <button className="p-2 mr-3 bg-gray-600 ">Delete</button>
      </div> */}

      </div>

      
    </div>
  );
}
