import { useEffect, useState } from "react";

export default function useFetch(url){

    const [ data, setData] =useState([]);
    const [ isLoading, setIsLoading] = useState(true);
    const [ error, setError] = useState("");

    useEffect(() => {
        const controller = new AbortController();
        async function fetchData() {
            try{
                const response = await fetch(url, {signal: controller.signal});

                if (!response.ok){
                    throw new Error("Failed to fetch data..");
                }

                const data= await response.json();
                console.log(data);
                setData(data);
                
            }catch(error){
                if(error.name !== "AbortError"){
                    setError(error.message);
                }
            }finally{
                if( !controller.signal.aborted){
                    setIsLoading(false);
                }
            }
        }
        fetchData();

        return() => {
            controller.abort();
        }
    }, [url])

    return{ data, error, isLoading};
}