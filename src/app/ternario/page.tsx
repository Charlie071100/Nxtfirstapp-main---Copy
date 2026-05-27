'use client'

import { useState } from "react";

export default function Page (){

    const [rol, setRol] = useState ('admin');


    const cambiarRol = () => {

        if (rol==='admin') {
            setRol ('user')
        } else {
            setRol ('admin');
        }

        //setRol (x => x === 'admin' ? 'user' : 'admin');

        console.log(rol);
    };

return (
    <div>
        <div>
            <button onClick={cambiarRol}> Cambiar el Rol</button>
        </div>
        {
            rol ==='admin' ? 
            <p>Bienvenido, Administrador</p>
            :
        <>
            <p>Bienvenido, Usuario</p>
            <p>Hola</p>
        </>
            
        }
    </div>
)
}
