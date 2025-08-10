'use client';
import { useState } from "react";

interface Props{
    title:string;
    description:string;
}

function DescriptionCard({title,description}:Props) {
    const [open,setOpen] = useState(false);
  return (
    <div className="bg-gray-50 p-3 rounded shadow">
        <button onClick={()=> setOpen(!open)} className="font-semibold text-blue-600">{title} {open ? "▲" : "▼"}</button>
        {open && <p className="mt-2 text-sm">{description}</p>}
    </div>
  )
}

export default DescriptionCard