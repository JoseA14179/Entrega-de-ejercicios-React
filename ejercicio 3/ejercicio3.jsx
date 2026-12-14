import { useState } from "react";

function ToDosList() {
    const [toDos, setToDos] = useState([]);
    const [text, setText] = useState("");

    const addToDos = () => {
        if (text.trim() === "") {
            alert('Debe escribir algo para poder introducirlo en la lista');
            return;
        }

        setToDos([...toDos, text]);
        setText("");
    };

    const deleteToDo = (index) => {
        const newToDos = toDos.filter((_, i) => i !== index);
        setToDos(newToDos);
    };

    return (
        <div>
            <input type="text" value={text} onChange={(e) => setText(e.target.value)} placeholder="Escribe algo..."></input>
            <button onClick={addToDos}>Agregar tarea</button>

            <ul>
                {toDos.map((toDo, index) => (
                    <li key={index}>
                        {toDo}
                        <button onClick={()=> deleteToDo(index)}>Eliminar</button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default ToDosList;