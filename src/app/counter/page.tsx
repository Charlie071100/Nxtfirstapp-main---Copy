"use client";

import { useState } from "react";

export default function Page (){

    const [number, setNumber] = useState<number>(0);

    const onIncrement = () : void => {
        console.log("onIncrement");
        setNumber(prev => prev + 1);
    }
    const onDecrement = () : void => {
        console.log("onDecrement");
        setNumber(prev => prev - 1);
    }

    return (
        <div style={{ height: '100vh'    }}>
            <h1>
                Contador: {number}
            </h1>
            <button
                style={{ background: 'purple', padding: '10px', margin: '10px' }}
                onClick={onIncrement}>
                + 1
            </button>
            <button
                style={{ background: 'purple', padding: '10px', margin: '10px' }}
                onClick={onDecrement}>
                - 1
            </button>
        </div>
    )


}