'use client'

import { useEffect } from "react"

export default function Page(){


    useEffect(()=>{
        console.log("Se ejecuta en cada render")
    })
    return(
        <div>
            
        </div>
    )
}