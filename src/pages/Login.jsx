import { useState } from "react";
import { loginUser } from "../api/api";
import { useDispatch } from "react-redux";
import { loginSuccess } from "../redux/authSlice";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogin = async () => {
    const data = await loginUser(email, password);
    if (data.length === 0) return alert("Invalid credentials");

    dispatch(loginSuccess(data[0]));
    navigate("/todos");
  };

  return (
    <div className="max-w-md mx-auto mt-20 bg-white p-6 shadow rounded">
      <h2 className="text-2xl font-bold mb-4">Login</h2>

      <input className="w-full border p-2 mb-3" placeholder="Email"
        onChange={(e) => setEmail(e.target.value)} />

      <input className="w-full border p-2 mb-3" placeholder="Password"
        type="password" onChange={(e) => setPassword(e.target.value)} />

      <button className="w-full bg-blue-600 text-white py-2 rounded"
        onClick={handleLogin}>
        Login
      </button>
    </div>
  );
}
