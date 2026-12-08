import { useDispatch, useSelector } from "react-redux";
import useLocalStorage from "../hooks/useLocalStorage";
import { increment,
    decrement,
    reset
 } from "../features/counter/counterSlice";

export default function Counter(){

    // const [ count, setCount ] = useLocalStorage("count", 0);
    const count = useSelector(state => state.counter.count)
    const dispatch = useDispatch();

    return(
        <div>
            <h1>Redux Counter: {count}</h1>

            <button onClick={() => dispatch(decrement())} >Decrease</button>
            <button onClick={() => dispatch(increment())} >Increase</button>
            <button onClick={() => dispatch(reset())} >Reset</button>
        </div>
    );
}