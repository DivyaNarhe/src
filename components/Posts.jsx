import useFetch from "../hooks/userFetch";

export default function Posts(){

    const { 
        data : posts,
        error, 
        isLoading 
    } = useFetch("https://jsonplaceholder.typicode.com/posts");

    if(isLoading) return <p>Loading...</p>
    if(error) return <p>{error}</p>

    return(
        <div>
            <h1>Post Data</h1>
            {posts.map((post)=> 
                <div key={post.id}>
                    <h2>{post.title}</h2>
                    <p>{post.body}</p>
                </div>
            )}
        </div>
    );
}