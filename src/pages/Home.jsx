import { useNavigate } from "react-router-dom";

function Home() {
    const navigate = useNavigate();

    return (
        <div style={{ padding: "20px"}}>
            <h2>Home</h2>

            <button onClick={() => navigate("/posts")}>Posts</button>
            {/* <br/><br/> */}

            <button onClick={() => navigate("/todos")}>Todos</button>
            {/* <br/><br/> */}

            <button onClick={() => navigate("/users")}>Users</button>
        </div>
    );
}

export default Home;