// import { useEffect, useRef, useState } from "react";


// export default function Smartsearch(){
//     const [ search, setSearch] = useState("");
//     const [ searchCount, setSearchCount] = useState(0);

//     const products = [
//         { id: 1, name: "Laptop", price: 55000 },
//         { id: 2, name: "Mobile", price: 25000 },
//         { id: 3, name: "Keyboard", price: 1500 },
//         { id: 4, name: "Mouse", price: 800 },
//         { id: 5, name: "Monitor", price: 12000 },
//         { id: 6, name: "Headphones", price: 2000 },
//         { id: 7, name: "Tablet", price: 18000 }
//     ];

//     const inputRef = useRef(null);
//     const previousSearchRef = useRef("");

//     useEffect(() => {
//         inputRef.current.focus();
//     },[] )

//     useEffect(()=> {
//         previousSearchRef.current = search;        
//     }, [search]);

//     function handleChange(e){
//         setSearch(e.target.value);
//         setSearchCount((prevCount) => prevCount + 1)
//     }
//     const filteredProducts = products.filter((product) => product.name.toLowerCase().includes(search.trim().toLowerCase()))
//     return(
//         <div>
//             <div>
//                 <h1>Search Products</h1>
//                 <input 
//                     ref={inputRef}
//                     type="text" 
//                     placeholder="Search Products..."
//                     value={search}
//                     onChange={(e)=> handleChange(e)}                
//                 />
//                 <ul className="productList">
//                 {
//                     filteredProducts.length=== 0 ? (
//                         <p>No matching products found.</p>
//                     ) : (
//                         filteredProducts.map((product)=> 
                            
//                                 <li className="product" key={product.id}>
//                                     <h2>{product.name}</h2>
//                                     <p>{product.price}</p>
//                                 </li>
                            
                            
//                         )
//                     )
//                 }
//                 </ul>
//             </div>
//             <div className="product-info">
//                 <h3>Current Search: {search}</h3>
//                 <h3>Previous Search: {previousSearchRef.current}</h3>
//                 <p>Searchcount: {searchCount}</p>
//                 <p>Matching Products: {filteredProducts.length}</p>
//             </div>
//         </div>
//     );
// }



import { useEffect, useRef, useState } from "react";

const products = [
    { id: 1, name: "Laptop", price: 55000 },
    { id: 2, name: "Mobile", price: 25000 },
    { id: 3, name: "Keyboard", price: 1500 },
    { id: 4, name: "Mouse", price: 800 },
    { id: 5, name: "Monitor", price: 12000 },
    { id: 6, name: "Headphones", price: 2000 },
    { id: 7, name: "Tablet", price: 18000 }
];

export default function SmartSearch() {
    const [search, setSearch] = useState("");
    const [searchCount, setSearchCount] = useState(0);

    const inputRef = useRef(null);
    const previousSearchRef = useRef("");

    // Focus input on initial render
    useEffect(() => {
        inputRef.current?.focus();
    }, []);

    // Remember previous search
    useEffect(() => {
        previousSearchRef.current = search;
    }, [search]);

    const filteredProducts = products.filter((product) =>
        product.name.toLowerCase().includes(search.trim().toLowerCase())
    );

    function handleSearchChange(e) {
        setSearch(e.target.value);
        setSearchCount((prev) => prev + 1);
    }

    function handleClear() {
        setSearch("");
    }

    return (
        <div>
            <h1>Smart Product Search</h1>

            <input
                ref={inputRef}
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={handleSearchChange}
            />

            <button onClick={handleClear}>Clear Search</button>

            <h3>Current Search: {search}</h3>
            <h3>Previous Search: {previousSearchRef.current}</h3>
            <p>Search Count: {searchCount}</p>
            <p>Matching Products: {filteredProducts.length}</p>

            {filteredProducts.length === 0 ? (
                <p>No matching products found.</p>
            ) : (
                <ul>
                    {filteredProducts.map((product) => (
                        <li key={product.id}>
                            <h3>{product.name}</h3>
                            <p>₹{product.price}</p>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
