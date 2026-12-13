import { useState } from "react";

function PasswordGenerator() {
    const [length, setLength] = useState("");
    const [password, setPassword] = useState("");

    function handleGenerate() {
        const parsedLength = Number(length);

        if (length.trim() === "" || parsedLength < 4 || Number.isNaN(parsedLength)) {
            alert('La longitud de la contraseña debe ser  igual o mayor que 4');
            return;
        }

        const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#%^&*()_+-=[]{}|;:,.<>?";
        let passwordGenerated = "";

        for (let i = 0; i < parsedLength; i++) {
            const randomIndex = Math.floor(Math.random() * chars.length);
            passwordGenerated += chars[randomIndex];
        }

        setPassword(passwordGenerated);
        }

    

    return (
        <div>
            <input id="length-password" type="number" value={length} onChange={(e) => setLength(e.target.value)}/>
            <label htmlFor="length-password">
                Especifique la longitud para generar una contraseña
            </label>
            <button id="password-generator" onClick={handleGenerate}>
                Generar contraseña
            </button>
            <input name="password" id="password" type="text" value={password} readOnly />
        </div>
    );
}

export default PasswordGenerator;