
"use client";

import { useState } from "react";

export default function Page (){
    const [color, setColor] = useState("blue");

    const onChangeColor = (newColor: string): void => {
        setColor(newColor);
        console.log(newColor);
    };

    return (
        <div style={{ height: '100vh', background: color }}>
            <h1>
                Cambiar el color
            </h1>
            <button
                style={{ background: 'red', padding: '10px', margin: '10px' }}
                onClick={() => onChangeColor('Black')}>
                Negro
            </button>
            <button
                style={{ background: 'red', padding: '10px', margin: '10px' }}
                onClick={() => onChangeColor('Grey')}>
                Gris
            </button>
            <button
                style={{ background: 'red', padding: '10px', margin: '10px' }}
                onClick={() => onChangeColor('Orange')}>
                Naranja
            </button>
        </div>
    )


}