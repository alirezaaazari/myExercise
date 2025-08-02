'use client'

import './style.css';
import { useState } from "react"

export default function Counter(){

    const [count, setCount] = useState(0);

    return (
        <div className="flex items-center bg-blue-400 p-4 rouned-md gap-4">
            <button onClick={()=>{setCount(count-1)}} className="cursor-pointer hover:bg-red-800 px-4 py-2 rounded-md text-white bg-red-600">-</button>
            <span>{count}</span>
            <button onClick={()=>{setCount(count+1)}} className="cursor-pointer hover:bg-green-800 px-4 py-2 rounded-md text-white bg-green-600">+</button>
        </div>
    )
}