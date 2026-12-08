import { useState } from "react";
import useLocalStorage from "../hooks/useLocalStorage";

export default function Favorite(){
    const [ favorites, setFavorites] =useLocalStorage("favorites",[]);
    const products = [
        { id: 1, name: "Laptop", price: 55000 },
        { id: 2, name: "Mobile", price: 25000 },
        { id: 3, name: "Keyboard", price: 1500 },
        { id: 4, name: "Mouse", price: 800 }
    ];

    function isFavorite(productId){
        return favorites.includes(productId);
    }

    const favoriteProducts = products.filter((product) =>
        favorites.includes(product.id)
    );

    function addToFavorites(productId) {
        setFavorites((prev) =>
            prev.includes(productId)
                ? prev
                : [...prev, productId]
        );
        
    }
    return(
        <div>
            {products.map((product)=>
            <div key={product.id}>
                <h2>{product.name}</h2>
                <p>{product.price}</p>
                <button 
                    onClick={()=> addToFavorites(product.id)}
                    disabled={isFavorite(product.id)}
                >
                    {isFavorite(product.id) ? "Added to Favorites" : "Add to Favorites"}
                </button>
                <button onClick={()=> setFavorites((prev) =>
                                        prev.filter((id) => id !== product.id))}
                >Remove</button>
            </div>)}

            <div>
                <h3>Favorite product section:</h3>
                <p>Fav Product count: {favoriteProducts.length}</p>
                {
                    favoriteProducts.map((favProd)=>
                    <div key={favProd.id}>
                        <h3>{favProd.name}</h3>
                        <p>{favProd.price}</p>
                    </div>)
                }
            </div>
        </div>

    );
}