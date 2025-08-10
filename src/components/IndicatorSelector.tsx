'use client';
import { useState } from "react";
import { Indicators } from "@/types";


interface IndicatorProps{
    indicators:Indicators;
    selected:string[];
    setSelected:(value:string[])=>void
}
function IndicatorSelector({indicators,selected,setSelected}:IndicatorProps) {
    const handleChange = (e:React.ChangeEvent<HTMLSelectElement>)=>{
        const value = e.target.value;
        if(!selected.includes(value)){
            setSelected([...selected,value].slice(-5));
        }
    };
  return (
    <select onChange={handleChange} className="border p-2 rounded">
        <option>Select Indicator</option>
        {Object.keys(indicators).map((name)=>(
            <option key={name} value={name}>{name}</option>
        ))}
    </select>
  )
}

export default IndicatorSelector