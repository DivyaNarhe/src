import { useState } from "react";
import useFetch from "../hooks/userFetch";

export default function DataFetcher(){
    const [resource, setResource] = useState("posts");
    const { data, isLoading, error } = useFetch(
        `https://jsonplaceholder.typicode.com/${resource}`
    );

    const isUser= resource === "users";
    

    return(
        <div>
            <h1> Select dropdown</h1>
            <select value={resource} onChange={(e) => setResource(e.target.value)}>
                <option value="users">Users</option>
                <option value="posts"> Posts</option>
            </select>
            { isLoading ? (
                <p> Loading...</p>
            ) : error ? (
                <p>{error}</p>
            )
                : isUser ? (
                    <div >
                        <h1>Users List</h1>
                        <div className="container">
                        {data.map((user) => (
                            <div key={user.id} className="data-list">
                                <h3>{user.name}</h3>
                                <p>{user.email}</p>
                            </div>
                        ))}
                        </div>
                    </div>
                ) :(
                    <div>
                        <h1>Post Data</h1>
                        {data.map((post)=> 
                            <div key={post.id}>
                                <h2>{post.title}</h2>
                                <p>{post.body}</p>
                            </div>
                        )}
                    </div>
                )
            }
        </div>
    );
}