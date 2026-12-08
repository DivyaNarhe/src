import { useMemo, useState } from "react";
const products = [
        { id: 1, name: "Laptop", price: 55000 },
        { id: 2, name: "Mobile", price: 25000 },
        { id: 3, name: "Keyboard", price: 1500 },
        { id: 4, name: "Mouse", price: 800 }
    ];
export default function Products(){

    const [ count, setCount] = useState(0); 

    const expensiveProducts = useMemo(()=> {
        console.log("Filtering products...")
        return products.filter((product) => product.price > 10000);
    },[])

    // console.log(expensiveProducts);

    return(
        <div>
            <h1>Products more that 10,000</h1>
            <h2>{count}</h2>
            <button onClick={()=> setCount((prev)=> prev +1 )}>Increase Count</button>
            {
                expensiveProducts.map((product) => 
                    <div key={product.id}>
                        <h3>{product.name}</h3>
                        <span>{product.price}</span>
                    </div>
                )
            }
        </div>
    );
}