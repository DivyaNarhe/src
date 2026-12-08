import { useRef, useState } from "react";

export default function Stopwatch(){
    const [second, setSeconds] = useState(0);
    const [ isrunning, setIsrunning] = useState(false);
    
    const  timerRef = useRef(null);

    function handleStartWatch(){

        if(timerRef.current !== null ) return;

        setIsrunning(true);

        timerRef.current = setInterval(()=>{
            setSeconds((prevSeconds) => prevSeconds +1)
        }, 1000);
    }

    function handleStopWatch(){
        clearInterval(timerRef.current);
        timerRef.current = null;
        setIsrunning(false);
    }

    function handleResetWatch(){
        handleStopWatch();
        setSeconds(0);
    }
    return(
        <>
        <h1>Stopwatch..</h1>

        <h2>{second} seconds</h2>
        <button 
            onClick={handleStartWatch} 
            disabled ={isrunning}
        >Start
        </button>
        <button
            onClick={handleStopWatch} 
            disabled ={!isrunning}
        >Stop</button>
        <button
            onClick={handleResetWatch} 
        >Reset</button>
        </>
    );



}