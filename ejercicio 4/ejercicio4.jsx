import { useState } from "react";

function TextField() {
    const [input, setInput] = useState('');
    const [elementsList, setElementsList] = useState(['Perro', 'Gato', 'Pez']);

    const filteredElements = elementsList.filter((animal) => 
        animal.toLowerCase().includes(input.toLowerCase().trim())
    );
    
    return (
        <div>
            <input value={input} onChange={(e) => setInput(e.target.value)}></input>
            <ul>
                {filteredElements.map((animal, index) => (
                    <li key={index}>{animal}</li>
                ))}
            </ul>
        </div>
    )
}

export default TextField;