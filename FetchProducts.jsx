import { useEffect, useState } from "react";

export default function FetchProducts(){
    const [ products, setProducts] = useState([]);
    const [ error, setError] = useState("");
    const [ isLoading, setIsLoading] = useState(true);
    useEffect(()=>{
        async function getProducts() {
        try{
            const response = await fetch("https://dummyjson.com/products");

            if( !response.ok){
                throw new Error("Failed to fetch products.");
            }

            const data = await response.json();

            console.log(data.products);
            setProducts(data.products || []);
        }catch(error){
            console.log(error.messsage);
        }finally{
            console.log("Request completed.")
        }
    }
    getProducts();
    }, [])
    

    return(
        <>
            <h2>Products</h2>
            {
                products.map((product) => (
                    <div key={product.id}>
                        <img src={product.thumbnail}></img>
                        <h3>{product.title}</h3>
                    </div>
                ))
            }
        </>
    );
}