import { useState, useEffect } from "react";

function AllLocalStorage() {
    const [inputText, setInputText] = useState("");
    const [tasks, setTasks] = useState(() => {
        const saved = localStorage.getItem("tareas");
        return saved ? JSON.parse(saved) : [];
    });

    useEffect(() => {
        localStorage.setItem("tareas", JSON.stringify(tasks));
    }, [tasks]);

    function handleAddTask() {
        const trimmed = inputText.trim();
        if (trimmed === "") return;

        setTasks((prev) => [...prev,  { texto: trimmed, completada: false}]);
        setInputText("");
    }

    function handleToggleTask(targetIndex) {
        setTasks((prev) => 
            prev.map((task, index) => 
                index === targetIndex ? {...task, completada: !task.completada } : task
            )
        );
    }

    function handleClearCompleted() {
        setTasks((prev) => prev.filter((task) => !task.completada));
    }

    return (
        <div>
            <input id="input-tarea" type="text" value={inputText} onChange={(e) => setInputText(e.target.value)}/>
            <button id="agregar-tarea" onClick={handleAddTask}>
                Añadir tarea
            </button>
            <button id="limpiar-lista" onClick={handleClearCompleted}>
                Limpiar todas las tareas
            </button>

            <ul id="lista-localstorage">
                {tasks.map((task, index) => (
                    <li key={index}>
                        <input type="checkbox" checked={task.completada} onChange={() => handleToggleTask(index)}/>
                        <span style={{
                            textDecoration: task.completada ? "line-through" : "none",
                            }}
                        >
                            {task.texto}
                        </span>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default AllLocalStorage;