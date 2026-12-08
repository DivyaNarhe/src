// import { useEffect, useState } from "react";

// export default  function FetchUsers(){
//     const [ users, setUsers]= useState([]);
//     const [ isLoading , setIsLoading]= useState(false);
//     const [ error , setError ] = useState("");

//    useEffect(()=> {
//      async function getUsers() {
//         try{
//             setIsLoading(true);
//             const response = await fetch("https://jsonplaceholder.typicode.com/usersq");

//             if( !response.ok){
//                 throw new Error("Failed to fetch the data.");
//             }

//             const data = await response.json();
//             console.log(data);
//             setUsers(data || []);
//             setError("")
//         }catch(error){
//             setError(error.message);
//         }
//         finally{            
//             console.log("Request completed")
//             setIsLoading(false);
//         }
//     }
//     getUsers();
//    }, [])

//    return(
//     <>
//         <h1>User Data</h1>
//         {
//             error ? (<Error  message={error} />) : 
//             isLoading ? (<Loader />):(
//                     users.map((user)=>(
//                     <div key={user.id}>
//                         <h3>{user.name}</h3>
//                         <p>{user.email}</p>
//                     </div>
//                 ))
//             )
//         }
//     </>
//    );
// }

// function Loader(){
//     return(
//         <h3>Loading....</h3>
//     )
// }

// function Error({ message }) {
//     return <h3>{message}</h3>;
// }

import { useEffect, useRef, useState } from "react";

export default function FetchUsers() {
    const [users, setUsers] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");

    useEffect(() => {
        const controller = new AbortController();
        async function getUsers() {
            try {
                setIsLoading(true);
                setError("");
                 
                

                const response = await fetch(
                    "https://jsonplaceholder.typicode.com/users", {signal: controller.signal}
                );

                if (!response.ok) {
                    throw new Error("Failed to fetch the data.");
                }

                const data = await response.json();

                setUsers(data);

            } catch (error) {
                if( error.name !== 'AbortError'){
                    setError(error.message);
                }

            } finally {
                if (!controller.signal.aborted) {
                    setIsLoading(false);
                }
                console.log("Request completed");
            }            
        }

        getUsers();

        return () => {
            controller.abort();
        };
    }, []);

    const filteredUsers = users.filter((user)=> 
        user.name.toLowerCase().includes(search.trim().toLowerCase()) ||
        user.email.toLowerCase().includes(search.trim().toLowerCase())
    );

    const inputRef = useRef(null);
    function handleClearInput(){
        // setSearch("");
        inputRef.current.value = "";
    }

    function handleFocusInput(){
        inputRef.current.focus();
    }

    return (
        <>
            <h1>User Data</h1>

            <div>
                <input type="text"
                placeholder="Search..."
                value={search}
                ref = {inputRef}
                onChange={(e)=>setSearch(e.target.value)}
            />
            <button onClick={handleClearInput}>Clear</button>
            <button onClick={handleFocusInput}>Focus Input</button>
            </div>
            {isLoading ? (
                <Loader />
            ) : error ? (
                <ErrorMessage message={error} />
            ) : filteredUsers.length === 0 ? (
                <p>No matching users found.</p>
            ) : (
                filteredUsers.map((user) => (
                    <div key={user.id}>
                        <h3>{user.name}</h3>
                        <p>{user.email}</p>
                    </div>
                ))
            )}
        </>
    );
}

function Loader() {
    return <h3>Loading...</h3>;
}

function ErrorMessage({ message }) {
    return <h3>{message}</h3>;
}
