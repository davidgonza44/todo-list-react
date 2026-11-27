import { Task } from "./TaskList"
import {useState} from "react"

type Props = {
    onAddTask: (id: number, texto: string) => void,
}

const AddTask = ({onAddTask} : Props) => {
    const [addText, setText] = useState("")
    const [index, setIndex] = useState(0)

    return (
        <div className="flex flex-col items-start m-2 gap-2">
            <div className="flex-row">
            <input onChange={(e) => setText(e.target.value)} 
            name="tarea" className="outline-2 m-4 p-2" type="text" placeholder="Add Task" />
            <button className="p-3 bg-gray-600" onClick={() => {setIndex(index + 1), onAddTask(index, addText)}}> Add </button>
            </div>
        </div>
        )
    }


export default AddTask