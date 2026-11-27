import { useState } from "react"

type Props = {
    tasks: Task[],
    onChangeTask(id: number, texto : string) : void,
    onDeleteTask(id: number) : void,
}

export type Task = {
    id: number,
    texto: string
    done ?: boolean
}

const TaskList = ({ tasks , onChangeTask, onDeleteTask } : Props) => {
    const [input, setInput] = useState("")
    const [editando, setEditando] = useState(false)
    const [taskId, setTaskId] = useState<number>()

    const handleEdit = (index : number, task : Task) => {
        setEditando(true);
        setTaskId(index); 
        setInput(task.texto)
        console.log(taskId)
    }
    

    return(
        <div>
            {
        tasks.map((task, index) => {
            return (
            <div key={index} className="flex-row mt-1 mb-3">
            { (editando && index === taskId) ? (
                <>
                    <input className="mr-3" type="checkbox" />
                    <input value={input} onChange={(e) => setInput(e.target.value)} className=" text-black bg-gray-300 outline-amber-300 border-amber-500 p-1"/>
                    <button onClick={() => {onChangeTask(taskId, input); setEditando(false)}} 
                    className="bg-gray-600 p-2 mr-3 ml-3"> 
                        Save 
                    </button>
                    <button onClick={(e) => {onDeleteTask(taskId)}} 
                    className="bg-gray-600 p-2">
                        Delete
                    </button>
                </>
            ) : (
                <>
                <label className="mr-3">
                <input className="mr-3" type="checkbox" />
                    {task.texto}
                </label>
            <button onClick={() => {handleEdit(index, task)}} 
            className="bg-gray-600 p-2 mr-3"> Edit </button>
            <button onClick={(e) => onDeleteTask(index)} className="bg-gray-600 p-2"> Delete </button>    
            </>   
            )}
        </div>
        )
        })
    }
        </div>
    )
}

export default TaskList