import { useState } from "react";

function TextCounter()  {
    const [text, setText] = useState("");

    const charactersWoSpaces = text.replace(/\s/g, "");
    const totalCharacters = charactersWoSpaces.length;

    const textTrim = text.trim();
    const words = textTrim === "" ? [] : textTrim.split(/\s+/);
    const totalWords = words.length;

    return (
        <div>
            <textarea name="area-texto" id="area-texto" cols="35" rows="10" value={text} onChange={(e) => setText(e.target.value)}/>
            <p id="num-caracteres">Catacteres: {totalCharacters} | Palabras: {totalWords}</p>
        </div>
    );
}

export default TextCounter;