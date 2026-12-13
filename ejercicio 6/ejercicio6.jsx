import { useState, useEffect } from "react";

function Chronometer()  {
    const [totalSecs, setTotalSecs] = useState(0);
    const [running, setRunning] = useState(false);

    function formatearTiempo(segundos) {
        let horas = Math.floor(segundos / 3600);
        let minutos = Math.floor((segundos % 3600) / 60);
        let segs = segundos % 60;

        let hFormateado = String(horas).padStart(2, '0');
        let mFormateado = String(minutos).padStart(2, '0');
        let sFormateado = String(segs).padStart(2, '0');

        return `${hFormateado}:${mFormateado}:${sFormateado}`;
    }

    useEffect(() => {
        if (!running) {
            return;
        }

        const id = setInterval(() => {
            setTotalSecs((prev) => prev + 1);
        }, 1000);

        return () => clearInterval(id);
    }, [running]);

    return (
        <div>
            <p id="temporizador">{formatearTiempo(totalSecs)}</p>
            <button id="btn-iniciar" onClick={() => setRunning(true)}>Iniciar</button>
            <button id="btn-pausar" onClick={() => setRunning(false)}>Pausar</button>
            <button id="btn-reiniciar" onClick={() => {
                setRunning(false);
                setTotalSecs(0);
            }}>Reiniciar</button>
        </div>
    );
}

export default Chronometer;