import { useEffect, useState } from "react";

function ColorChanger() {
    const [bgColor, setBgColor] = useState("#ffffff");

    useEffect(() => {
        document.body.style.backgroundColor = bgColor;
    }, [bgColor]);

    function handleRandomColor() {
        const red = Math.floor(Math.random() * 256);
        const blue = Math.floor(Math.random() * 256);
        const green = Math.floor(Math.random() * 256);
        setBgColor(`rgb(${red}, ${green}, ${blue})`);
    }

    return (
        <button id="cambiar_color" onClick={handleRandomColor}>
            Cambiar color
        </button>
    );
}

export default ColorChanger;