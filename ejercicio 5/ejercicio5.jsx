import { useState } from "react";

function CalcOp ()  {
    const [num1, setNum1] = useState('');
    const [num2, setNum2] = useState('');
    const [resultado, setResultado] = useState('');

    function calcular(operation) {
        if (num1 === "" || num2 === "") {
            alert('No es posible, introduzca ambos números');
            return;
        }

        if (operation === "dividir" && Number(num2) === 0) {
            alert('No es posible dividir por cero');
            return;
        }

        const a = Number(num1);
        const b = Number(num2);

        if (operation === "sumar") {
            setResultado ( a + b);
        }

        if (operation === "restar") {
            setResultado (a - b);
        }

        if (operation === "multiplicar") {
            setResultado (a * b);
        }

        if (operation === "dividir") {
            setResultado (a / b);
        }
    }

    return (
        <div>
            <input id="entrada-numero1" type="number" value={num1} onChange={(e) => setNum1(e.target.value)}></input>
            <input id="entrada-numero2" type="number" value={num2} onChange={(e) => setNum2(e.target.value)}></input>
            <button onClick={() => calcular("sumar")}>Sumar</button>
            <button onClick={() => calcular("restar")}>Restar</button>
            <button onClick={() => calcular("multiplicar")}>Multiplicar</button>
            <button onClick={() => calcular("dividir")}>Dividir</button>
            {resultado !== "" && <p id="resultado">Resultado: {resultado}</p>}
        </div>
    )
}

export default CalcOp;