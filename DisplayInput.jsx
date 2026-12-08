import { useEffect, useState, useRef } from "react";

export default function DisplayInput(){
    const [ input, setInput] = useState("");

    const inputRef = useRef("");
        useEffect(()=>{
            inputRef.current = input;
        }, [input]);
    return(
        <>
            <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
            >
            </input>

            <h2>Current Input: {input}</h2>
            <h2>Previous Input: {inputRef.current}</h2>
        </>
    );

}



