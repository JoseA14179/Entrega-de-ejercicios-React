import { useState } from "react";

function ClickCounter() {
    const [clics, setClics] = useState(0);

    return (
        <div>
            <button id="contar_clics" onClick={() => setClics((prev) => prev + 1)}>
                Contar clics
            </button>
            <p id="contador_clics">{clics}</p>
        </div>
    );
}

export default ClickCounter;