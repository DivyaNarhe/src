import { useCallback, useState } from "react";
import { memo } from "react";

export default function Parent(){
    const [ count, setCount] = useState(0);

    const handleClick = useCallback(() => {
        console.log("Handle click function executed");
    }, []);
    console.log("Parent rendered");
    return(
        <div>
            <h1>Count: {count}</h1>
            <button onClick={()=> setCount((prev)=> prev+1)}>Increase</button>
            <Child onClick={handleClick} />
        </div>
    );
}

const Child = memo( function Child({onClick}){

    console.log("Child Rendered");
    return <button onClick={onClick}>Click child</button>
});


