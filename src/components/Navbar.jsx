import { useSelector, useDispatch } from "react-redux";
import { logoutUser } from "../redux/authSlice";
import { Link } from "react-router-dom";

export default function Navbar() {
  const { isLoggedIn, user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  return (
    <nav className="flex justify-between items-center bg-blue-600 px-6 py-3 text-white shadow">
      <h1 className="text-xl font-bold">Todo App</h1>

      <div className="flex items-center gap-4">
        <Link to="/">Home</Link>
        {isLoggedIn && <Link to="/todos">Todos</Link>}

        {isLoggedIn ? (
          <>
            <span className="font-semibold">Hi, {user.name}</span>
            <button
              onClick={() => dispatch(logoutUser())}
              className="bg-red-500 px-3 py-1 rounded"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register" className="bg-green-500 px-3 py-1 rounded">
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
