
import useFetch from "../hooks/userFetch";

export default function Users() {

    const {
        data: users,
        loading,
        error
    } = useFetch("https://jsonplaceholder.typicode.com/users");

    if (loading) return <h2>Loading users...</h2>;

    if (error) return <h2>{error}</h2>;

    return (
        <div >
            <h1>Users List</h1>
            <div className="container">
            {users.map((user) => (
                <div key={user.id} className="data-list">
                    <h3>{user.name}</h3>
                    <p>{user.email}</p>
                </div>
            ))}
            </div>
        </div>
    );
}
