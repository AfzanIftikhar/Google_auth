import { useNavigate } from "react-router-dom"

const Pagenotfound = () => {
    const navigate = useNavigate()
  return (
    <div>
        <h1>Page not found</h1>
        <p>Back to login page</p>
        <button
        onClick={() => navigate("/login")}
        >Log in</button>
    </div>
  )
}

export default Pagenotfound
